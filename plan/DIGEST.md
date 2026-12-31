# DIGEST — 2026-12-31

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A clean night: one real defect surfaced and already carried
through triage, plot, and plan in the same stretch it was found.**
Last night's `E2E_FULL=1` crawl (run 52893630018, 2026-12-31T03:24Z)
went red on `claim_anon_session: query returned more than one row`
— a genuine race (`sessions.auth0_sub` has no uniqueness constraint,
so two concurrent claims for the same sub can both fall through to
the insert branch). Filed as issue #908, triaged `loop-queued`, and
plotted same-day as spec 60 (one chunk, asap lane) in commit
35a6e4ce — no new AUDIT row needed, it's already live in the plan.
Otherwise the week's chronic weekly-quota pattern continued: two
more pause cycles (#905, #907) since the last digest, each resolved
by the gate's own fail-open-on-stale-cache behavior rather than a
true reset, and the latest reading (0.92, `allowed_warning`) is now
soft-skipping scheduled ticks without opening a new pause issue.
Candidate-queue silting is unchanged and still the single most
overdue "needs you" item: 14 of 14 pending rows are over 21 days
old, oldest 232 days — eleven days past the 2026-12-19 digest's
first flag of this same threshold breach.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-29 18:19 | night | last digest landed (3fa4e37d) |
| 12-29 18:19–18:45 | — | `#905` quota pause opens immediately after |
| 12-29 18:45 & 23:57 | march | both quota-gated, skipped cleanly — no-op |
| 12-30 06:06 | march | failed (pre-existing crash-issue dedupe path, no new issue — same class as the still-open #900/55.1 blocker) |
| 12-30 14:16–14:30 | march | gate fails open on stale cache; depth-promotion — auto-promoted spec 59 (veto until 12-31, #906) |
| 12-30 14:30 | — | `#907` quota pause opens 4 min after the tick above |
| 12-30 17:51 | night | quota-gated (paused, #907), skipped cleanly — no digest |
| 12-30 20:55 & 12-31 01:40 | march | both quota-gated on #907, skipped cleanly — no-op |
| 12-31 03:24–04:01 | — | nightly `E2E_FULL=1` red — shard 5/5, `claim_anon_session` duplicate-row race (new, issue #908) |
| 12-31 08:38–08:55 | march | gate fails open on stale cache; `#907` auto-closes; triaged #908, plotted spec 60.1 |
| 12-31 16:48–16:51 | march | skipped — soft `allowed_warning` threshold (0.92 ≥ 0.80), no new pause issue this time |
| 12-31 17:59 | night | this digest |

## Shipped

Nothing shipped to product code tonight — the two non-digest
commits since 2026-12-29 were both plan-only: **depth-promotion**
(auto-promoted spec 59, "VotePair blind-until-cast," veto open
until today) and **triage+plot** of the new `claim_anon_session`
race as spec 60 (60.1, one chunk, no blocker — queued behind 55.1
and 59 in the asap lane). No specs closed this window.

## Queues now

- **plan:** 3 specs, 2 chunks left, 1 held. Asap lane: 55.1 (#900,
  Held — see below) then 60.1 (#908, claim_anon_session race, no
  blocker of its own). Held: 55.1 (push-permission wall, since
  2026-12-25) and 59 (auto-promoted, veto window closes today,
  2026-12-31, #906).
- **audit:** 10 pending per `pulse.mjs`. Two still-open finale-shift
  notes carry the top live score (4.5 each: Survivor S51, finale
  2026-12-16; the-circle S8, finale 2026-12-18) — both unpicked
  since filing.
- **critique:** 87 pending, last pass 32d ago — unchanged since the
  last digest; no pass ran in the quota-squeezed window.
- **candidates:** 14 pending (14 >21d), oldest 232d — unchanged in
  count and composition since the 12-29 digest; no sweep action
  available (nothing newly Held to release, nothing new to cut).
- **Support (fix-all):** 2 open user issues · first response 4.7h
  mean (1 of 1 opened in 7d) · close none in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 28d (over
  `escalate_days` 7) — unchanged; the nightly `e2e-full` CI-flake
  report behind 55.1's own blocker, not a separate issue.
- **The one concrete ask, still open: land 55.1 manually, or grant
  the cloud App `workflows: write`.** Unchanged since 2026-12-25 —
  same push-permission wall, same inlined diff in
  `plan/55-e2e-full-supabase-retry.md`'s Blocked section.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 232d).** Eleven days since the 12-19 digest first flagged
  this threshold breach (then: 14 >21d, oldest 219d) — no relief
  across three digests running. No depth-promotion this window
  touched a long-aged Pending row either (both landed on
  recently-filed material: spec 59 was itself fresh, spec 60 is
  issue-born from last night).
- **Promote: aged** — `sweep` → spec 59's own veto window (#906)
  closes today but isn't past it yet. Auto-promoted none, 1
  awaiting.
- No `cut` lines this window (`cuts --since 2026-12-29`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events; cloud run,
  skipped per the standing note anyway.
- Two finale-shift notes are owed, not yet picked up: Survivor S51
  (finale 2026-12-16), the-circle S8 (finale 2026-12-18) — unchanged
  since the 12-29 digest.
- No open `[needs-user-call]` rows, no open `loop:do` issues.
  `triage:needs-user` carries just `#875`.

## Today's intent

Quota is reading 0.92 (`allowed_warning`) — high enough that the
next few scheduled ticks will keep soft-skipping until the window
resets 2027-01-04. When a tick does land, the asap lane's live path
is spec 60.1 (`claim_anon_session` duplicate-row fix — dedupe,
unique partial index, race-safe RPC) once 55.1's Held status or
spec 59's closing veto window clears the lane ahead of it; spec 59
itself (VotePair blind-until-cast) comes free to build the moment
today's veto window on #906 passes with no close. Failing a lane
opening, `/iterate`'s queue is topped by the two finale-shift notes
(score 4.5 each: Survivor S51, the-circle S8). Landing 55.1 from a
local/owner session, or granting the App `workflows: write`, remains
the single action that unblocks the most.

## Tuning proposals

None net-new tonight. The quota pattern's gate-fails-open-on-stale-
cache behavior ran twice this window (12-30 14:16, 12-31 08:38) and
both times correctly let a tick through rather than wrongly
extending the pause — that's the mechanism working as designed, not
a mistuning. Nothing else in tonight's pulse numbers suggests a knob
needs retuning.
