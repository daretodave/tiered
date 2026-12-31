# 60 — Race-safe `claim_anon_session` (duplicate `auth0_sub` rows)

> `public.claim_anon_session` assumes at most one `sessions` row
> per `auth0_sub`, but nothing in the schema enforces that. Two
> concurrent claims for the same identity with no canonical row
> yet can each mint a fresh row, leaving two rows for one
> `auth0_sub`. The next claim for that identity then fails with
> `query returned more than one row` and 500s, taking vote-cast
> and comment-post with it.

## Why

Issue #908 (nightly e2e-full, shard 5/5, run 52893630018,
2026-12-31): 11 Playwright tests failed, every one tracing back to
one error surfacing through `/api/vote` and `/api/comment`:
`{"ok":false,"error":"auth_resolve_failed","detail":"claim_anon_session:
query returned more than one row"}`.

Root cause, read from
`supabase/migrations/20260513000006_claim_anon_session_v2.sql`:
Case 1 of `claim_anon_session(p_anon_id, p_sub)` runs

```sql
update public.sessions
   set last_seen_at = now()
 where auth0_sub = p_sub
 returning * into v_row;
```

`returning … into v_row` in plpgsql requires the statement to
affect at most one row — more than one raises
`too_many_rows` (surfaced exactly as the reported error). Nothing
in `supabase/migrations/20260513000001_sessions.sql` stops
`auth0_sub` from repeating: the only index on it
(`sessions_auth0_sub_idx`) is a plain, non-unique partial index
for the hot-read path, not a constraint.

The row that lets two rows exist for one `auth0_sub` in the first
place is Case 3 — "no anon row, no canonical row — mint a fresh
authed row":

```sql
insert into public.sessions (auth0_sub, claimed_at, last_seen_at)
values (p_sub, now(), now())
returning * into v_row;
```

Two concurrent calls for the same `p_sub`, neither finding a
canonical row yet (Case 1 misses for both), both fall through to
Case 3 and both `insert`. With no unique constraint, both
succeed — two rows, one `auth0_sub`. The e2e-full crawl's
heavier concurrency (5 parallel shards, repeated sign-ins against
one shared local Supabase instance within the run) makes this far
more likely to land inside one CI run than it is in day-to-day
production traffic, but the window exists in production too:
anything that fires two authed requests for a just-signed-in user
close together (a tab regaining focus, a retried fetch) races the
same path.

Case 2 ("claim the anon row in place") has the same exposure in
miniature: its `update … where id = p_anon_id and auth0_sub is
null` can itself violate a new unique constraint if a concurrent
caller claims the same `p_sub` first — the fix below has to
handle that race too, not just Case 3's.

## Design

**Decisions made upfront (do not ask):**

- Enforce the invariant the function already assumed, instead of
  teaching the function to tolerate duplicates: a unique partial
  index on `sessions (auth0_sub) where auth0_sub is not null`.
  This is strictly stronger than today's non-unique
  `sessions_auth0_sub_idx` over the same column and predicate, so
  the migration drops the old index and the new one subsumes its
  query-planner role — no second index to maintain.
- **Existing duplicates must be merged before the constraint is
  added**, or the migration itself fails on any environment that
  already has a collision (this CI database almost certainly
  does, post-#908). Merge logic mirrors `claim_anon_session`'s own
  Case 1 vote-move: for each `auth0_sub` with more than one row,
  keep the oldest (`created_at` ascending, `id` ascending as the
  tiebreak) as canonical, delete any losing row's votes that
  collide with a canonical vote on the same target, move the rest
  onto the canonical row, then delete the losing rows (the FK's
  `on delete cascade` would otherwise silently drop un-moved
  votes — the explicit move must run first).
- **`claim_anon_session` gets a new migration, not an edit to
  `20260513000006`** — that file is already applied in every
  live environment; migrations are append-only
  (`supabase/OPS_LOG.md`'s incident history is the reason this
  rule exists). `CREATE OR REPLACE FUNCTION` in the new file
  supersedes the old body, same pattern `20260513000006` itself
  used against `20260513000002`.
- Case 3 becomes an upsert (`insert … on conflict (auth0_sub)
  where auth0_sub is not null do update set last_seen_at = now()
  returning * into v_row`) so a losing concurrent insert resolves
  onto the winner's row instead of raising `unique_violation`.
- Case 2's `update` is wrapped in its own sub-block with `when
  unique_violation` so a losing concurrent claim-in-place falls
  through to Case 3 (which now safely resolves to the winner's
  row via the upsert) instead of bubbling the Postgres error up
  through the RPC. The anon row named by `p_anon_id` in that
  specific loss stays unclaimed until the next call for the same
  identity — self-healing, not a data-loss case: that next call
  hits Case 1 (now guaranteed single-row) and completes the merge
  it missed. No retry loop is added inside the function itself;
  one pass covers the realistic race depth (two concurrent
  callers), and a client-side retry on `auth_resolve_failed` is
  out of scope for this spec (`src/lib/supabase/server.ts` already
  surfaces the RPC error as-is — unchanged).
- No RLS, grant, or TypeScript contract changes — the RPC's
  signature, return shape, and privileges are identical;
  `src/lib/supabase/server.ts` and `src/app/api/comment/route.ts`
  need no edits.

## Contracts

- `sessions_auth0_sub_unique_idx`, a unique partial index on
  `public.sessions (auth0_sub) where auth0_sub is not null`,
  replaces `sessions_auth0_sub_idx`. At most one row per
  non-null `auth0_sub` is now a database-enforced invariant, not
  an assumption.
- `public.claim_anon_session(p_anon_id uuid, p_sub text) returns
  public.sessions` keeps its exact signature, security definer
  mode, and grants (service_role only). Its Case 1/2/3 control
  flow and vote-reattribution semantics are unchanged for the
  non-racing path — only the racing path (two concurrent callers,
  same `p_sub`, no canonical row yet) changes from "the loser
  errors" to "the loser's call resolves onto the winner's row."

## Acceptance

- **A1** A migration applied against a database already holding
  two or more `sessions` rows sharing one `auth0_sub` (reproduced
  by inserting duplicates before the migration in a test or a
  local `db reset` fixture) succeeds, leaves exactly one row for
  that `auth0_sub`, and every vote that existed on any of the
  losing rows is readable on the surviving row afterward (moved,
  or dropped only when it collided with a canonical vote on the
  same target — matching `claim_anon_session`'s existing merge
  rule).
- **A2** After the migration, a direct `insert into
  public.sessions (auth0_sub) values ('dup-test')` immediately
  followed by a second identical insert raises a unique-violation
  from the database itself (proving the constraint, not just the
  function, now enforces the invariant).
- **A3** Two concurrent `claim_anon_session(null, p_sub)` calls
  for the same not-yet-claimed `p_sub` (no anon id either call) —
  fired together against a real local Supabase instance — both
  resolve successfully (no `too_many_rows` or `unique_violation`
  surfacing to the caller) and leave exactly one `sessions` row
  for `p_sub` afterward.
- **A4** Two concurrent `claim_anon_session(p_anon_id, p_sub)`
  calls for the same `p_sub` with two distinct, previously-unclaimed
  anon ids (simulating the same user racing two tabs) both resolve
  successfully, leave exactly one `sessions` row for `p_sub`, and
  the winning anon row's votes are merged onto it per the existing
  Case 1 rule.
- **A5** A single, non-racing `claim_anon_session` call (today's
  common path — one anon row, one sub, no contention) behaves
  identically to before this spec: same return shape, same vote
  merge outcome. Proven by extending the existing coverage in
  `src/lib/supabase/__tests__/server.test.ts` (mocked RPC
  boundary — unchanged there) plus a real-database e2e case
  alongside A3/A4.

## Open questions

None — the fix is mechanical once the race is named: enforce the
invariant the function always assumed, merge what already
violates it, and make the two insert/update paths race-safe
against that constraint.

## Chunks

Measure: 5 open · 0 closed · next A6

- [ ] **60.1** Dedupe + unique-constrain `sessions.auth0_sub`, make `claim_anon_session` race-safe (#908) · S · closes A1, A2, A3, A4, A5 · needs —
