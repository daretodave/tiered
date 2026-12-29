# DIGEST — 2026-12-29

> Overwritten whole each night by `/digest`. History lives in git,
> not in this file.

## Headline

**Two distinct causes stacked on top of each other and cost
`night`/`/digest` nine straight nights (2026-12-20 through
2026-12-28) — the chronic weekly-quota pattern this candidate queue
has tracked since August, plus a ~38-hour org-access-disabled outage
(2026-12-21T17:51Z–2026-12-23T07:54Z) that's already been triaged,
diagnosed, and closed won't-fix (issue #895, an Anthropic-side org
toggle, not a repo defect).** Seven more weekly-quota pause-and-reset
cycles hit in the ten days since the last digest (#893 through #904),
opening with one unusually long 92.5-hour gap between pauses before
reverting to the familiar near-immediate-reset band (most recovery
windows back down to 5-11 minutes) for the back half of the week.
`march` kept shipping through the narrow windows regardless: 27
commits, two specs closed fully end-to-end (57, narrow vote margins;
58, spoiler-safe finale dates), one finale-shift note, one weekly
season sweep, and a triage pass — the same "compresses, does not
zero" signature every prior update on this pattern has logged. Filed
as the eighth dated update on the already-open `plan/CANDIDATES.md`
quota-fallback candidate (score 5.4) rather than a new row. Separately,
and unrelated to tonight's gap: the candidate queue itself is now
badly silted — 14 of its 15 pending rows are over 21 days old, oldest
230 days, crossing both of `/oversight`'s silting thresholds, same as
the 2026-12-19 digest flagged and still unresolved ten days later.

## While you were out

| when (UTC) | verb | outcome |
|---|---|---|
| 12-19 15:38–19:23 | — | `#893` quota pause (~3h45m) |
| 12-19 19:33 | march | 2 field-research candidates filed |
| 12-20 15:44 | night | quota-gated (hard-ceiling pre-check 0.98≥0.97), skipped cleanly — no digest |
| 12-21 17:51 – 12-23 07:54 | march | **5 failures** — org-access-disabled error (Anthropic-side toggle), self-healed |
| 12-21 & 12-22 | night | both crashed on the identical org-access error; triaged, closed won't-fix (#895) |
| 12-23 15:55 | march | depth-promotion — auto-promoted spec 57 (veto until 12-24) |
| 12-23 15:57 – 12-24 15:41 | — | `#897` quota pause |
| 12-24 15:46 – 12-25 08:12 | — | `#898` quota pause |
| 12-25 08:18 | march | veto sweep released held-57; weekly season sweep (0 new, gap 35) |
| 12-25 08:48–09:58 | march | spec 57 (narrow vote margins) chunked, built, closed, settled — **spec done** |
| 12-25 16:20 | march | 55.1 rebuilt + regated — same workflows-permission wall, re-held |
| 12-25 16:43 | march | finale-shift note written + closed (the-voice S30) |
| 12-25 16:45 – 12-26 15:22 | — | `#899` quota pause |
| 12-26 15:31 | march | depth-promotion — auto-promoted spec 58 (veto until 12-27) |
| 12-26 15:34 – 12-27 10:09 | — | `#902` quota pause |
| 12-27 10:12 | march | triage: #900 loop-queued, folded into Held 55.1 scope |
| 12-27 10:19 – 12-28 08:55 | — | `#903` quota pause |
| 12-28 08:57 | march | veto sweep released held-58; spec 58 chunked |
| 12-28 09:06 – 12-29 10:50 | — | `#904` quota pause |
| 12-29 10:52–11:11 | march | spec 58 (spoiler-safe finale dates) built, closed, settled — **spec done** |
| 12-29 18:11 | night | this digest — first clean landing since 12-19 |

## Shipped

Two specs closed end-to-end despite the squeeze. **Spec 57** (narrow
vote margins): 57.1 added a near-tie label for adjacent
`CommunityRankList` rows; 57.2 added a near-tie qualifier to the
`VotePair` result. **Spec 58** (spoiler-safe finale dates): an optional
`spoiler_safe_date` field on `content/calendar.yml`, `dueFinales`
preferring it over `finale_date`, a `content-check` guard rejecting it
if set earlier than `finale_date`, and `calendar.yml` docs updated —
all in one chunk (58.1). Plus: one finale-shift ranking-position note
written and closed (the-voice season 30), one weekly season sweep (0
new seasons, gap 35, unchanged), one triage pass (#900 processed,
loop-queued, folded into the already-Held 55.1 scope rather than a
new spec), two depth-promotions (57, 58) and their veto-sweep
releases, and three field-research candidates filed (2 on 12-19, 1 on
12-25).

## Queues now

- **plan:** 1 spec left (55, "CI robustness"), 1 chunk — **55.1**,
  still Held on the same push-permission wall, since 2026-12-25.
- **audit:** 10 pending per `pulse.mjs` (12 real by hand-count — the
  already-filed score-5.6 `countRows()` undercount silently drops 2
  more rows this tick: the finale-shift notes for Survivor S51 and
  the-circle S8, each carrying a same-line `<!-- finale-shift:... -->`
  anchor tag).
- **critique:** 87 pending, last pass 30d ago — unchanged count since
  the 12-19 digest; no pass ran inside the squeezed window.
- **candidates:** 15 pending (14 >21d), oldest 230d — the quota
  candidate above picked up its eighth dated update tonight; no other
  change (sweep found nothing else held to release or cut).
- **Support (fix-all):** 1 open user issue · first response none (0
  opened in 7d) · close 67.8h mean (1 closed in 7d).

## Needs you

- **escalate #875** · `triage:needs-user`, open 26d (over
  `escalate_days` 7) — unchanged; the nightly `e2e-full` CI-flake
  report behind 55.1's own blocker, not a separate issue.
- **The one concrete ask, still open: land 55.1 manually, or grant the
  cloud App `workflows: write`.** Scope widened 2026-12-28 to also
  close issue #900 (a leftover-container port race in the same step —
  same wrapper fixes both). The exact diff is inlined in
  `plan/55-e2e-full-supabase-retry.md`'s Blocked section, built and
  gated in-session twice now.
- **oversight needed: candidate queue silting (14 pending >21d, oldest
  230d).** Unchanged from the 12-19 digest (then: 14 >21d, oldest
  219d) — ten more days, same count, no relief. Both depth-promotions
  this window (57, 58) landed on already-scoped, recently-filed
  candidates, not on any of the long-aged Pending rows.
- **Promote: aged** — `sweep` → clean (nothing Held to release or
  veto). Auto-promoted none, 0 awaiting.
- No `cut` lines this window (`cuts --since 2026-12-19`: none).
- No `rotate` lines — `secrets.mjs audit` reads 0 events; cloud run,
  skipped per the standing note anyway.
- Two more finale-shift notes are now owed, not yet picked up:
  Survivor S51 (finale 2026-12-16), the-circle S8 (finale 2026-12-18).
- No open `[needs-user-call]` rows, no open `loop:do` issues.
  `triage:needs-user` carries just `#875`.

## Today's intent

Quota is open and comfortably so right now (`seven_day` 0.53,
`allowed`, 7-day window edge 2027-01-04T08:00:00Z) — the healthiest
same-point-in-cycle reading in several updates, though the last ten
days say not to expect it to hold. With spec 55's one chunk still
Held on the push-permission wall and no other spec on the board, the
next `/march` tick's live path is `/iterate`'s queue — topped by the
two finale-shift notes (score 4.5 each: Survivor S51, the-circle S8)
or the `settle.mjs` chunk-removal bug (score 4.0) once the
`countRows()` anchor-tag undercount is accounted for. Landing 55.1
from a local/owner session, or granting the App `workflows: write`,
remains the single action that unblocks the most.

## Tuning proposals

None net-new tonight — the continued quota/org-access pattern landed
as the eighth dated update on the already-filed `plan/CANDIDATES.md`
score-5.4 row rather than a fresh candidate. Nothing else in tonight's
pulse numbers suggests a knob needs retuning.
