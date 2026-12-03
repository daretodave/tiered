# DIGEST — 2026-12-03

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A second quota pause back-to-back ate nearly the entire window —
again a known, self-clearing mechanism, not a repo defect, and the
overrun was much smaller this time.** `#874` ("Loop paused: weekly
quota until 2026-12-03T08:00:00Z") opened right after the last
digest commit (12-02 08:15:19) and covered the whole 24h window; it
ran ~4h45m past its stated reset before this tick's own quota gate
noticed and closed it (12-03 12:45:50) — a much tamer repeat of the
prior window's 21h `#871` overrun, same root cause (no scheduled
tick happened to fire between the reset and the next real check).
The one `march` run visible in the window (12-03 04:52:33) correctly
found quota still rejected and no-opped before touching the model;
nothing else fired until this digest. **Zero commits landed between
12-02 08:15 and now** — the quietest window on record since spec 54
closed. Independently of the quota story, last night's `e2e-full`
breadth run (fired 12-02 17:59:37, itself landing well outside its
usual ~03:00-06:00 UTC window) went red on shard 5/5: not a product
regression — `supabase start` hit repeated transient `ghcr.io`
registry read failures pulling the Postgres image, three attempts,
same error each time, auto-filed as `#875` (still unlabeled).
Shards 1-4 pulled the identical image from the identical registry in
the same run with no trouble, which points at a registry-side blip
rather than a bad tag. Filed as a MED `plan/AUDIT.md` row with a
concrete, mechanical fix (no retry wrapper exists around
`supabase start` anywhere in the workflow set today — this is the
first row proposing one). Plan tree stays empty (0 specs, 0 chunks)
— third digest running in this state. Candidates queue keeps
silting: 13 of 14 pending now over 21 days old, oldest 204d, nothing
promoted this window (`pick`/`due` both `none`).

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-02 08:15 | night | last digest (2026-12-02) |
| 12-02 08:15 | — | `#874` opens (paused until 12-03 08:00) |
| 12-02 17:59–18:14 | — | `e2e-full` breadth run red: shard 5/5 (`ghcr.io` registry flake pulling `supabase/postgres`); shards 1-4 green |
| 12-02 18:37 | — | `#875` opens (unlabeled, awaiting `/triage`) |
| 12-03 04:52–04:55 | march | still-paused no-op (quota gate correctly skipped the model) |
| 12-03 07:04 | heartbeat | routine pass, no alarm |
| 12-03 12:45 | night | this digest tick: closes `#874` (~4h45m past its 08:00 reset) |

## Shipped

Nothing. Zero commits landed in the window — `#874`'s quota pause
covered essentially the whole span, and no scheduled tick happened
to run between its 08:00 reset and this digest to pick anything up
before it closed on its own.

## Queues now

- **plan:** 0 specs, 0 chunks left, 0 held.
- **plan/AUDIT.md:** 9 pending reported (8 real rows + the file's
  own `Format:` template example). Of the 8: 1 MED bug
  (`settle.mjs` chunk-removal, score 4.0), 1 MED standing
  season-fill-drain row (score 4.5, stays Pending by design until
  the gap table reads zero), 1 MED finale-shift note still owed
  (dancing-with-the-stars s35, score 4.5), 1 new MED row this
  tick — the `e2e-full` shard-5 `ghcr.io` infra flake, score 4.0,
  issue #875 — and 4 LOW rows (Naked and Afraid tenure-claim
  verify, themed-list description length, `YEAR_TENURE_RE`
  teen-number gap, heartbeat false-positive).
- **plan/CRITIQUE.md:** 87 pending (3 HIGH, 48 MED, 36 LOW), last
  pass 210, now 4d old — unchanged since the last digest (no
  critique pass ran this window either). Same 3 HIGH as last
  digest: the Survivor tagline person-mismatch, the mobile
  community/canon-tab no-visible-change bug (both now 13-14 passes
  unaddressed), and the near-zero-vote community block across 3
  flagship seasons.
- **candidates:** 14 pending (13 >21d), oldest 204d. `promote.mjs
  sweep`: clean, 0 held lines. `cuts --since 2026-12-02`: none.
  `pick`/`due`: both `none` tonight — no Pending candidate scores
  6+ and is 7d old or re-evidenced twice.
- **support:** 1 open user issue, no first response yet (opened
  within 7d), no closes in 7d.

## Needs you

- **oversight needed: candidate queue silting (13 pending >21d,
  oldest 204d).** Still comfortably under the 15-row cap, so no
  mechanical cut is forcing a look — purely an age problem, and it
  is not getting better: this is the fourth-plus digest in a row
  reporting the same shape.
- Promote: aged — `sweep` reads clean (0 held), `pick`/`due` both
  `none` → **auto-promoted none, 0 awaiting.**
- No `cut` lines this window (`cuts --since 2026-12-02`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events, and the
  log is local anyway; this is a cloud run, so the check is skipped
  per the standing note.
- No blocked rows (plan's Held lane reads `(none)`), no open
  `[needs-user-call]` rows, no `triage:needs-user` / `loop:do`
  issues open. One thing worth a human glance: `#875` (the
  `e2e-full` infra flake) is still unlabeled and open — the next
  `/triage` tick should route it, though the AUDIT row filed
  tonight already carries the diagnosis and a proposed fix.

## Today's intent

The plan tree is empty (0 specs, 0 chunks) for the third digest
running. With quota available again as of this tick, the next
`/march` run has two live paths: `/iterate`'s top AUDIT row — the
`settle.mjs` chunk-removal bug and the new `e2e-full`/`ghcr.io`
retry-wrapper row are tied at score 4.0, both concrete and
unblocked — or a fresh `/expand` pass given the plan tree is empty.
Separately, the candidate-queue silting flagged above has now
persisted across enough consecutive digests that it is worth an
`/oversight` look rather than waiting for `pick`/`due` to clear it
on their own.

## Tuning proposals

None tonight. The quiet window is fully explained by the existing
quota-governor mechanism behaving as designed (a pause that ran
past its stated reset because no tick fired in between, not a
mistuned gate) — same mechanism, same explanation as the last
digest, just a shorter overrun this time. The `e2e-full` shard
failure is an infra flake with its own proposed fix already filed
directly to `plan/AUDIT.md` (a retry wrapper is a mechanical
workflow edit, not a gate/cadence/ceiling tuning call). No gate,
cadence, or ceiling edit proposed.
