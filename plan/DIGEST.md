# DIGEST — 2026-12-14

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**The weekly quota pause from last night's digest resolved itself
exactly as designed, and once it lifted the loop used the reopened
window to finish spec 56 start to finish.** Issue `#886` ("Loop
paused: weekly quota until 2026-12-13T08:00:00Z") sat open from
2026-12-12 11:57 through the reset; the scheduled night run at
2026-12-13 02:08 hit the same gate and skipped cleanly (`seven_day`
read `rejected`, cached at 1) — that's the missing 2026-12-13 digest,
not a dropped tick. The first `march` after reset (2026-12-13
18:32–18:50, chained into a second run through 19:25) closed `#886`
and, finding spec 56 past its own 1-day veto window with issue `#883`
still open, released it clean: chunked (one chunk, A1–A5), built the
Bayesian confidence-shrinkage formula into `compute_weighted_rank()`,
proved it end-to-end against real Supabase in
`apps/e2e/tests/ranking-api.spec.ts`, closed the chunk, and settled
the spec out of `plan/README.md` into `plan/ARCHIVE.md` — all inside
one evening. Spec 55 is now the only entry left on the board,
unchanged: `55.1` still Held on the cloud App's missing
`workflows: write` permission, day 10 of its 14-day `max_age` (since
2026-12-04, fallback: release). `e2e-full` ran clean the morning
before the pause (12-13 09:53–10:24) and quota has since recovered to
`seven_day` 0.53 (resets 2026-12-14T08:00:00Z). Hand-counting
`plan/AUDIT.md`'s Pending section again finds 10 real rows against
`pulse.mjs`'s reported 9 — the same already-filed anchor-tag
undercount (candidates score 5.6) on the same three finale-shift rows
as last digest, not a new row.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-12 11:56 | quota gate | `#886` opens — `seven_day` rejected, loop paused until 2026-12-13T08:00:00Z |
| 12-13 02:08 | night | quota-gated, skipped cleanly — no 2026-12-13 digest |
| 12-13 09:53–10:24 | — | `e2e-full` breadth run green (last one before this digest) |
| 12-13 18:32–18:50 | march | reset reached — closes `#886`; veto sweep releases spec 56 (`#883` still open past its window); spec 56 chunked (one chunk, A1–A5) |
| 12-13 18:48–19:25 | march (chained) | 56.1 built, gated, proven (`ranking-api.spec.ts`), closed, settled — spec 56 archived |

## Shipped

**One spec landed end-to-end: confidence-weighted ordering for the
live community rank.** `compute_weighted_rank()` now ranks a show's
seasons by Bayesian add-m shrinkage (`m=10`) toward the show's own
mean per-vote rate instead of raw cumulative score, so a just-aired
season on a handful of ballots reads as "early" rather than "dead" or
a fluke chart-topper. `score`, `approval`, and `vote_count` are
untouched — only `rank` moves. Both read paths
(`GET /api/ranking/[show]` and `CommunityRankList.tsx`, via
`buildLiveRanking`) and the weekly snapshot (`recompute_rankings()`)
share the one SQL function, so all three stay consistent by
construction. Proven against a real local Supabase instance, not
mocked. `plan/56-confidence-weighted-community-rank.md` is now in
`plan/ARCHIVE.md`.

## Queues now

- **plan:** 1 spec left (55, "CI robustness"), 1 chunk — **55.1**,
  Held, day 10/14, fallback: release.
- **audit:** 9 pending per `pulse.mjs` (10 real — see Headline;
  known undercount, already filed).
- **critique:** 87 pending, last pass 14d ago.
- **candidates:** 15 pending (14 >21d), oldest 214d — unchanged from
  last digest; no promotion or rejection ran during the pause window,
  and tonight's sweep found nothing held to release or cut.
- **Support (fix-all):** 1 open user issue · first response none (0
  opened in 7d) · close none in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 12d (over
  `escalate_days` 7) — the nightly `e2e-full` CI-flake report behind
  55.1's own blocker, not a separate issue.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 214d).** No change tonight — the depth-promotion valve only
  fires on an open spec slot, and spec 55's Held chunk still occupies
  the board's one slot.
- **The one concrete ask: land 55.1.** Built, gated green, sitting in
  `plan/55-e2e-full-supabase-retry.md`'s Held section with the diff
  inlined — needs the cloud App's installation granted
  `workflows: write`, or a local/owner session with broader git
  credentials to push `.github/workflows/e2e-full.yml`. Day 10 of 14;
  4 days left before the fallback releases it.
- **Promote: aged** — `sweep` → clean: no held veto spec this window
  (spec 56's own window closed and released last night). Auto-promoted
  none, 0 awaiting.
- No `cut` lines this window (`cuts --since 2026-12-12`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the log
  is local anyway; this is a cloud run, so the check is skipped per
  the standing note.
- No other blocked rows beyond 55.1, no open `[needs-user-call]`
  rows, no open `loop:do` issues. `triage:needs-user` carries just
  `#875`.

## Today's intent

Quota is healthy (`seven_day` 0.53, resets 2026-12-14T08:00:00Z).
With spec 56 closed and spec 55 still Held, the next `/march` tick's
live path is `/iterate`: the queue is topped by four score-4.5 rows —
three MED post-finale ranking-shift notes (alone-australia S4,
bake-off S17, selling-sunset S10, all dispatching through
`/ship-content`) and the standing season-fill-drain row (stays
Pending by design until the gap table reads zero). Landing 55.1 from
a local/owner session would close spec 55 and `#875` in one paste —
the board would then read zero open specs for the first time since
spec 48, and depth-promotion would have room to act on the candidate
queue the next time `/march` runs with two free slots.

## Tuning proposals

None tonight. The 2026-12-13 digest gap was the weekly quota gate
doing its job, not a mistuned cadence — the gate opened `#886`,
scheduled runs skipped clean through the window, and the first tick
after reset closed it per the documented contract. The 9-vs-10 AUDIT
undercount is the same already-filed `countRows()` anchor-tag bug
(score 5.6, Pending) re-confirmed, not a new finding. Nothing else in
tonight's pulse numbers suggests a knob needs retuning.
