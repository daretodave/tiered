# 55 — Retry wrapper for e2e-full's Supabase pre-start

> `supabase start` in the nightly e2e-full crawl fails the whole
> shard on a transient registry blip; wrap it in a retry loop so
> CI infrastructure flakiness doesn't read as a product
> regression.

## Why

Issue #875 (nightly e2e-full, shard 5/5, run 46935257119,
2026-12-02): `supabase start` failed three times in a row inside
its 5-minute step timeout, each attempt hitting the same
`ghcr.io` read failure (`failed to do request: ... EOF`) pulling
`ghcr.io/supabase/postgres:17.6.1.134` and its layer blobs.
Shards 1-4 pulled the identical image from the identical registry
in the identical run window without incident, so this reads as a
transient `ghcr.io` read-consistency blip, not a stuck tag or a
real defect — the shard never got a running stack to test
against, so no test in its URL set actually regressed. Diagnosed
by the 2026-12-03 digest (`plan/AUDIT.md`), filed at `/triage` as
a fix-now bug (Support: fix-all, issue author is OWNER).

`.github/workflows/e2e-full.yml`'s "Pre-start Supabase
containers" step (line 89-92) runs `supabase start` once, with no
retry, under a 5-minute step timeout. No retry wrapper exists
anywhere in the workflow set today (checked
`.github/workflows/*.yml`), so this is a net-new but mechanical
addition.

## Design

Wrap the single `supabase start` invocation in a bash loop: up to
3 attempts, a short sleep between them, and `supabase stop
--no-backup || true` before each retry so a half-started stack
doesn't collide with the next attempt. Keep the existing
`hashFiles('supabase/config.toml') != ''` guard untouched. Raise
the step's `timeout-minutes` from 5 to 12 so three attempts plus
backoff have room; each individual `supabase start` call still
has no inner cap beyond the step-level ceiling, matching today's
behavior.

**Decisions made upfront (do not ask):**
- Scope is `e2e-full.yml` only — the issue's own diagnosis and
  fix proposal name only that workflow; `march.yml` has no
  `supabase start` step of its own to touch (grep confirmed).
- 3 attempts, 10s sleep between them — enough to ride out a
  registry blip without materially lengthening a green run (first
  attempt succeeding, the common case, pays no extra cost).
- No change to the "File an issue on failure" job or its
  dedup/staleness logic — out of scope for this chunk.

## Contracts

- The step still gates on `hashFiles('supabase/config.toml') !=
  ''` (unchanged).
- The step still runs under its own `timeout-minutes` (12 instead
  of 5).

## Acceptance

- **A1** `supabase start` in `e2e-full.yml` retries up to 3 times
  on failure (with a `supabase stop --no-backup` reset and a
  short backoff between attempts) instead of failing the shard
  outright on the first transient error, and the step exits
  non-zero only after all attempts are exhausted.

## Open questions

(none — the fix is mechanical per the digest's diagnosis)

## Chunks

Measure: 1 open · 0 closed · next A1

- [ ] **55.1** Retry wrapper for e2e-full's `supabase start` step (#875) · S · closes A1 · needs —
