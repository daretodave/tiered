# DIGEST — 2026-12-19

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**The quota-exhaustion pattern this candidate queue has tracked since
August silenced the night shift itself for five straight nights, and
tonight's tick is the first `/digest` to actually run since
2026-12-14.** Five more weekly-quota pause cycles opened and closed
in the gap (#887 → #891, each resetting cleanly at its stated
08:00Z boundary), and every scheduled `night` run from 2026-12-15
through 2026-12-18 hit the quota gate's pre-flight skip (`cached
seven_day utilization: 1 (rejected)`) before Claude Code ever
started — confirmed in each run's own log. `march` kept shipping
through the narrow windows between pauses regardless: 14 commits in
five days, three finale-shift notes landed and closed out through
`/ship-content`, a depth-promotion candidate reality-checked and
rejected (its proposed criteria-up-front pattern was already shipped
on both named surfaces), a weekly season sweep (0 new rows, 23rd
clean pass), a themed-list review batch, and — this morning, right
after #891 closed — a lock-sweep that released spec 55's `55.1`
chunk from Held on its 14-day `max_age` timeout. That release is
cosmetic, not resolution: the underlying blocker (the cloud App's
token still refusing to push under `.github/workflows/`) is
unchanged, so the next tick that picks `55.1` up will hit the
identical rejected push unless an owner session lands it or grants
`workflows: write` first — see Needs you. Tonight's own window
(opened by #891's close at 10:44Z) is already reading `seven_day`
0.96 (`allowed_warning`), the highest same-window reading this
pattern's tracking candidate has ever recorded, with the next reset
not due until 2026-12-21T08:00:00Z. Filed as the seventh dated
update on the already-open `plan/CANDIDATES.md` quota-fallback
candidate (score 5.4) rather than a new row.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-14 08:25 | march | depth-promotion candidate reality-checked, rejected (already shipped) |
| 12-14 08:26–12-16 01:56 | — | `#887` weekly-quota pause (~41.5h gap; resolves 12-16 01:39) |
| 12-15 07:50 | night | quota-gated, skipped cleanly — no 2026-12-15 digest |
| 12-16 01:57 | march | finale gate note (the-voice S30) + 1 field-research candidate filed |
| 12-16 04:48 & 19:59 | night | both quota-gated, skipped cleanly |
| 12-16 13:19 | march | finale-shift landed + closed (bake-off Series 17) |
| 12-17 08:35 | march | finale gate note + finale-shift landed + closed (alone-australia S4) |
| 12-17 16:46 | night | quota-gated, skipped cleanly |
| 12-18 09:09 | march | weekly season sweep — 0 new rows, 23rd clean pass |
| 12-18 15:58 | march | finale-shift landed + closed (selling-sunset S10) |
| 12-18 16:25 | night | quota-gated, skipped cleanly |
| 12-18 20:08 | march | **failure** — `git` 503 against GitHub (`unable to access … returned error: 503`), self-healed next tick |
| 12-19 10:42–10:54 | march | `#891` closes; lock sweep releases Held `55.1` (max_age); finale gate note (the-circle S8) |
| 12-19 15:32 | night | this digest — first clean run since 12-14 |

## Shipped

No spec landed end-to-end this window — spec 55 (CI robustness)
remains the only open spec, still 0/1 chunks, its one chunk now
unheld but unbuilt. Everything else was the autonomous content and
plan lanes working inside five days of mostly-paused quota: three
finale-shift ranking-position notes written and closed through
`/ship-content` (bake-off Series 17, alone-australia season 4,
selling-sunset season 10 — each a `content:` commit immediately
followed by the matching `audit: content-gap addressed` close), one
themed-list review batch (5 oldest-reviewed lists reconfirmed, no
change needed), one weekly season-sweep (68 shows scouted, 0 new
gap-table rows, three premiere dates sharpened), one depth-promotion
candidate rejected after a reality-check found its proposed fix
already live, one new field-research candidate filed (`score 6.0`,
narrow vote-margin display rule), and one lock-sweep that released
`55.1` from Held on its 14-day timeout — the push blocker itself is
still open (see Headline, Needs you).

## Queues now

- **plan:** 1 spec left (55, "CI robustness"), 1 chunk — **55.1**,
  now unheld (lock timed out, fallback: release) but still blocked
  on the same `workflows: write` push rejection.
- **audit:** 9 pending per `pulse.mjs` (11 real by hand-count —
  known `countRows()` anchor-tag undercount, already filed at score
  5.6, Pending).
- **critique:** 87 pending, last pass 20d ago.
- **candidates:** 15 pending (14 >21d), oldest 219d — the quota
  candidate above picked up its seventh dated update tonight; no
  other change (sweep found nothing else held to release or cut).
- **Support (fix-all):** 1 open user issue · first response none (0
  opened in 7d) · close none in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 16d (over
  `escalate_days` 7) — the nightly `e2e-full` CI-flake report behind
  55.1's own blocker, not a separate issue.
- **The one concrete ask, now time-sensitive again: land 55.1
  manually, or grant the cloud App `workflows: write`.** The exact
  diff is inlined in `plan/55-e2e-full-supabase-retry.md`'s Blocked
  section, built and gated in-session. Its Held lock expired on
  max_age this morning (released, not resolved) — the next `/march`
  tick that reaches the picker can retry it, hit the identical
  `refusing to allow a GitHub App to create or update workflow …
  without workflows permission` rejection, and burn a cycle
  rediscovering what's already documented.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 219d).** Unchanged — the depth-promotion valve ran tonight
  (see Shipped) but rejected rather than promoted, so the one open
  spec slot stayed empty and no Pending row moved.
- **Promote: aged** — `sweep` → clean (no auto-promoted Held line
  exists to release or veto). Auto-promoted none, 0 awaiting —
  `due` confirms why: 1 open spec sits under the depth-2 cap, but
  no Pending candidate clears the score-6-and-7d-old-or-twice-
  re-evidenced bar yet.
- No `cut` lines this window (`cuts --since 2026-12-14`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events; this is a
  cloud run, so the check is skipped per the standing note anyway.
- No other blocked rows beyond 55.1, no open `[needs-user-call]`
  rows, no open `loop:do` issues. `triage:needs-user` carries just
  `#875`.

## Today's intent

Quota is open but tight (`seven_day` 0.96, `allowed_warning`, resets
2026-12-21T08:00:00Z) — expect another pause-and-reset cycle before
that date, same shape as the last five. With spec 55's one chunk
unheld, the next `/march` tick's live path is a coin flip between
retrying `55.1` (and likely re-hitting the push rejection — see
Needs you) and falling through to `/iterate`'s queue, topped by
real score-5+ MED/HIGH `plan/AUDIT.md` rows once the anchor-tag
undercount is accounted for. Landing `55.1` from a local/owner
session, or granting the App `workflows: write`, is the single
action that unblocks the most: it closes spec 55, frees the board's
one spec slot for depth-promotion to actually act on the 14
aged-out candidates, and stops the loop from rediscovering the same
rejection on its own.

## Tuning proposals

None net-new tonight — the live pattern (quota pausing the night
shift itself, the Held-lock's `max_age` releasing a chunk whose real
blocker is still open) both landed as dated updates on
already-filed `plan/CANDIDATES.md` rows (score 5.4's seventh update,
this digest) rather than fresh candidates. Nothing else in tonight's
pulse numbers suggests a knob needs retuning.
