# DIGEST — 2026-12-05

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A genuinely productive window, bookended by two quota pauses that
both overran their stated reset — the fourth-plus digest in a row
to report that exact shape, but this time with real shipping
between the pauses.** `#876` ("Loop paused: weekly quota until
2026-12-03T13:55:28Z") opened right after the last digest commit
(12-03 12:55:17) and didn't close until 12-04 05:54:21 — nearly 16
hours past its stated reset. The tick that cleared it kicked off a
chain of four commits: the 21st weekly season sweep (0 new gaps, 5
status-hygiene corrections, 5 `calendar.yml` finale-date additions),
a finale gate that filed 4 post-finale ranking-shift AUDIT rows, and
spec 55 opened and immediately built: **55.1** (the `e2e-full`
retry-wrapper fix for issue #875's `ghcr.io` flake) passed every gate
in-session — fast leg, `pnpm build`, the full `apps/e2e` suite
(357/357) — but the push to `.github/workflows/e2e-full.yml` was
refused by both the cloud App's installation token and the `.env`
`GH_TOKEN` PAT. It's now Held with the exact diff inlined, waiting
on a person. A later tick filed 3 fresh research candidates, and
this morning's tick closed a second pause (`#877`, ~5h16m past its
08:00 reset) and ran a themed-list review batch (no-op, as expected).
Breadth is currently green — three straight `e2e-full` runs since
the 12-02 flake that 55.1 is built to fix. One more finding worth
flagging: `plan/AUDIT.md`'s pulse-reported pending count (9) now
visibly undercounts the file's real `## Pending` section (12 open
`- [ ]` rows, 13 lines including the format template) — the gap
matches the already-Pending `countRows()` inline-comment-skip
candidate (score 5.6), and the 4 new finale-shift rows this tick
each carry exactly the self-contained `<!-- finale-shift:... -->`
marker that bug is documented to drop from the count.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-03 12:55 | night | last digest (2026-12-03) |
| 12-03 12:55 | — | `#876` opens (paused until 12-03 13:55) |
| 12-03 21:58–22:30 | — | `e2e-full` breadth run green |
| 12-04 05:52–05:55 | march | closes `#876` (~16h past its 13:55 reset) |
| 12-04 06:12–06:30 | march chain | 4 commits: weekly season sweep; finale gate (4 ranking-shift rows); spec 55 plotted asap; **55.1** built + gated green, then Held on a `.github/workflows/*` push permission wall |
| 12-04 11:25–11:57 | — | `e2e-full` breadth run green |
| 12-04 14:41–14:51 | march | research pass — 3 field candidates filed |
| 12-04 14:54 | — | `#877` opens (paused until 12-05 08:00) |
| 12-04 22:12 | march | still-paused no-op |
| 12-05 03:52 | march | still-paused no-op |
| 12-05 04:03–04:37 | — | `e2e-full` breadth run green |
| 12-05 13:14–13:38 | night→march | closes `#877` (~5h16m past its 08:00 reset); themed-list review batch, no-op |

## Shipped

- **Weekly season sweep (21st full pass).** 6 scout batches across
  all 68 catalogued shows, cross-grepped clean against the
  filesystem. No genuine new gap. Five status-hygiene corrections
  on confirmed dated sources: alone-australia, rhoc, the-challenge,
  below-deck-down-under flipped airing → hiatus (concluded, no next
  season airing); survivor flipped hiatus → airing, reversing an
  earlier sweep's erroneous flip (S51 is mid-run, finale dated
  2026-12-16). Five `calendar.yml` finale-date additions feeding the
  finale-detection gate.
- **Finale gate.** Filed 4 post-finale ranking-shift `plan/AUDIT.md`
  rows: the-challenge S42, below-deck-down-under S4, alone-australia
  S4, The Great British Bake Off S17 — joining the already-open
  dancing-with-the-stars S35 row.
- **Spec 55 opened, built, and Held in one tick.** **55.1** (retry
  wrapper for `e2e-full`'s `supabase start` step, closing issue
  #875's transient `ghcr.io` registry flake) passed its fast gate,
  `pnpm build`, and the full `apps/e2e` Playwright suite (357/357)
  in-session. The push itself was refused — "refusing to allow a
  GitHub App to create or update workflow
  `.github/workflows/e2e-full.yml` without workflows permission,"
  and the fallback `.env` `GH_TOKEN` PAT hit "Invalid username or
  token." Moved from Asap to Held with the exact patch inlined in
  `plan/55-e2e-full-supabase-retry.md` — landing it from a session
  with the right credentials is a paste, not a re-diagnosis.
  Re-labeled `#875` `triage:needs-user`.
- **Research pass.** Searched the five standing `plan/bearings.md`
  Research topics, filed 3 new field candidates at the promote
  floor: spoiler coverage should declare a level per piece rather
  than one blanket rule, low-vote items need confidence-based
  ranking instead of raw tallies, and rankings should state their
  criteria up front. None matched an existing Pending title, so none
  re-evidenced.
- **Themed-list review batch.** Rule 3 pass on 5 of 74 overdue
  ledger rows (oldest `last_reviewed` first). No extension candidate
  cleared the excellence gate — each was already staked elsewhere,
  off-thesis, still-airing, or outside a locked era range. Pure
  no-op: only `plan/LISTS.md` ledger timestamps moved.

## Queues now

- **plan:** 1 spec (55, "CI robustness"), 1 chunk left — **55.1**,
  Held (see above) — 0 Asap.
- **plan/AUDIT.md:** `pulse.mjs` reports 9 pending, but a direct
  read of the `## Pending` section finds 12 open `- [ ]` rows (13
  lines counting the file's own format template) — see Headline for
  why. Of the 12 real rows: 1 MED bug (`settle.mjs` chunk-removal),
  1 MED standing season-fill-drain row, 1 MED `e2e-full`/`ghcr.io`
  infra flake (score 4.0 — now has a built, gated, Held fix in spec
  55), 5 MED post-finale ranking-shift notes owed
  (dancing-with-the-stars S35, the-challenge S42,
  below-deck-down-under S4, alone-australia S4, bake-off S17), and
  4 LOW rows (unchanged: Naked and Afraid tenure claim,
  themed-list description length, `YEAR_TENURE_RE` teen-number gap,
  heartbeat false-positive).
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, 48 MED, 36 LOW), last
  pass 6d old — unchanged, no critique pass ran this window. Same 3
  HIGH as the last several digests: the Survivor tagline
  person-mismatch and the mobile community/canon no-visible-change
  bug (both now 14-15 passes unaddressed), and the near-zero-vote
  community block across 3 flagship seasons.
- **candidates:** 17 pending (14 >21d), oldest 206d — up from
  13/204d at the last digest (3 new field candidates filed this
  window, all at the promote floor). `promote.mjs sweep`: clean, 0
  held lines. `cuts --since 2026-12-03`: none. `pick`/`due`: both
  `none` tonight.
- **support:** 1 open user issue, first response 35.7h mean (1 of 1
  opened in 7d), no closes in 7d.

## Needs you

- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 206d).** Up from 13/204d at the last digest — the
  oldest-pending age keeps climbing with nothing promoted this
  window either. Fourth-plus digest running in this shape.
- **The one concrete ask: land 55.1.** Built, gated green (357/357
  e2e), and sitting in `plan/55-e2e-full-supabase-retry.md`'s Held
  section with the exact diff inlined — it just needs either the
  cloud App's installation granted `workflows: write`, or a
  local/owner session with broader git credentials to push
  `.github/workflows/e2e-full.yml`. Since 2026-12-04, `max_age: 14d`
  (day 2 of 14), fallback: release. Issue `#875` is labeled
  `triage:needs-user` for the same reason.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both
  `none` → **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-12-03`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the
  log is local anyway; this is a cloud run, so the check is skipped
  per the standing note.
- No other blocked rows beyond 55.1, no open `[needs-user-call]`
  rows, no open `loop:do` issues. `triage:needs-user` carries just
  `#875` (the 55.1 blocker, already covered above).

## Today's intent

Quota is available again (`seven_day` utilization 0.31, resets
2026-12-07T08:00:00Z). Spec 55's one chunk is Held and can't be
picked by the loop, so the next `/march` tick's live path is
`/iterate`: the queue is topped by the 5 MED post-finale
ranking-shift rows (score 4.5 each, all content-gaps, dispatching
through `/ship-content`) and the standing season-fill-drain row
(also 4.5, stays Pending by design until the gap table reads zero)
— any of these is a real, unblocked next pick. Separately, the
candidate-queue silting flagged above has now persisted long enough
that it's worth an `/oversight` look rather than waiting on
`pick`/`due` to clear it on their own, and landing 55.1 from a
local/owner session would close out both spec 55 and the `#875`
flake fix in one paste.

## Tuning proposals

None tonight. The quota-pause overruns are the same self-clearing
mechanism as the last several digests (a pause that runs past its
stated reset because no tick happens to fire in between) — not a
mistuned gate. The `plan/AUDIT.md` undercount flagged in the
Headline is real and newly visible, but it isn't a new tuning call:
it's the already-Pending `countRows()` inline-comment-skip candidate
(score 5.6, filed 2026-11-13) materializing against fresh evidence,
not a gate/cadence/ceiling edit this skill should propose directly.
