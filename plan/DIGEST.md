# DIGEST — 2027-01-01

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**A fully quiet night: every scheduled tick since the last digest
quota-gated, zero shipping activity, nothing new to file.** The
seven-day utilization reading has sat frozen at 0.92
(`allowed_warning`, resets 2027-01-04) since the 2026-12-31 digest —
three straight `march` ticks (12-31 22:37, 01-01 03:18, 01-01 11:53)
all read the identical cached value and skipped cleanly as no-ops.
The one real mechanical event of the window: spec 59's veto window
(#906) closed 2026-12-31 with the issue still open, so
`promote.mjs sweep` now reads `release 59` — the release is due but
nothing has applied it, because no tick has run since the window
closed. The night's breadth leg (`e2e-full`, run 53082581254,
2027-01-01T03:31Z) came back green, a relief after 12-31's
`claim_anon_session` race flake — most likely the race simply didn't
reproduce this run, not a fix landing (spec 60.1 is still unbuilt).
No new AUDIT/CRITIQUE/CANDIDATES rows tonight; every queue is exactly
where the last digest left it.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-31 17:59 | night | last digest landed (8dbb43a7) |
| 12-31 22:37–22:40 | march | quota-gated (0.92 ≥ 0.80), skipped cleanly — no-op |
| 01-01 03:18–03:20 | march | quota-gated (0.92 ≥ 0.80), skipped cleanly — no-op |
| 01-01 03:31–04:06 | — | nightly `e2e-full` crawl green (run 53082581254) — no repeat of 12-31's `claim_anon_session` flake |
| 01-01 11:53–11:55 | march | quota-gated (0.92 ≥ 0.80), skipped cleanly — no-op |
| 01-01 18:22 | night | this digest |

## Shipped

Nothing. No commits landed between the last digest and this one —
every dispatcher tick in the window was quota-gated before reaching
any work selection.

## Queues now

- **plan:** 3 specs, 2 chunks left, 1 held. Asap lane unchanged:
  55.1 (#900, Held) then 60.1 (#908, `claim_anon_session` race, no
  blocker of its own). Held: 55.1 (push-permission wall, since
  2026-12-25) and 59 (auto-promoted, veto window closed 2026-12-31
  with #906 still open — release due, not yet applied; see Needs
  you).
- **audit:** 10 pending per `pulse.mjs`, unchanged. Top live scores
  still tied at 4.5: the season-fill-drain standing row and the two
  post-finale shift notes (Survivor S51, finale 2026-12-16; the-circle
  S8, finale 2026-12-18) — both notes still unpicked since filing.
- **critique:** 87 pending, last pass 33d ago — unchanged, no pass
  ran in the quota-gated window.
- **candidates:** 14 pending (14 >21d), oldest 233d — unchanged in
  count and composition since the last digest; no sweep action
  available (`cuts --since 2026-12-31`: none).
- **Support (fix-all):** 2 open user issues · first response 4.7h
  mean (1 of 1 opened in 7d) · close none in 7d.

## Needs you

- **escalate #875** · `triage:needs-user`, open 29d (over
  `escalate_days` 7) — unchanged; the nightly `e2e-full` CI-flake
  report, not a separate live issue.
- **The one concrete ask, still open: land 55.1 manually, or grant
  the cloud App `workflows: write`.** Unchanged since 2026-12-25 —
  same push-permission wall, same inlined diff in
  `plan/55-e2e-full-supabase-retry.md`'s Blocked section.
- **oversight needed: candidate queue silting (14 pending >21d,
  oldest 233d).** Thirteen days since the 2026-12-19 digest first
  flagged this threshold breach — no relief across four digests
  running now.
- **Promote: aged** — `sweep` → spec 59's veto window (#906) closed
  2026-12-31 and is now overdue for release; no tick has run since
  to apply it (every scheduled tick in the window was quota-gated
  before reaching Step 0). Auto-promoted none, 1 awaiting (overdue).
- No `cut` lines this window (`cuts --since 2026-12-31`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events; cloud run,
  skipped per the standing note anyway.
- Two finale-shift notes are owed, not yet picked up: Survivor S51
  (finale 2026-12-16), the-circle S8 (finale 2026-12-18) — unchanged
  since the 12-31 digest.
- No open `[needs-user-call]` rows, no open `loop:do` issues.
  `triage:needs-user` carries just `#875`.

## Today's intent

Quota is still reading 0.92 (`allowed_warning`) with no fresh check
since 12-31 17:59 — the next scheduled ticks will keep soft-skipping
until the window resets 2027-01-04. When a tick does land, Step 0's
first job is the overdue sweep release on spec 59 (#906, veto window
already closed) — that frees the asap lane ahead of 60.1
(`claim_anon_session` duplicate-row fix), which is otherwise ready to
build the moment 55.1's Held status or a released 59 clears the path.
Failing a lane opening, `/iterate`'s queue is topped by the two
finale-shift notes (score 4.5 each: Survivor S51, the-circle S8) tied
with the standing season-fill-drain row. Landing 55.1 from a
local/owner session, or granting the App `workflows: write`, remains
the single action that unblocks the most.

## Tuning proposals

None net-new tonight. The quota reading's three-day plateau at 0.92
is itself unremarkable — skipped ticks don't consume budget, and
nothing in tonight's pulse suggests the cached value is wrong, only
that no tick has run long enough to refresh it. The one candidate
worth flagging for a future pass, not filed tonight because it isn't
yet a clean one-tick fix: `promote.mjs sweep`'s "due" release sits
unapplied for as long as every tick stays quota-gated, with no
separate mechanism to apply a Held release outside a full march
Step 0 run — worth a look if this pattern (a clear release sitting
overdue across multiple digests) recurs during the next extended
quota squeeze.
