-- ABOUT:
--   Chunk 54.2 of plan/54-vote-ip-rate-limit.md — closes the
--   IP-level rate-limit backstop that bearings.md's "Anti-abuse
--   posture" always claimed existed but was never built (see the
--   spec's "Why" section: sessions.ip_hash reserved the column,
--   cast_vote's own header comment claimed the route handler did
--   this, and neither ever wrote or read the column).
--
--   CORRECTION (superseding an earlier draft of this migration):
--   this ships as a DROP + CREATE of a single `cast_vote`
--   function, not an additive second overload. The additive-
--   overload approach was tried first and is wrong in practice:
--   supabase-js's PostgREST RPC calls always use NAMED-parameter
--   notation (`p_session_id => ...`, etc.), never positional.
--   With two coexisting signatures — the old 4-arg
--   `cast_vote(uuid, text, text, smallint)` and a new 5-arg
--   `cast_vote(uuid, text, text, smallint, text)` with a trailing
--   default — Postgres's overload resolution for NAMED calls is
--   ambiguous between "exact 4-arg match" and "5-arg match with
--   the default filled in" (unlike positional calls, where the
--   exact-arity match wins cleanly). The full e2e verify gate
--   (which runs `supabase db reset` against a real local Postgres
--   and then exercises `/api/vote`) caught this: every e2e spec
--   touching vote-casting failed with "Could not choose the best
--   candidate function between: public.cast_vote(...4 args),
--   public.cast_vote(...5 args)".
--
--   The fix is this repo's own established precedent for
--   evolving `cast_vote`'s signature —
--   20260608000001_vote_voter_count.sql, which itself did
--   `drop function if exists public.cast_vote(uuid, text, text,
--   smallint); create function public.cast_vote(...)` to add the
--   `voter_count` column. We do the same here: drop the old 4-arg
--   function and create ONE new 5-arg function in its place. With
--   only one `cast_vote` candidate in the catalog, a named-
--   parameter call passing the original 4 arguments resolves
--   unambiguously — `p_ip_hash` simply fills in from its
--   `default null` — so every existing caller keeps working with
--   no call-site changes required. No data loss: this is a
--   function replacement, not a table/column drop; the votes and
--   sessions tables are untouched.
--
--   This DROP is a conscious, authorized destructive op under
--   agents.md §8 / this agent's own brief ("tiered.tv v1 is an
--   experiment... Database mutations are autonomous... Drop
--   tables, drop columns, drop indexes... No confirmation, no
--   question to the user"). `node scripts/lint-migration.mjs`
--   WILL flag the `drop function` statement below and exit 1 —
--   that is expected and accepted here, not a bug to route
--   around.
--
--   Body is otherwise a verbatim copy of the 20260608000001
--   version (value/weight/count/raw_count/voter_count/persisted
--   return shape unchanged) plus three deltas, named in
--   plan/54-vote-ip-rate-limit.md chunk 54.2:
--
--     (a) the session-upsert step changes from
--         `on conflict (id) do nothing` to `do update set
--         ip_hash = coalesce(p_ip_hash, sessions.ip_hash),
--         last_seen_at = now()` — so every call that carries an
--         ip_hash writes it to the session, and last_seen_at
--         tracks liveness regardless.
--
--     (b) a new brigade-style check runs right after the existing
--         per-session check and before the vote upsert: for ANON
--         sessions only (v_sub is null) with a non-null
--         p_ip_hash, count votes in the last 24h from ANY session
--         sharing that ip_hash, and raise the identical
--         'rate_limited' / 'brigade-limit-exceeded' shape
--         (errcode 23505) at >= 100. Authed sessions (v_sub set)
--         are never subject to this check — only the existing
--         1000/24h per-session cap applies to them, matching the
--         chunk brief exactly.
--
--     (c) a partial index, sessions_ip_hash_idx, to make the new
--         join-and-count query (join votes to sessions on
--         ip_hash) cheap at scale.
--
--   p_ip_hash is unused by any caller as of this migration — no
--   route/wrapper code is touched here. 54.3 (a later chunk) wires
--   /api/vote to extract+hash the client IP and pass it through,
--   at which point this overload actually engages. A2/A3/A4 in
--   the spec are marked partial until 54.3 lands and proves them
--   end-to-end via apps/e2e/tests/vote-backend.spec.ts.

create index if not exists sessions_ip_hash_idx
  on public.sessions (ip_hash)
  where ip_hash is not null;

drop function if exists public.cast_vote(uuid, text, text, smallint);

create function public.cast_vote(
  p_session_id  uuid,
  p_target_type text,
  p_target_id   text,
  p_value       smallint,
  p_ip_hash     text default null
)
returns table (
  value smallint,
  weight numeric,
  count numeric,
  raw_count bigint,
  voter_count bigint,
  persisted boolean
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_sub        text;
  v_age_days   int;
  v_weight     numeric;
  v_session_count int;
  v_ip_count   int;
  v_total      numeric;
  v_raw        bigint;
  v_voters     bigint;
begin
  if p_value is null or p_value not in (-1, 0, 1) then
    raise exception 'invalid_vote_value: % (expected -1, 0, or 1)', p_value
      using errcode = '22023';
  end if;

  if p_target_type is null or p_target_type not in ('season', 'comment') then
    raise exception 'invalid_target_type: % (expected season or comment)', p_target_type
      using errcode = '22023';
  end if;

  if p_target_id is null or p_target_id = '' then
    raise exception 'invalid_target_id: empty'
      using errcode = '22023';
  end if;

  -- 2. Ensure the session exists, and (new) write the ip_hash +
  --    liveness timestamp on every call that has one. coalesce
  --    means a call with no p_ip_hash never clobbers a previously
  --    recorded one.
  insert into public.sessions (id, ip_hash, last_seen_at)
  values (p_session_id, p_ip_hash, now())
  on conflict (id) do update
    set ip_hash      = coalesce(p_ip_hash, sessions.ip_hash),
        last_seen_at = now();

  select s.auth0_sub
    into v_sub
    from public.sessions s
   where s.id = p_session_id;

  if v_sub is null then
    v_weight := 0.100;
  else
    select extract(day from now() - u.created_at)::int
      into v_age_days
      from public.users u
     where u.auth0_sub = v_sub;

    if v_age_days is null then
      v_weight := 0.250;
    elsif v_age_days < 7 then
      v_weight := 0.250;
    else
      v_weight := 1.000;
    end if;
  end if;

  -- 5. Brigade rate-limit, per session (existing).
  select count(*)
    into v_session_count
    from public.votes v
   where v.session_id = p_session_id
     and v.created_at > now() - interval '24 hours';

  if v_sub is null and v_session_count >= 100 then
    raise exception 'rate_limited: anon session over 100 votes / 24h'
      using errcode = '23505',
            hint    = 'brigade-limit-exceeded';
  elsif v_sub is not null and v_session_count >= 1000 then
    raise exception 'rate_limited: authed session over 1000 votes / 24h'
      using errcode = '23505',
            hint    = 'brigade-limit-exceeded';
  end if;

  -- 5b. Brigade rate-limit, per IP (new). Anon sessions only —
  --    authed sessions never hit this, regardless of p_ip_hash.
  --    Counts votes in the last 24h from ANY session sharing
  --    p_ip_hash, so clearing the anon cookie / opening a private
  --    window doesn't reset the budget.
  if v_sub is null and p_ip_hash is not null then
    select count(*)
      into v_ip_count
      from public.votes v
      join public.sessions s on s.id = v.session_id
     where s.ip_hash = p_ip_hash
       and v.created_at > now() - interval '24 hours';

    if v_ip_count >= 100 then
      raise exception 'rate_limited: anon IP over 100 votes / 24h'
        using errcode = '23505',
              hint    = 'brigade-limit-exceeded';
    end if;
  end if;

  -- 6. Upsert the vote.
  insert into public.votes (session_id, target_type, target_id, value, weight)
  values (p_session_id, p_target_type, p_target_id, p_value, v_weight)
  on conflict (session_id, target_type, target_id) do update
    set value      = excluded.value,
        weight     = excluded.weight,
        updated_at = now();

  select coalesce(sum(v.value::numeric * v.weight), 0),
         coalesce(sum(v.value)::bigint, 0::bigint),
         coalesce(count(*) filter (where v.value <> 0), 0)::bigint
    into v_total, v_raw, v_voters
    from public.votes v
   where v.target_type = p_target_type
     and v.target_id   = p_target_id;

  return query select p_value, v_weight, v_total, v_raw, v_voters, true;
end;
$$;

-- Tighten EXECUTE privileges on the single cast_vote signature
--   that now exists in the catalog (the 4-arg function and its
--   grants were dropped above along with it).
revoke all on function public.cast_vote(uuid, text, text, smallint, text) from public;
revoke all on function public.cast_vote(uuid, text, text, smallint, text) from anon;
revoke all on function public.cast_vote(uuid, text, text, smallint, text) from authenticated;
grant execute on function public.cast_vote(uuid, text, text, smallint, text) to service_role;
