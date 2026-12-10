# DIGEST — 2026-12-10

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**Three days, three real ships, and the quota-pause pattern's one outlier
yet: `#881`'s overrun stretched to ~14h49m past its 08:00 reset — by far
the longest gap of the last several digests — because the tick that would
have closed it on time (12-09 07:12–07:15) fired *before* the reset and
found itself still paused, then nothing else fired until 12-09 22:46.**
That tick cleared both the pause and two of the four open post-finale
ranking-shift rows in one run: The Challenge S42 (Cutthroat) moved from
provisional "airing now" framing to a settled post-finale read (a
code-of-conduct incident that removed three players mid-season, no
winner/placement named), canon held at rank 35. The tick before it
(12-08 00:04–00:22) had already cleared below-deck-down-under S4 — a
confirm-and-refresh pass since that season was authored entirely
post-finale back in July, so just a rank-1 confirmation, no provisional
rewrite. Two post-finale rows remain open (alone-australia S4, bake-off
S17). The 12-08 10:52–11:11 tick closed the prior pause (`#880`, ~2h55m
late — ordinary-sized overrun) on its way to shipping below-deck. The
most recent tick (12-09 22:46–23:08) also ran a themed-list 90-day review
batch — Rule 2 (season fill) stalled again (every `plan/CADENCE.md` gap
row still starred confirmed-but-unaired), so Rule 3 fell through to the
5 oldest-due lists; all 5 reconfirmed accurate, nothing changed. Breadth
is green across both `e2e-full` runs this window (12-08, 12-09). Spec
55's one chunk (`55.1`) is unchanged — still Held, now day 6 of its
14-day window, still blocked on the GitHub App's missing
`workflows: write` permission. The candidate queue's silting is also
unchanged in substance: 17 pending, 15 of them over 21 days old, oldest
now 210d (vs. 207d last digest) — the oversight flag from the last
several digests stands.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-08 00:00 | night | last digest (2026-12-07) lands |
| 12-08 00:04–00:22 | march | finale-shift for The Challenge S42 (Cutthroat); opens `#880` (paused until 12-08 08:00) |
| 12-08 08:00–08:33 | — | `e2e-full` breadth run green |
| 12-08 10:52–11:11 | march | closes `#880` (~2h55m past its 08:00 reset); finale-shift for below-deck-down-under S4; opens `#881` (paused until 12-09 08:00) |
| 12-08 22:20–22:22 | march | still-paused no-op |
| 12-09 07:12–07:15 | march | still-paused no-op (fires before the 08:00 reset) |
| 12-09 07:27–07:56 | — | `e2e-full` breadth run green |
| 12-09 22:46–23:08 | march | closes `#881` (~14h49m past its 08:00 reset); themed-list 90-day review batch (5 lists, no changes needed) |

## Shipped

- **Finale-shift — The Challenge season 42 (Cutthroat).** Season 42's
  eyebrow/lede/pull/take_h2/body moved from pre-finale "airing now, still
  has to earn the slot" framing to a settled post-finale read: the
  three-team Cutthroat revival delivered on its format promise (straight
  draft, team dailies, one elimination round a week, no swap twist), but
  the defining real-world storyline was a mid-season code-of-conduct
  incident that led to three players' removal (TVInsider, EntertainmentNow,
  The Tab). No winner, placement, or elimination-round outcome named.
  Canon held at rank 35, confirmed rather than reshuffled — the conduct
  incident treated as context, not a ranking argument. Verify green:
  typecheck, unit (3778), `content:check` (68 shows / 1072 seasons / 68
  canons ok), build, 357 e2e.
- **Finale-shift — below-deck-down-under season 4.** Season 4 (Canouan)
  was authored entirely post-finale back in the July season backfill, so
  this was a confirm-and-refresh pass rather than a provisional rewrite:
  the canon entry's tag/slot_argument/rationale now explicitly mark the
  top slot as confirmed now that the full eighteen-episode run has aired.
  Rank held at 1 — no outcome, firing, or departure detail named. Verify
  green: same suite, 357 e2e.
- **Themed-list 90-day review batch.** Rule 2 (season fill) stalled this
  tick — every `plan/CADENCE.md` gap-table row starred
  confirmed-but-unaired, zero unstarred actionable gaps — so Rule 3 fell
  through to the review floor (5+ lists past 90 days outranks new-list
  creation). Reviewed the 5 oldest-due: `the-judges-picked-a-side`,
  `the-competition-leaves-the-country`, `best-hosting`,
  `no-one-got-a-night-off`, `proving-the-debut-wasnt-luck`. Every entry
  re-verified against its season file and checked against each show's
  newest filed seasons for a thesis match; no entry changed on any of the
  5 — all clean, nothing new cleared the bar. `last_reviewed` bumped to
  2026-12-09 on all 5 ledger rows; `last_revised` untouched.

## Queues now

- **plan:** 1 spec (55, "CI robustness"), 1 chunk left — **55.1**, Held
  (see Headline) — 0 Asap.
- **plan/AUDIT.md:** `pulse.mjs` reports 9 pending; a direct read of the
  `## Pending` section also finds 9 open `- [ ]` rows — the undercount gap
  noted in prior digests has closed as the finale-shift rows carrying the
  inline `<!-- finale-shift:... -->` tag have shrunk from 4 to 2. Of the 9
  real rows: 1 MED bug (`settle.mjs` chunk-removal), 1 MED standing
  season-fill-drain row, 1 MED `e2e-full`/`ghcr.io` infra flake (score
  4.0 — still has the built, gated, Held fix in spec 55), 2 remaining MED
  post-finale ranking-shift notes (alone-australia S4, bake-off S17 —
  down from 4 now that The Challenge S42 and below-deck-down-under S4
  shipped this window), and 4 LOW rows (unchanged: Naked and Afraid tenure
  claim, themed-list description length, `YEAR_TENURE_RE` teen-number gap,
  heartbeat false-positive).
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, unchanged — same two
  14-16-pass Survivor rows and the near-zero-vote community finding — plus
  the MED/LOW balance), last pass 10d old — no critique pass ran this
  window.
- **candidates:** 17 pending (15 >21d), oldest 210d — essentially flat
  from 17/14/207d at the last digest (no new candidates filed this
  window; one more row aged past the 21-day line). `promote.mjs sweep`:
  clean, 0 held lines. `cuts --since 2026-12-07`: none. `pick`/`due`: both
  `none` tonight.
- **support:** 1 open user issue (`#875`), no first response yet (0
  opened in 7d), no closes in 7d.

## Needs you

- **oversight needed: candidate queue silting (15 pending >21d, oldest
  210d).** Up slightly since the last digest (14/207d) — still nothing
  promoted this window. Same standing ask as the last several digests.
- **The one concrete ask: land 55.1.** Built, gated green (357/357 e2e)
  and sitting in `plan/55-e2e-full-supabase-retry.md`'s Held section with
  the exact diff inlined — needs either the cloud App's installation
  granted `workflows: write`, or a local/owner session with broader git
  credentials to push `.github/workflows/e2e-full.yml`. Since 2026-12-04,
  `max_age: 14d` (day 6 of 14), fallback: release. Issue `#875` stays
  labeled `triage:needs-user` for the same reason.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both `none` →
  **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-12-07`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the log is
  local anyway; this is a cloud run, so the check is skipped per the
  standing note.
- No other blocked rows beyond 55.1, no open `[needs-user-call]` rows, no
  open `loop:do` issues. `triage:needs-user` carries just `#875` (the
  55.1 blocker, already covered above).

## Today's intent

Quota is available again (`seven_day` utilization 0.5, resets
2026-12-14T08:00:00Z). Spec 55's one chunk is Held and can't be picked by
the loop, so the next `/march` tick's live path is `/iterate`: the queue
is topped by the 2 remaining MED post-finale ranking-shift rows (score 4.5
each, content-gaps, dispatching through `/ship-content`: alone-australia
S4, bake-off S17) and the standing season-fill-drain row (also 4.5, stays
Pending by design until the gap table reads zero) — any of these is a
real, unblocked next pick. The candidate-queue silting flagged above has
now persisted long enough across enough digests that it's worth an
`/oversight` look rather than waiting on `pick`/`due` to clear it on their
own, and landing 55.1 from a local/owner session would close out both
spec 55 and the `#875` flake fix in one paste.

## Tuning proposals

None tonight. `#881`'s ~14h49m overrun is the longest of the last several
digests' quota-pause gaps, but it's still the same self-clearing
mechanism — a tick fired just before the stated reset, found itself still
paused, and the next scheduled tick happened not to land again for nearly
15 hours — not a mistuned gate. Worth a watch if the gap length keeps
growing digest over digest, but one outlier isn't yet a pattern. Nothing
else in this window's pulse numbers suggests a gate, cadence, or ceiling
edit; the candidate-silting flag above is a repeat of prior digests' same
observation, not a new tuning call.
