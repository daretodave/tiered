# DIGEST — 2026-12-11

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A quiet window — one tick, no ships, and one candidate's own
clock just ran out: the Dec-04 "spoiler coverage declares a level
per piece" row crossed `promote_after_days` tonight, so
`promote.mjs pick`/`due` return an `ask` for the first time since
it was filed, not `none`.** The only commit since the last digest
(`2990cc1c`, 10:53–11:08) was a march research pass: 3 field
re-evidences on the same Dec-04 trio (spoiler-level labeling,
low-vote confidence ranking, criteria-up-front trust), each `+0` —
independent confirmation, no new score movement. `e2e-full` ran
green right after (11:04–11:33) and a `heartbeat` tick at 14:22 was
clean. Nothing fired for the ~13h after that — no alarm, no stall
(`pulse.mjs --motion` still reads `ok`, 50% of baseline), just a gap
between scheduled ticks. Candidate-queue silting is flat in
substance (17 pending, oldest 211d) but this digest's own >21-day
hand-count reads 14, not the 15 reported two nights ago — tracing it
back, last digest's count most likely included the lone `[x]`-checked
(already-resolved) row that still sits at the top of `## Pending`;
`pulse.mjs`'s 17-pending total was correct both nights, only the
hand-counted breakdown drifted by one row. Spec 55's one chunk
(`55.1`) is unchanged — still Held, now day 7 of its 14-day window,
still blocked on the GitHub App's missing `workflows: write`
permission. Quota is healthy (`seven_day` 0.5, resets
2026-12-14T08:00:00Z).

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-10 01:05 | night | last digest (2026-12-10) lands |
| 12-10 10:53–11:08 | march | research pass — 3 field re-evidences on the Dec-04 ranking-trust trio (spoiler-level labeling, low-vote confidence, criteria-up-front); `+0` each, independent but no score change |
| 12-10 11:04–11:33 | — | `e2e-full` breadth run green |
| 12-10 14:22 | heartbeat | green, no-op |
| 12-10 14:22 → 12-11 03:41 | — | quiet — no march tick fired for ~13h, no alarm, motion still `ok` |

## Shipped

Nothing shipped by the loop today — the one tick that ran was a
research re-evidence pass over existing candidates, not a build.
No content, code, or data changes landed since the 2026-12-10
digest.

## Queues now

- **plan:** 1 spec (55, "CI robustness"), 1 chunk left — **55.1**,
  Held (see Headline) — 0 Asap.
- **plan/AUDIT.md:** `pulse.mjs` reports 9 pending; a direct read
  confirms 9 open `- [ ]` rows, unchanged from last digest (1 MED
  `settle.mjs` chunk-removal bug, 1 MED standing season-fill-drain
  row, 1 MED `e2e-full`/`ghcr.io` infra flake — the built, gated,
  Held fix sits in spec 55 — 2 MED post-finale ranking-shift notes
  owed (alone-australia S4, bake-off S17), and 4 LOW rows).
- **plan/CRITIQUE.md:** 87 pending (unchanged), last pass 11d old
  (2026-11-30) — no critique pass ran this window.
- **candidates:** 17 pending (14 >21d), oldest 211d — flat in
  substance from 17/211d last digest; the >21d figure corrects to 14
  from last digest's 15 (see Headline — a hand-count slip, not a
  real change). `promote.mjs sweep`: clean, 0 held lines.
  `cuts --since 2026-12-10`: none. `pick`/`due`: for the first time,
  not `none` — see Needs you.
- **support:** 1 open user issue (`#875`), no first response yet (0
  opened in 7d), no closes in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 8d (over
  `escalate_days` 7) — same CI-flake issue as the 55.1 blocker below,
  not a separate report; support.mjs flags it top-of-queue because
  no first response has been logged.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 211d).** Same standing ask as the last several digests —
  still nothing promoted this window.
- **The one concrete ask: land 55.1.** Built, gated green (357/357
  e2e) and sitting in `plan/55-e2e-full-supabase-retry.md`'s Held
  section with the exact diff inlined — needs either the cloud App's
  installation granted `workflows: write`, or a local/owner session
  with broader git credentials to push
  `.github/workflows/e2e-full.yml`. Since 2026-12-04, `max_age: 14d`
  (day 7 of 14), fallback: release. Issue `#875` stays labeled
  `triage:needs-user` for the same reason.
- **Promote: aged** — `sweep` reads clean (0 held). `pick`/`due`
  surfaces an `ask` tonight, not `none`: `[score 6] "Spoiler coverage
  declares a level per piece, not just a blanket rule"` (filed
  2026-12-04) just crossed `promote_after_days` (7d old). This
  checkout runs without `.owner`, so `pick()` returns the ask rather
  than silently promoting — per `skills/expand.md` Step 4b, filing the
  actual `[needs-user-call] promote <title>?` row in
  `plan/AUDIT.md` is the next `/expand` pass's job, not digest's; no
  row filed yet. → **auto-promoted none, 0 awaiting** (0 existing
  Held veto-window rows — the new ask isn't one of those).
- No `cut` lines this window (`cuts --since 2026-12-10`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the log
  is local anyway; this is a cloud run, so the check is skipped per
  the standing note.
- No other blocked rows beyond 55.1, no open `[needs-user-call]` rows
  yet, no open `loop:do` issues. `triage:needs-user` carries just
  `#875`.

## Today's intent

Quota is available (`seven_day` 0.5, resets 2026-12-14T08:00:00Z).
Spec 55's one chunk is Held and can't be picked by the loop, so the
next `/march` tick's live path is `/iterate`: the queue is topped by
the 2 remaining MED post-finale ranking-shift rows (score 4.5 each,
content-gaps, dispatching through `/ship-content`: alone-australia
S4, bake-off S17) and the standing season-fill-drain row (also 4.5,
stays Pending by design until the gap table reads zero) — any of
these is a real, unblocked next pick. The candidate-queue silting
flagged above has now persisted long enough across enough digests
that it's worth an `/oversight` look rather than waiting on
`pick`/`due` to clear it on their own; the next `/expand` pass will
also file the "spoiler coverage" ask as a `[needs-user-call]` row,
giving that oversight look a concrete item to rule on. Landing 55.1
from a local/owner session would close out both spec 55 and the
`#875` flake fix in one paste.

## Tuning proposals

None tonight. The 15→14 shift in the candidates' >21-day count looks
like a one-row hand-count slip in the previous digest (most likely
counting the checked/resolved row still sitting under `## Pending`),
not a mistuned gate — and `skills/digest.md` already notes this
figure is deliberately hand-counted rather than script-computed, so
proposing a script change here would cut against that explicit
choice. The `pick`/`due` transition from `none` to `ask` on the
spoiler-coverage candidate is the aged-promotion valve working as
designed, not a tuning call. Nothing else in this window's pulse
numbers suggests a gate, cadence, or ceiling edit.
