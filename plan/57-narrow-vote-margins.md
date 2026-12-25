# 57 — A display rule for narrow vote margins

> Two adjacent rows in a community ranking (or a vote-pair result)
> that sit within a hair of each other on approval % read today as
> a confidently decided order — same list style as a 40-point
> blowout. Give a narrow margin its own honest typographic
> treatment instead of silence.

## Why

`plan/CANDIDATES.md` filed this as a field-research candidate
(2026-12-16, re-evidenced 2026-12-19, score 6.0 — picked by the
`promote_queue_depth` depth-promotion gate in `/march` Step 0,
since fewer than 2 specs were open): community ranking tools are
unsettled on how to present a razor-thin vote split, and surfacing
it as a plain rank can mislead a reader into thinking the order is
decisive when the underlying vote is closer to a coin flip.

`src/components/canon/CommunityRankList.tsx` renders every row the
same way regardless of how close `entry.approval` is to its
neighbor's — a bar fill, a rounded percent, an optional
`RankShiftPill` for week-over-week trend. There is no comparison
between adjacent rows today, so a 51%/49% pair of seasons reads
exactly like a 90%/10% pair: same bar styling, same confident
rank number. The same gap exists in the vote-pair result
(`src/components/composition/VotePair.tsx` / `src/lib/votePair.ts`)
once a pair's live net is shown back to a voter.

This is squarely a `kind: product` concern (a reader-facing
ranking surface), not a guard, so it earns a spec rather than
riding along inside `/iterate`.

## Design

Compute the margin between a row and the row immediately above it
(`Math.abs(entry.approval - previous.approval)`) wherever two rows
with real vote data (`hasVoteData`, already defined in
`CommunityRankList.tsx`) sit adjacent in rank order. Below a
threshold (proposed: 2 percentage points — specced precisely in
the first chunk, not invented here), mark the **lower**-ranked row
of the pair as a near-tie: no new iconography (`design/CLAUDE.md`
hard rule 1 — no per-row sigils or badges), just a small-caps or
mono label in the existing meta-text color, e.g. "near tie" set in
JetBrains Mono beside the rank digits, matching how `RankShiftPill`
already sits beside a row without adding a new visual language.

The vote-pair result gets the equivalent treatment, but on its own
terms, not literally "the same threshold" as the rank list — the
two signals are different units. `CommunityRankList`'s margin is a
percentage-point gap between two rows' `approval`. `VotePair` has
no adjacent row to compare against; its signal is `raw_count`
(`SUM(value)`, the unweighted up-minus-down net), which the
`cast_vote`/`read_vote` RPCs already compute and `/api/vote`
already returns on both `GET` and `POST` (`rawCount` in the JSON
body) — it has simply gone unread by `votePair.ts`/`VotePair.tsx`
since the critique pass-34 pivot moved the *displayed* integer from
the signed net to the distinct voter count
(`supabase/migrations/20260608000001_vote_voter_count.sql`),
precisely because showing the net confused readers against
`ShiftCard`'s voter-count framing elsewhere on the same page. That
fix retired the net as a *displayed number*; it says nothing about
a qualitative "this is close" signal, so a textual "near tie"
qualifier beside the existing voter-count display doesn't walk it
back. But near-tie-ness for the vote pair must be judged relative
to the voter count, not as a bare percentage-point gap: a
`raw_count` of 1 is a near-tie at 3 total voters and decisive at
300. Follow the existing `MOVER_VOTE_FLOOR` precedent in
`src/lib/community/live.ts` (a floor below which a signal is too
thin to show) for the shape of this decision — the exact formula is
a chunk-time call, not invented here.

**Decisions deferred to the first chunk (do not invent here):**
- The exact percentage-point threshold for "narrow" on
  `CommunityRankList` rows.
- The exact `VotePair` near-tie rule relating `raw_count` to
  `count` (voter total) — e.g. a ratio floor, itself gated by a
  minimum voter count below which the signal is too thin to show
  (mirroring `MOVER_VOTE_FLOOR`). Expect a different formula from
  the rank-list percentage-point threshold; they are not the same
  unit.
- Whether the label applies to canon-order rows (`source !==
  'votes'`, no real vote data) — likely no, since there is nothing
  narrow to report without live votes.
- Exact copy and whether it needs an `aria-label` beyond the
  visible text (the existing `7d` column header pattern in
  `CommunityRankList.tsx` is the precedent to follow).

## Contracts

- No new SVG, icon, or per-show graphic (`design/CLAUDE.md` hard
  rules 1-3 are absolute; a close-margin marker is text/typography
  only, same as `.bullet` is the only permitted non-text marker and
  this isn't that case).
- `CommunityRankList`'s existing honest-zero and em-dash
  conventions (`hasVoteData`, the trend em-dash) are unchanged for
  rows without decisive vote data.
- `VotePair`'s pass-34 voter-count display convention is unchanged:
  `raw_count` is read for the near-tie judgment only, never rendered
  as a number (no reintroducing "net votes" wording or a signed
  integer on screen — `src/components/composition/__tests__/VotePair.test.tsx`
  already asserts the label never carries that framing, and this
  chunk must not break that assertion).

## Acceptance

- **A1** A community-rank row whose approval % sits within the
  specced threshold of the row directly above it (both rows
  carrying real vote data) renders a visible, textual near-tie
  indicator that a reader can see without hovering.
- **A2** Rows outside the threshold, and rows without decisive vote
  data, render exactly as they do today (no regression to the
  existing bar/pct/trend layout).
- **A3** The vote-pair result surfaces an equivalent near-tie
  signal, in its own terms (A1's threshold is a percentage-point
  gap; A3's is a `raw_count`-vs-voter-count rule — see Design),
  when the up/down split sits close to even, using the existing
  result text rather than a new UI element and without displaying
  the net as a number.

## Open questions

- Exact threshold (percentage points, `CommunityRankList`) — chunk
  57.1 picks one and states the reasoning; this spec deliberately
  doesn't pre-decide it per the field-research signal's own framing
  ("either choice can mislead").
- Exact near-tie rule (`raw_count` vs. voter count, `VotePair`) —
  chunk 57.2 picks one and states the reasoning. A different
  formula from the rank-list threshold is expected (see Design).

## Chunks

Measure: 3 open · 0 closed · next A4

- [ ] **57.1** Near-tie label for adjacent `CommunityRankList` rows
  · M · closes A1, A2 · needs —
- [ ] **57.2** Near-tie qualifier for the `VotePair` result · S ·
  closes A3 · needs —
