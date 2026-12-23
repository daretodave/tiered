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
The vote-pair result gets the equivalent treatment: when the live
net sits within the same threshold of dead-even, the existing
result text gains a qualifier rather than a new element.

**Decisions deferred to the first chunk (do not invent here):**
- The exact percentage-point threshold for "narrow."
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

## Acceptance

- **A1** A community-rank row whose approval % sits within the
  specced threshold of the row directly above it (both rows
  carrying real vote data) renders a visible, textual near-tie
  indicator that a reader can see without hovering.
- **A2** Rows outside the threshold, and rows without decisive vote
  data, render exactly as they do today (no regression to the
  existing bar/pct/trend layout).
- **A3** The vote-pair result surfaces the same near-tie signal
  when its live net sits within the threshold of even, using the
  existing result text rather than a new UI element.

## Open questions

- Exact threshold (percentage points) — first chunk picks one and
  states the reasoning; this spec deliberately doesn't pre-decide
  it per the field-research signal's own framing ("either choice
  can mislead").

## Chunks

Measure: 3 open · 0 closed · next A4

Not chunked yet.
