# DIGEST — 2026-12-02

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**The loop lost most of 2026-12-01 to a quota-pause overrun — not a
repo defect, and already root-caused by the tick that cleared it.**
`#871` ("Loop paused: weekly quota until 2026-12-01T08:00:00Z")
opened right after the last digest (11-30 23:36) and didn't close
until 2026-12-02T05:04:18Z — nearly 21 hours past its stated reset.
Every scheduled `march` tick in that window correctly saw quota
still rejected and exited clean before touching the model, so the
run log goes quiet rather than red: one no-op at 12-01 07:19, then
silence until the first tick that found quota available again at
12-02 05:01. That same tick closed `#871`, triaged the resulting
heartbeat false alarm (`#872`, "march has flatlined" — a genuine
~21.7h run-completion gap, but one the already-visible `#871` pause
fully explains), and built spec 54's last chunk: **54.3** (route +
wrapper wiring, e2e brigade tests) — closing and settling spec 54
end to end. A fresh, ordinary quota pause (`#873`) opened right
after and cleared on schedule (closed 08:08, ~8m past its 08:00
reset). `quota.mjs show`'s cached reading still shows the stale
pre-clear state (`seven_day utilization: 1 (rejected, resets
2026-12-02T08:00:00Z)`) — `#873`'s own close at 08:08 confirms it's
already cleared. The nightly `night` cron also produced no run at
all on 12-01 (same quiet-window shape — GitHub's own documented
scheduled-run drop under load, the same effect `march.yml`'s cron
comment already notes for top-of-hour runs, not a disabled
workflow). `e2e-full` stayed green on its last run (12-01, headSha
`7ac3ee86`, pre-54.3; no breadth run yet against HEAD, due on the
usual cadence). Plan tree is empty again (0 specs, 0 chunks) — same
shape as after spec 53. Candidates queue: 14 pending, 13 now over 21
days old (up from 12), oldest 202d (up from 201d) — still under its
15-row cap, still silting with nothing promoted this window.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 11-30 23:30 | night | last digest (2026-11-30) |
| 11-30 23:36 | — | `#871` opens (paused until 12-01 08:00) |
| 12-01 07:19–07:22 | march | still-paused no-op (quota gate correctly skipped the model) |
| 12-01 11:29–12:04 | — | `e2e-full` breadth run green (headSha `7ac3ee86`) |
| 12-01 08:00–12-02 05:01 | — | no further `march` or `night` runs for ~21h past `#871`'s stated reset — the pause outlasted its own window and no scheduled tick fired to notice until one finally ran |
| 12-02 02:11 | heartbeat | false-positive "march has flatlined" alarm opens `#872` (real ~21.7h gap, fully explained by the still-open `#871`) |
| 12-02 05:01–05:43 | march | tick fires: closes `#871` (21h overrun); builds, closes, settles **54.3** (route + wrapper wiring, e2e brigade tests) — spec 54 complete; triages `#872` as a second-occurrence false positive, roots it to the quota-pause overrun, closes it |
| 12-02 05:43 | — | `#873` opens (paused until 12-02 08:00) |
| 12-02 08:08 | — | `#873` closes, ~8m past its stated reset (ordinary) |
| 12-02 08:07 | night | this digest |

## Shipped

- **Spec 54 complete — IP-level rate-limit backstop for guest
  votes.** **54.3** (the one chunk left after last digest) wired
  `ipHash` through `src/app/api/vote/route.ts` and `castVote()`,
  and extended the e2e suite to prove the anon-session brigade check
  fires while authed sessions stay exempt. Combined with 54.1
  (`ipHash` module) and 54.2 (the additive `cast_vote` migration),
  shipped across the prior digest window, the whole spec is closed
  and settled: spec file archived, `plan/README.md`'s Specs table
  row dropped, plan tree back to 0 specs / 0 chunks.
- **Heartbeat false-positive, correctly triaged.** `#872` ("march
  has flatlined") was a real ~21.7h run-completion gap but not a
  disabled or broken workflow — every tick in the window correctly
  deferred to the still-open `#871` quota pause. Labeled, commented,
  closed; an addendum appended to the existing `#806` row in
  `plan/AUDIT.md` (same false-positive class, different trigger:
  this time a genuine gap caused by an already-visible, already-
  explained pause, not a stale API read) rather than a new row.

## Queues now

- **plan:** 0 specs, 0 chunks left, 0 held.
- **plan/AUDIT.md:** 8 pending reported (7 real rows + the file's
  own `Format:` template example). Of the 7: 1 MED bug
  (`settle.mjs` chunk-removal, score 4.0 — top of `/iterate`'s
  dispatch path; this tick's own 54.3 close was clean, no
  recurrence), 1 MED standing season-fill-drain row (score 4.5,
  stays Pending by design until the gap table reads zero), 1 MED
  finale-shift note still owed (dancing-with-the-stars s35, score
  4.5), and 4 LOW rows (Naked and Afraid tenure-claim verify,
  themed-list description length, `YEAR_TENURE_RE` teen-number gap,
  heartbeat false-positive — now carrying its second occurrence).
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, 48 MED, 36 LOW), last
  pass 210, now 2d old — unchanged since the last digest (no
  critique pass ran this window). The 3 HIGH: the Survivor tagline
  person-mismatch, the mobile community/canon-tab no-visible-change
  bug (both bumped at pass 210, now 13-14 passes unaddressed), and
  the near-zero-vote community block across 3 flagship seasons
  (bumped at pass 209).
- **candidates:** 14 pending (13 >21d), oldest 202d. `promote.mjs
  cap`: clean, 14 vs. cap 15. `sweep`: clean, 0 held lines. `cuts
  --since 2026-11-30`: none. `pick`/`due`: both `none` tonight — no
  Pending candidate scores 6+ and is 7d old or re-evidenced twice.
- **support:** 0 open user issues, no activity to report this tick.

## Needs you

- **oversight needed: candidate queue silting (13 pending >21d,
  oldest 202d).** Up from 12/201d at the last digest — the oldest-
  pending age climbed another day with nothing promoted
  (`pick`/`due` both `none` again). Still comfortably under the
  15-row cap, so no mechanical cut is forcing a look — purely an
  age problem.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both
  `none` → **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-11-30`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the
  log is local anyway; this is a cloud run, so the check is skipped
  per the standing note.
- No blocked rows (plan's Held lane reads `(none)`), no open
  `[needs-user-call]` rows, no `triage:needs-user` / `loop:do`
  issues open, nothing else to escalate.

## Today's intent

The plan tree is empty again (0 specs, 0 chunks) — the next
`/march` tick's likely path is either `/iterate`'s top AUDIT row
(the `settle.mjs` chunk-removal bug, score 4.0) or a fresh `/expand`
pass, same prediction as the last digest, just delayed a day by the
quota-pause overrun rather than acted on. The top open critique
finding worth attention: the two Survivor HIGH findings (tagline
person-mismatch, mobile community/canon-tab no-visible-change) have
now sat unaddressed for 13-14 passes running on the flagship show —
both have concrete suggested fixes already written into their rows
and no scoping blocker, unlike the third HIGH (the near-zero-vote
community block), which is still an editorial-judgment call on
empty-state copy.

## Tuning proposals

None tonight. The march/night quiet window was investigated and
fully explained by the existing quota-governor mechanism working as
designed (a pause that outlasted its stated reset, not a mistuned
gate) — the heartbeat false-positive it triggered was already
addended to the standing `#806` row by the tick that found it, not
filed fresh here. No gate, cadence, or ceiling edit proposed.
