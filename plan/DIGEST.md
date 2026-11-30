# DIGEST — 2026-11-30

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**The quota pause-and-reset cycle ran three more days past the last
digest (#865, #868, #870 — closing 2026-11-27 through 2026-11-30
16:17) before finally clearing: `quota.mjs show` now reads `seven_day
utilization: 0.01`, the healthiest reading this window has produced,
and `pulse.mjs --motion` confirms the floor broke with it — 8 shipped
against a 14.5 baseline (floor 7.25), `ok` after three straight
`stalled` weeks.** The loop used the reclaimed budget immediately:
inside the short pre-#865 window it landed a genuine root-cause fix
(`scripts/finale-gate.mjs` now also reads `plan/AUDIT_ARCHIVE.md`
before filing, after 14 already-shipped finale-shift rows got
re-filed as fresh work when the 2026-11-01 nexus trim deleted their
closed text instead of archiving it — all 14 restored to `[x]` with
their original shipping commits cited). Then, once #870 cleared,
**spec 54** (IP-level rate-limit backstop for guest votes) auto-
promoted on 11-28 and released from its veto window went from
chunked to both ready chunks built end-to-end in one tick: 54.1
(`ipHash` module — salted SHA-256 over `x-forwarded-for`, monthly
salt rotation) and 54.2 (the additive `cast_vote` migration adding
the IP-brigade backstop check for anon sessions), both closed and
settled, with critique pass 210 run in between (1 new LOW finding,
3 reconfirmed MED→HIGH / LOW→MED bumps). 54.3 (route wiring + e2e
brigade tests) is the one chunk left. The nightly breadth check
(`e2e-full`) stayed green on its latest run (2026-11-30, headSha
395570bd); HEAD's deploy reads ready. The candidates queue remains
the standing oversight item: 14 pending (12 over 21 days old, oldest
now 201d), still under its 15-row cap, still with nothing promoted
this window.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 11-27 19:36–19:40 | march | season backfill — rhoslc Season 7 (the-circle/rhoslc season-fill drain row closes out, gap table 31/33) |
| 11-27 19:41 | night | last digest (2026-11-27) |
| 11-27 ~19:39–11-28 10:57 | — | #865 open (paused until 11-28 08:00); recovery ran ~1h11m past the stated reset |
| 11-28 11:08–11:34 | march | spec 54 auto-promoted (veto until 11-29); root-cause fix — `finale-gate.mjs` restored 14 wrongly-re-filed finale-shift rows to `[x]`, now reads `plan/AUDIT_ARCHIVE.md` too; finale-shift note — Love Is Blind season 11 "Boston" — then re-exhausted, #868 opened (paused until 11-29 08:00) |
| 11-28 ~11:36–11-29 08:01 | — | #868 open; `night` 11-28 run completed (18:20, outside the pause window) |
| 11-29 08:03–08:21 | march | depth-promotion reality-check rejected (no real scope); themed-list review batch (5 lists past the 90-day floor) — then re-exhausted, #870 opened (paused until 11-30 08:00) |
| 11-29 ~08:23–11-30 16:17 | — | #870 open; `night` 11-29 run completed (18:48, outside the pause window) |
| 11-30 16:17 | — | #870 closes; `quota.mjs show` next reads `seven_day utilization: 0.01` — no further pause this window |
| 11-30 16:25–17:56 | march | veto sweep released spec 54; chunked; 54.1 (`ipHash` module) built, closed, settled; critique pass 210 (1 new LOW, 3 reconfirmed bumps); 54.2 (`cast_vote` IP-brigade migration) built, closed, settled |
| 11-30 23:30 | night | this digest |

## Shipped

- **Root-cause fix — finale-gate duplicate re-filing.** `plan/AUDIT.md`
  carried 14 finale-shift rows (survivor:48, amazing-race:38,
  top-chef:22, love-island-uk:13, the-ultimatum:4, project-runway:22,
  rhoa:17, married-at-first-sight:20, below-deck-mediterranean:11,
  alone:13, masterchef-australia:18, 90-day-fiance:12,
  americas-got-talent:21, masterchef:16) that had already shipped and
  closed months ago; the 2026-11-01 nexus-adoption trim deleted their
  closed text outright instead of archiving it, so a later sweep's
  idempotency check (which only reads the live file) treated them as
  brand-new unresolved work. Verified all 14 against the live catalog
  and their original shipping commits, restored to `[x]`, and fixed
  `scripts/finale-gate.mjs` to also check `plan/AUDIT_ARCHIVE.md`
  before filing — can't recur. Two genuinely new rows (love-is-blind
  s11, dancing-with-the-stars s35) were left as real pending work;
  love-is-blind s11 shipped the same tick (see below).
- **Finale-shift note — Love Is Blind season 11 "Boston."** Spoiler-
  safe ranking-shift note filed and closed.
- **Season backfill — rhoslc Season 7.** Premiered 2026-09-16, still
  airing, premise/format-only per spoiler discipline P0; filed as a
  new tail canon entry, no existing ranks shifted. Season-fill drain
  gap table now 31 shows / 33 gap-slots.
- **Themed-list review batch** — 5 lists past the 90-day review floor
  reviewed; `plan/LISTS.md` `last_reviewed` bumped across all 5.
- **Spec 54 (IP-level rate-limit backstop for guest votes)** —
  auto-promoted 11-28, veto window cleared, chunked and built two of
  three chunks in one tick: **54.1** `ipHash` module (salted
  SHA-256 over the client IP, monthly salt rotation, colocated
  tests covering multi-entry `x-forwarded-for`, a missing header,
  and the salt rotating across a UTC month boundary); **54.2** the
  additive `cast_vote()` migration (`p_ip_hash` parameter, a new
  anon-session-only 24h brigade check keyed on shared `ip_hash`,
  a partial index on `sessions.ip_hash`) — purely additive, unused
  until 54.3 wires a caller. Both closed and settled. **54.3**
  (route + wrapper wiring, e2e brigade tests, `.env.example`,
  posture-doc note) is the one chunk left.
- **Critique pass 210** — 1 new LOW finding (`/themes`'s own nav,
  breadcrumb, and H1 all say "Lists," never "Themes," while the
  route is `/themes`) and 3 reconfirmed bumps: the Survivor hero-
  tagline person-mismatch and the mobile community/canon-tab
  no-visible-change bug both bumped MED→HIGH (both independently
  reconfirmed byte-for-byte unaddressed for 13-14 passes running),
  plus the Survivor/Heroes vs. Villains eyebrow-line mobile orphan
  bumped LOW→MED (4 passes unaddressed).
- **1 depth-promotion candidate reality-checked and rejected** (no
  real scope once written out).

## Queues now

- **plan:** 1 spec (54), 1 chunk left (54.3), 0 held.
- **plan/AUDIT.md:** 8 pending reported (matches a direct hand-count
  under `## Pending`: 7 real rows + the file's own `Format:` template
  example). Of the 7 real rows: 1 MED bug (`settle.mjs` chunk-removal,
  score 4.0 — top of `/iterate`'s dispatch path), 1 MED standing
  season-fill-drain row (score 4.5, stays Pending by design until the
  gap table reads zero), 1 MED finale-shift note still owed
  (dancing-with-the-stars s35, score 4.5), and 4 LOW rows (Naked and
  Afraid tenure-claim verify, themed-list description length,
  `YEAR_TENURE_RE` teen-number gap, heartbeat false-positive). The
  known undercount candidate (score 5.6, still unfixed) found no
  material gap tonight — the 14 duplicate finale-shift rows that
  drove the prior digest's 24-vs-8 discrepancy are now genuinely
  closed, not merely hidden.
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, 48 MED, 36 LOW), last pass
  210, same-day (2026-11-30). The 3 HIGH: the Survivor tagline
  person-mismatch, the mobile community/canon-tab no-visible-change
  bug (both bumped tonight), and the near-zero-vote community block
  across 3 flagship seasons (bumped at pass 209, unchanged tonight).
- **candidates:** 14 pending (12 >21d), oldest 201d. `promote.mjs
  cap`: clean, 14 vs. cap 15. `sweep`: clean, 0 held lines. `cuts
  --since 2026-11-27`: none. `pick`/`due`: both `none` tonight — no
  Pending candidate scores 6+ and is 7d old or re-evidenced twice.
- **support:** 0 open user issues, no activity to report this tick.

## Needs you

- **oversight needed: candidate queue silting (12 pending >21d,
  oldest 201d).** Same 12-over-21d count as the 2026-11-27 digest;
  the oldest-pending age climbed another 3 days (198d → 201d) with
  nothing promoted in between (`pick`/`due` both `none` again
  tonight). The queue sits comfortably under its 15-row cap, so no
  mechanical cut is coming to force a look — this is purely an age
  problem now.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both
  `none` → **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-11-27`: none).
- No `rotate` lines — `secrets.mjs audit`'s log is local; this is a
  cloud run, so the check is skipped per the standing note.
- No blocked rows (plan's Held lane reads `(none)`), no open
  `[needs-user-call]` rows, no `triage:needs-user` / `loop:do` issues
  open, nothing else to escalate.

## Today's intent

Spec 54's last chunk, **54.3** (route + wrapper wiring, e2e brigade
tests, `.env.example`, posture-doc note), is the next ready pick —
threading `ipHash` through `src/app/api/vote/route.ts` and
`castVote()`, then extending `apps/e2e/tests/vote-backend.spec.ts`
to prove the anon-session brigade check (A2/A3) and confirm authed
sessions stay exempt (A4). Once 54 closes, the plan tree goes empty
again, same as after spec 53 — the next `/march` tick's likely path
is either `/iterate`'s top AUDIT row (the `settle.mjs` chunk-removal
bug, score 4.0) or a fresh `/expand` pass. The top open critique
finding worth editorial attention: the near-zero-vote community
block, now a HIGH across 3 flagship seasons with no prescribed fix —
still an editorial-judgment call on the empty-state copy, not a
mechanical one.

## Tuning proposals

One tonight, evidence appended to an existing `plan/CANDIDATES.md`
row — no gate, cadence, or ceiling edited directly:

1. **Cloud workflows need a fallback for org-level Claude access
   outages** (`[score 5.4]`, pending since 2026-08-20, now carrying
   six update notes). Appended an `Update (digest 2026-11-30)` citing
   three more pause-and-reset cycles (#865, #868, #870) in the days
   since the last digest, including one back in the familiar
   near-24h band (#868) — then a break in the pattern: once #870
   closed, `quota.mjs show` read `seven_day utilization: 0.01`, the
   healthiest reading this candidate's update history has recorded,
   and the loop used the reclaimed budget for 16 commits with no
   re-exhaustion through this digest. `pulse.mjs --motion` confirms
   the throughput effect broke too — `ok` after three straight
   `stalled` weeks. Noted this as one data point, not a structural
   fix (the same pattern could resume next week) — the fix sketch's
   two levers (a pay-per-token fallback, or a cadence/ceiling change)
   remain the only ones that would make a healthy reading the norm
   rather than a lucky week, and both still need a human call at the
   next `/oversight` session. No score change.
