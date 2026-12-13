# 56 — Confidence-weighted ordering for the live community rank

> A season's position in the live community rank is shrunk toward
> its show's own mean vote rate in proportion to how few votes it
> has, so a just-aired season sitting on a handful of ballots reads
> as "early," not "dead" or "secretly #1" — raw displayed counters
> (score, approval %, vote count) stay exactly as they are today.

## Why

`compute_weighted_rank` (`supabase/migrations/20260513000015_community_ranking.sql`)
ranks every season of a show purely by raw cumulative signed score
(`SUM(value * weight)` desc, then `vote_count` desc, then season
number asc). Once a show clears `VOTE_THRESHOLD` (5 distinct voters
this week, `src/lib/community/ranking.ts:26`) its seasons switch from
canon-mirror order to this live order, with no floor on how few
votes an *individual* season needs before its raw score is trusted
as a true read of its quality.

A just-aired season with 2 ballots nets a tiny score (e.g. `+0.2` to
`+2`, depending on weight); a decade-old season with thousands of
ballots nets a score in the hundreds even at a mediocre approval
rate. Raw-score ordering places the new season near the bottom of
the list — not because voters dislike it, but because it hasn't had
time to accumulate votes — reading as an abandoned or poorly-received
season rather than a fresh one. The inverse failure also exists: one
or two enthusiastic early votes can net a small positive score that
(at a show with mostly negative-scoring seasons) outranks seasons
with far larger, well-established positive totals, reading as a
surprise chart-topper on no real signal.

This codebase has already solved an adjacent instance of this exact
noise-floor problem twice, at different layers:
- `VOTE_THRESHOLD` (`ranking.ts:26`) gates the whole show between
  canon-mirror and live order on total distinct voters.
- `MOVER_VOTE_FLOOR` (`src/lib/community/live.ts:36`) excludes a
  season from the weekly "movers" ticker until it has 5+ voters,
  because critique pass-37 (#334) found 5- to 36-spot weekly swings
  driven by one or two ballots reading as real signal.

Neither covers the *steady-state rank position* itself: once a show
is over `VOTE_THRESHOLD`, every one of its seasons — including a
2-vote newcomer — is ranked by raw score with no confidence
adjustment. That gap is this spec's scope.

Both consumers of the live ranking — `GET /api/ranking/[show]`
(`src/app/api/ranking/[show]/route.ts`) and the show page's full
list (`CommunityRankList.tsx`) — read through
`getCommunityRanking` → `buildLiveRanking`
(`src/lib/community/ranking.ts`), so a fix at that boundary covers
both automatically. The weekly snapshot used for 7-day trend
(`recompute_rankings()`, same migration file) calls
`compute_weighted_rank` directly in SQL and persists its `rank`
column verbatim into `rank_snapshots` — it does **not** go through
`buildLiveRanking`. So the confidence adjustment must live inside
`compute_weighted_rank` itself (not only in the TS read path), or
the live rank and the snapshot baseline it diffs against would
silently use two different ranking definitions and `trend` would
compare apples to oranges.

## Design

**Where:** a new additive migration that `create or replace
function public.compute_weighted_rank(text)` — same signature,
same returned columns (`season_number, score, approval, vote_count,
rank`), only the internal ordering changes. Because
`recompute_rankings()` and both Next.js read paths all call this one
function, the fix is automatically consistent across the live page,
the API route, and the weekly snapshot with no second place to keep
in sync.

**The formula (Bayesian/"add-m" shrinkage toward the show's own
mean rate — the same family of fix as `VOTE_THRESHOLD` /
`MOVER_VOTE_FLOOR`, applied continuously instead of as a hard
cutoff):**

For each season row already aggregated by the existing CTE
(`score`, `vote_count`, both as today):

```
rate        = score / vote_count                          -- this season's per-vote rate
show_rate   = SUM(score) OVER () / SUM(vote_count) OVER () -- this show's own mean per-vote rate,
                                                            -- across its seasons with >= 1 vote
confidence  = vote_count / (vote_count + m) * rate
              + m / (vote_count + m) * show_rate
```

ordered by `confidence desc, vote_count desc, season_number asc`
(same tie-break shape as today), `rank` renumbered 1..N via
`row_number()` over that order exactly as now.

**Decisions made upfront (do not ask):**
- `m = 10` (a fixed pseudo-vote-count constant, defined once as a
  named constant in the migration's SQL comment and mirrored as a
  code comment — not user-facing, not stored). Twice
  `MOVER_VOTE_FLOOR`'s 5, since this shrinks a continuous rank
  position rather than gating a binary admit/reject, so it can
  afford to pull harder before a season's own votes dominate. If a
  later critique pass finds `m` is clearly too weak or too strong
  in practice, tune the constant in place — no schema change
  needed.
- `show_rate` is computed **per-show, from the same query**, not a
  cross-show global prior. Different shows have very different
  audience sentiment baselines (a beloved long-runner trends
  positive; a divisive one may trend slightly negative); shrinking
  toward the show's own mean is the honest baseline, and it needs no
  extra table or query.
- `score`, `approval`, and `vote_count` returned by the function are
  **untouched** — still the raw, honest cumulative figures. Only
  `rank` moves. `CommunityRankList.tsx` already renders raw
  `approval %` and raw `Votes` count on every row (confirmed in
  current code), so a season sitting at an unexpected rank with a
  visibly low vote count is self-explanatory without any new copy,
  column, or disclosure — no UI change in this spec.
- Seasons with **zero** votes are unaffected: they never appear in
  `compute_weighted_rank`'s result set today (the aggregating CTE
  only groups rows that exist in `votes`) and are appended by
  `buildLiveRanking` in canon-mirror order exactly as now. This
  spec only reorders rows that already have at least one vote.
  `VOTE_THRESHOLD`'s show-wide canon-mirror/live gate is untouched —
  this only changes ordering *within* the already-live branch.
- No backfill of `rank_snapshots`: existing historical snapshot rows
  keep whatever rank they were written with; the next weekly
  recompute (`recompute_rankings()`, Thursday 9pm ET cron) starts
  writing confidence-adjusted ranks going forward. One week's trend
  comparing an old-formula baseline to a new-formula live rank is
  the same cold-start cost any ranking-formula change pays, and
  `MOVER_VOTE_FLOOR` already suppresses any resulting one-off noisy
  swing from reaching the movers ticker.

## Contracts

- `compute_weighted_rank(p_show text)` keeps its exact signature and
  returned column set (`season_number, score, approval, vote_count,
  rank`); only the values in `rank` (and therefore row order) change
  for shows with 2+ seasons carrying votes.
- `GET /api/ranking/[show]`'s response shape is unchanged (same
  field names/types); only `rank`/`entries` order can differ from
  before this ships.
- `recompute_rankings()` and `rank_snapshots`'s schema are unchanged
  — they persist whatever `compute_weighted_rank` returns, as today.

## Acceptance

- **A1** `compute_weighted_rank`'s ranking for a show with 2+
  seasons carrying votes orders seasons by a confidence-shrunk score
  (each season's own rate blended with its show's mean rate,
  weighted by that season's vote count against a fixed pseudo-vote
  constant) instead of raw cumulative score.
- **A2** For every returned row, `score`, `approval`, and
  `vote_count` are identical to what `compute_weighted_rank` returns
  today (unchanged by this spec) — only `rank` differs.
- **A3** A season with zero votes is still absent from
  `compute_weighted_rank`'s result set and is still placed by
  `buildLiveRanking` via canon-mirror order, unaffected by this
  change.
- **A4** `recompute_rankings()`'s snapshot write uses the same
  confidence-adjusted rank as the live read (both call
  `compute_weighted_rank` directly) — no second formula to keep in
  sync.
- **A5** A colocated test (SQL-level fixture test or an equivalent
  pure-function test alongside `ranking.test.ts`, whichever the
  chunk's builder finds cleaner given the existing test harness)
  demonstrates: a 2-vote season with one early downvote no longer
  sorts below a 50-vote season with a larger negative net score, and
  a well-established, heavily-voted season's position is
  materially unchanged by the shrinkage (confidence case: large
  `vote_count` makes `confidence ≈ rate`).

## Open questions

(none — `m`, the per-show scope of `show_rate`, the "SQL not TS"
placement, and the no-UI-change, no-backfill decisions are all
resolved above; `m`'s exact value is a tunable starting constant,
not a blocking question)

## Chunks

Measure: 5 open · 0 closed · next A6

- [ ] **56.1** Confidence-shrunk `compute_weighted_rank` (additive migration replacing the function body only; same signature/columns) + colocated test proving the 2-vote-vs-50-vote reordering and the large-`vote_count` stability case · M · closes A1, A2, A3, A4, A5 · needs —
