# DIGEST — 2026-12-12

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**Two real ticks since last digest, both plan-admin rather than
content: a depth promotion that cleared last night's "ask," and a
weekly sweep that both found new seasons and quietly grew the AUDIT
queue by one.** At 04:20–04:33 `march`'s queue-depth promotion
(`promote_queue_depth: 2`, only spec 55 open) resolved last night's
Needs-you item: it auto-promoted "Low-vote items need
confidence-based ranking, not raw tallies" (score 6.0) into spec 56,
opening veto issue `#883`, and separately **rejected outright** the
"spoiler coverage declares a level per piece" candidate — spec.md's
no-spoilers stance is absolute, so a graduated-severity label would
mean deliberately authoring the thing the rule exists to prevent.
Candidates dropped from 17 to 15 pending in one tick (one promoted
out, one rejected out), 14 still over 21 days. Then at 21:30–21:49 the
22nd full weekly season sweep landed: two new seasons found
(amazing-race S40, the-voice S31 "Celebrity"), two gap-table
corrections (traitors-us 1*→3*, rhom's stale star removed), and
selling-sunset S10 flagged now-aired — which filed a third MED
post-finale ranking-shift row in `plan/AUDIT.md`, alongside the two
already owed (alone-australia S4, bake-off S17). Hand-counting the
Pending section tonight finds **10** real open rows, not the 9
`pulse.mjs` reports — same already-filed `countRows()` anchor-tag
undercount (candidates score 5.6) biting again now that a third
anchor-tagged finale-shift row exists; not a new finding. `e2e-full`
ran clean (11:54–12:26) and `heartbeat` was quiet (09:10). Spec 55's
one chunk (`55.1`) is unchanged — still Held, now day 8 of 14, still
blocked on the GitHub App's missing `workflows: write` permission.
Spec 56's own Held line (`veto until 2026-12-12`, `#883`, still open
and labeled `loop:veto`) closes its window **today** — tonight's
sweep still reads `wait`, not `release`, so nothing to act on yet.
Quota is healthy (`seven_day` 0.51, resets 2026-12-14T08:00:00Z).

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-11 03:49 | night | last digest (2026-12-11) lands |
| 12-11 04:20–04:33 | march | depth promotion — auto-promoted "confidence-weighted ranking" candidate into spec 56 (veto `#883`); rejected the "spoiler coverage" candidate outright (conflicts with spec.md's absolute no-spoilers stance) |
| 12-11 09:10 | heartbeat | green, no-op |
| 12-11 11:54–12:26 | — | `e2e-full` breadth run green |
| 12-11 21:30–21:49 | march | weekly season sweep — 2 new seasons (amazing-race S40, the-voice S31), 2 gap-table corrections, selling-sunset S10 flagged now-aired (new MED finale-shift AUDIT row) |

## Shipped

Nothing content- or code-facing landed tonight. Both ticks were
plan-admin: one candidate promoted into an unchunked spec, one
candidate rejected, and the weekly sweep's gap-table bookkeeping
(2 corrections + 1 new flagged-aired row). No season files, no
canon rebases, no code changes.

## Queues now

- **plan:** 2 specs (55 "CI robustness," 56 "Community ranking"), 1
  chunk left total — **55.1**, Held, day 8/14 — spec 56 not chunked
  yet (0/0 chunks, also effectively held behind its own veto window).
  0 Asap.
- **plan/AUDIT.md:** `pulse.mjs` reports 9 pending; a direct read
  finds **10** open `- [ ]` rows — the extra is tonight's new
  selling-sunset S10 finale-shift row, and the gap matches the
  already-filed `countRows()` anchor-tag undercount (score 5.6,
  Pending), not a new defect. Breakdown: 1 MED `settle.mjs`
  chunk-removal bug, 1 MED standing season-fill-drain row, 1 MED
  `e2e-full`/`ghcr.io` infra flake (built, gated, Held in spec 55),
  3 MED post-finale ranking-shift notes owed (alone-australia S4,
  bake-off S17, selling-sunset S10 — new tonight), and 4 LOW rows.
- **plan/CRITIQUE.md:** 87 pending (unchanged), last pass 12d old
  (2026-11-30) — no critique pass ran this window.
- **candidates:** 15 pending (14 >21d), oldest 212d — down from
  17 (14 >21d), 211d last digest: the depth-promotion tick consumed
  two (one promoted to spec 56, one rejected). `promote.mjs sweep`:
  1 Held line, reads `wait 56 #883 until 2026-12-12` — today's the
  day, but the window hasn't technically elapsed yet this run.
  `cuts --since 2026-12-11`: none.
- **support:** 1 open user issue (`#875`), no first response yet (0
  opened in 7d), no closes in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 9d (over
  `escalate_days` 7) — same CI-flake issue as the 55.1 blocker below,
  not a separate report.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 212d).** Depth-promotion cleared two rows tonight (one
  promoted, one rejected) via its own mechanical path, not
  `/oversight` — the standing silting ask is otherwise unchanged;
  still nothing promoted by a human call this window.
- **The one concrete ask: land 55.1.** Built, gated green and sitting
  in `plan/55-e2e-full-supabase-retry.md`'s Held section with the
  exact diff inlined — needs either the cloud App's installation
  granted `workflows: write`, or a local/owner session with broader
  git credentials to push `.github/workflows/e2e-full.yml`. Since
  2026-12-04, `max_age: 14d` (day 8 of 14), fallback: release. Issue
  `#875` stays labeled `triage:needs-user` for the same reason.
- **Promote: aged** — `sweep` → `wait 56 #883 until 2026-12-12`:
  **auto-promoted none, 1 awaiting.** Spec 56's own Held line closes
  today; issue `#883` is still open and labeled `loop:veto` — if it
  stays open past today, the next sweep releases it clean and spec
  56 becomes chunkable. If someone closes `#883` first, that's a veto
  and the spec, its roadmap row, and the Held line all come back out.
- No `cut` lines this window (`cuts --since 2026-12-11`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the log
  is local anyway; this is a cloud run, so the check is skipped per
  the standing note.
- No other blocked rows beyond 55.1 and 56's own veto window, no open
  `[needs-user-call]` rows, no open `loop:do` issues. `triage:needs-user`
  carries just `#875`.

## Today's intent

Quota is available (`seven_day` 0.51, resets 2026-12-14T08:00:00Z).
Both specs are effectively held (55.1 on permissions, 56 on its own
veto window), so the next `/march` tick's live path is `/iterate`:
the queue is topped by three MED post-finale ranking-shift rows
(score 4.5 each, content-gaps, dispatching through `/ship-content`:
alone-australia S4, bake-off S17, and tonight's new selling-sunset
S10) and the standing season-fill-drain row (also 4.5, stays Pending
by design until the gap table reads zero). The candidate-queue
silting flagged above has persisted across enough digests now that
it's worth an `/oversight` look even though tonight's depth promotion
mechanically drained two rows — that path only fires on an open spec
slot, not on the >21-day backlog itself. Landing 55.1 from a
local/owner session would close out spec 55 and the `#875` flake fix
in one paste; letting `#883` sit open one more day would make spec 56
chunkable without any owner action at all.

## Tuning proposals

None tonight. The 9-vs-10 AUDIT undercount is a re-confirmation of
the already-filed `countRows()` anchor-tag bug (score 5.6, Pending),
not a new finding — filing a duplicate candidate would just add
noise to an already-silted queue. The candidates count's 17→15 drop
is the depth-promotion valve working as designed (one aged candidate
promoted, one rejected on merits), not a gate or cadence issue.
Nothing else in this window's pulse numbers suggests a knob needs
retuning.
