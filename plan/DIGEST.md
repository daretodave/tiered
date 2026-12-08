# DIGEST — 2026-12-07

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A quiet two-day window, same shape as the last several digests:
bookended by two weekly-quota pauses that both ran a few hours past their
stated reset, with exactly one real ship squeezed into the gap between
them.** `#878` (opened 12-05 18:57, until 12-06 08:00) didn't close until
12-06 11:47 — ~3h47m late — and the tick that cleared it immediately
shipped the oldest of the five open post-finale ranking-shift rows:
Dancing with the Stars S35, moved from provisional "airing now" framing to
a settled post-finale read (a judges-vs-audience-vote fairness fight, a
perfect score, a judge booed live — no winner or placement named), canon
held at rank 32, confirmed rather than reshuffled. That commit apparently
exhausted the week's remaining quota immediately: `#879` opened 21 seconds
after the tick ended and ran until 12-07 10:36 (~2h36m past its own 08:00
reset). The tick that cleared *that* pause ran a research re-evidence
pass — matched fresh field signal to 3 existing candidates filed
2026-12-04 (spoiler-level-per-piece headers, confidence-based low-vote
ranking, stating ranking criteria up front), each annotated `+0`, no new
candidates filed, none promoted. Breadth is green across all three
`e2e-full` runs this window (12-05, 12-06, 12-07). Spec 55's one chunk
(`55.1`, the `e2e-full`/`ghcr.io` retry fix) is unchanged — still Held, now
day 3 of its 14-day window, still blocked on the GitHub App's missing
`workflows: write` permission. The candidate queue's silting is also
unchanged in substance: 17 pending, 14 of them over 21 days old, oldest
now 207d (vs. 206d last digest) — the oversight flag from the last several
digests stands.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-05 13:14 | night | last digest (2026-12-05) |
| 12-05 18:57 | — | `#878` opens (paused until 12-06 08:00) |
| 12-05 21:33–21:36 | march | still-paused no-op |
| 12-06 02:48–02:50 | march | still-paused no-op |
| 12-06 03:40–04:10 | — | `e2e-full` breadth run green |
| 12-06 11:45–12:08 | march | closes `#878` (~3h47m past its 08:00 reset); finale-shift for Dancing with the Stars S35 |
| 12-06 12:08 | — | `#879` opens (paused until 12-07 08:00) |
| 12-06 19:31–19:33 | march | still-paused no-op |
| 12-07 01:29–01:32 | march | still-paused no-op |
| 12-07 03:59–04:30 | — | `e2e-full` breadth run green |
| 12-07 10:33–10:48 | march | closes `#879` (~2h36m past its 08:00 reset); research re-evidence pass (3 existing candidates, +0 each) |

## Shipped

- **Finale-shift — Dancing with the Stars season 35.** Closed the oldest
  of the five open post-finale ranking-shift rows (finale aired
  2026-11-24). Season 35's eyebrow/lede/pull/take_h2/body in
  `35-fall-2026.md` moved from pre-finale "airing now" framing to a
  settled post-finale read: a divisive two-night premiere, a season-long
  judges-vs-audience-vote fairness fight prominent enough that outside
  entertainers weighed in, and a finale night that delivered a perfect
  score and a judge audibly booed live — no winner, placement, or
  elimination outcome named. Canon held at rank 32, confirmed rather than
  reshuffled: the judging-voting tension is real evidence the canon's
  rubric rewards, but a divisive premiere, a backlash-drawing double
  elimination, a voting-platform outage, and an unresolved fairness
  debate keep it below its higher-tier historical-significance neighbors.
  `content/calendar.yml`'s DWTS S35 status corrected `scheduled` → `aired`
  (the field was stale; the finale had already happened). Research
  sourced via web search (TVLine, Comingsoon, The List, AOL), filtered for
  outcome-free reception signal before briefing the content-curator
  agent — same contract as the Love Is Blind S11 precedent. Verify green:
  typecheck, unit (3778), `content:check` (68 shows / 1072 seasons / 68
  canons ok), build, 357 e2e.
- **Research re-evidence pass.** Re-ran field research against the 5
  standing `plan/bearings.md` Research topics; matched existing signal to
  3 candidates filed 2026-12-04 (spoiler-level-per-piece headers,
  confidence-based ranking for low-vote items, stating ranking criteria up
  front) and appended a dated re-evidence line to each — all `+0` (no
  score movement), none crossed the promote floor. No new candidate
  titles filed this pass.

## Queues now

- **plan:** 1 spec (55, "CI robustness"), 1 chunk left — **55.1**, Held
  (see Headline) — 0 Asap.
- **plan/AUDIT.md:** `pulse.mjs` reports 9 pending; a direct read of the
  `## Pending` section finds 11 open `- [ ]` rows — the gap is the same
  known `countRows()` inline-comment-skip undercount (already a Pending
  candidate, score 5.6, filed 2026-11-13), which drops rows carrying a
  same-line `<!-- finale-shift:... -->` tag. Of the 11 real rows: 1 MED
  bug (`settle.mjs` chunk-removal), 1 MED standing season-fill-drain row,
  1 MED `e2e-full`/`ghcr.io` infra flake (score 4.0 — now has a built,
  gated, Held fix in spec 55), 4 remaining MED post-finale ranking-shift
  notes (the-challenge S42, below-deck-down-under S4, alone-australia S4,
  bake-off S17 — down from 5 now that DWTS S35 shipped tonight), and 4 LOW
  rows (unchanged: Naked and Afraid tenure claim, themed-list description
  length, `YEAR_TENURE_RE` teen-number gap, heartbeat false-positive).
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, unchanged — same two
  14-16-pass Survivor rows and the near-zero-vote community finding — plus
  the MED/LOW balance), last pass 8d old — no critique pass ran this
  window.
- **candidates:** 17 pending (14 >21d), oldest 207d — essentially flat
  from 17/14/206d at the last digest (the research pass re-evidenced 3
  existing rows rather than adding new ones). `promote.mjs sweep`: clean,
  0 held lines. `cuts --since 2026-12-05`: none. `pick`/`due`: both `none`
  tonight.
- **support:** 1 open user issue (`#875`), first response 35.7h mean (1 of
  1 opened in 7d), no closes in 7d.

## Needs you

- **oversight needed: candidate queue silting (14 pending >21d, oldest
  207d).** Essentially flat since the last digest (206d) — still nothing
  promoted this window. Same standing ask as the last several digests.
- **The one concrete ask: land 55.1.** Built, gated green (357/357 e2e)
  and sitting in `plan/55-e2e-full-supabase-retry.md`'s Held section with
  the exact diff inlined — needs either the cloud App's installation
  granted `workflows: write`, or a local/owner session with broader git
  credentials to push `.github/workflows/e2e-full.yml`. Since 2026-12-04,
  `max_age: 14d` (day 3 of 14), fallback: release. Issue `#875` stays
  labeled `triage:needs-user` for the same reason.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both `none` →
  **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-12-05`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the log is
  local anyway; this is a cloud run, so the check is skipped per the
  standing note.
- No other blocked rows beyond 55.1, no open `[needs-user-call]` rows, no
  open `loop:do` issues. `triage:needs-user` carries just `#875` (the
  55.1 blocker, already covered above).

## Today's intent

Quota is available again (`seven_day` utilization 0.04, resets
2026-12-14T08:00:00Z). Spec 55's one chunk is Held and can't be picked by
the loop, so the next `/march` tick's live path is `/iterate`: the queue
is topped by the 4 remaining MED post-finale ranking-shift rows (score 4.5
each, content-gaps, dispatching through `/ship-content`: the-challenge
S42, below-deck-down-under S4, alone-australia S4, bake-off S17) and the
standing season-fill-drain row (also 4.5, stays Pending by design until
the gap table reads zero) — any of these is a real, unblocked next pick.
The candidate-queue silting flagged above has now persisted long enough
across enough digests that it's worth an `/oversight` look rather than
waiting on `pick`/`due` to clear it on their own, and landing 55.1 from a
local/owner session would close out both spec 55 and the `#875` flake fix
in one paste.

## Tuning proposals

None tonight. The quota-pause overruns are the same self-clearing
mechanism as the last several digests (a pause that runs past its stated
reset because no tick happens to fire in between) — not a mistuned gate.
Nothing in this window's pulse numbers suggests a gate, cadence, or
ceiling edit; the candidate-silting flag above is a repeat of prior
digests' same observation, not a new tuning call.
