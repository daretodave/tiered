# 59 — Hide the running vote tally until the viewer casts their own vote

> `VotePair` (`src/components/composition/VotePair.tsx`) fetches
> and renders the live voter count the instant it mounts — before
> the viewer has voted at all. A reader deciding whether to vote
> up or down sees the existing tally first, which anchors their
> own judgment toward whatever the crowd already settled on.

## Why

`VotePair`'s mount effect (lines 136-170) GETs `/api/vote` and
immediately `dispatch`es `hydrate`, which sets `state.count` from
the server response regardless of whether the viewer has ever
voted on this target (`src/lib/votePair.ts` `reduce()`, the
`hydrate` branch, lines 104-117 — it only checks `s.userActed`,
never `s.value`). The component then renders that count
(`formatVoterCount(state.count)`, line 359) and, once the voter
floor is met, a derived `near tie` label (line 263,
`isNearTie()`) — both load-bearing signals about where the crowd
already stands, shown before the viewer presses either button.

This is the pattern the field-research signal filed 2026-12-19
and re-evidenced 2026-12-25 in `plan/CANDIDATES.md` warns about:
"showing live running totals while voting is still open anchors
later voters toward whichever option already leads." tiered.tv's
vote is not a poll with a closing window — `CommunityRankList`
(`src/components/canon/CommunityRankList.tsx`) is explicit that
the rank is perpetual and "Updated Thursdays," never finalized —
so the candidate's literal framing ("before results are
finalized") doesn't map onto this product. But the mechanism the
finding warns about maps exactly onto the per-viewer moment that
*does* exist here: the instant between a reader landing on a vote
pair and casting their own vote is this product's equivalent of
"before you've voted," and `VotePair` currently shows the
tally through that entire window.

`VoteRowHead` (`src/components/composition/VoteRowHead.tsx`) is
the sibling eyebrow above the buttons and carries no numeric
signal at all (`anon` / `signed-in-no-vote` / `signed-in-with-vote`
copy only) — so this spec's scope doesn't need to touch it.
`CommunityRankList`'s per-season approval % is a separate,
deliberately-aggregate surface (the whole point of visiting the
list is to see the ranking) and is out of scope — this spec only
touches the count rendered inside the live `VotePair` control
itself, matching the candidate's own stated scope ("Vote-pair...
UI").

## Design

**Decisions made upfront (do not ask):**

- The blind state is keyed on `state.value === 0` (the viewer has
  never cast a vote on *this* target — the same signal
  `VoteRowHead` already uses to distinguish "no vote yet"), not on
  a wall-clock window. Once `state.value` is `1` or `-1` (the
  viewer has voted, whether just now or on a prior visit — the
  server remembers), the true count renders and stays visible for
  that viewer from then on. There is no second reveal step and no
  stored "have I seen it" flag — `value` already persists
  server-side.
- Only the numeric voter count and the `near tie` label are
  withheld while blind. `displayLabel` (the "votes so far" /
  "be the first to vote" caption), the up/down buttons, and
  `VoteRowHead`'s copy are unchanged — hiding the caption text too
  would read as a broken counter, the exact regression
  critique pass-129/132/133 already fixed for the zero-count case.
- A season with a real zero count (`state.count === 0`,
  `zeroLabel` path) is unaffected — "be the first to vote" already
  implies no tally exists, so there's nothing to anchor on and
  nothing to hide.
- Applies uniformly to both `targetType` values (`season` and
  `comment`) — `VotePair` is the one shared primitive and the
  field signal names "any vote-pair... feature," not season votes
  specifically.
- The blind placeholder replaces the numeric cell with static
  text, not a blank — an empty cell where a number is expected
  reads as a loading/broken state, which is worse than the
  "0 votes so far" regression this spec must not reintroduce.
- `hydrated` keeps its existing meaning (gates the opacity fade);
  the new blind state is an additional render branch alongside it,
  not a replacement.

## Contracts

- `src/lib/votePair.ts` exports a new pure predicate,
  `isBlind(state: VotePairState): boolean`, returning
  `state.value === 0 && state.count > 0` (has a real tally to
  hide, and the viewer hasn't voted). No existing exported
  function's signature or behavior changes.
- `VotePair.tsx`: when `isBlind(state)` is true, the count cell
  renders a fixed placeholder string (`"cast your vote to see the
  tally"`) instead of `formatVoterCount(state.count)` and
  `displayLabel`, and `vote-neartie` never renders regardless of
  `nearTie`. `data-testid="vote-count"` stays on the placeholder
  element (same node, different text) so existing structural
  queries don't need a new testid; a new `data-blind="true"`
  attribute on `vote-pair` flags the state for tests and any
  future styling.
- The moment the viewer's own click resolves (`onClick`'s
  optimistic `dispatch({ type: 'click', ... })`, which sets
  `userActed: true` and a non-zero `value` synchronously), the
  next render has `isBlind(state) === false` — the reveal is
  immediate, not deferred to the POST response.
- No server/API contract change — `/api/vote` already returns
  `value`, `count`, and `rawCount` together; this spec only
  changes what the client renders from the response it already
  has.

## Acceptance

- **A1** `isBlind()` returns `true` for a hydrated state with
  `value: 0` and `count > 0`, and `false` for `value: 0, count: 0`
  (the honest-zero case), `value: 1, count: 5`, and
  `value: -1, count: 5` — proven by unit tests in
  `src/lib/__tests__/votePair.test.ts`.
- **A2** A `VotePair` mounted with `initialCount` seeded `> 0`
  and no prior vote (`value: 0` after hydrate) renders the blind
  placeholder in the `vote-count`/`data-testid="vote-count"`
  element, not the numeric count — proven in
  `src/components/composition/__tests__/VotePair.test.tsx`.
- **A3** After the same component's up or down button is clicked,
  the numeric count (the post-click optimistic value) renders
  immediately in place of the placeholder, in the same render
  pass as the click — no intermediate frame shows neither.
- **A4** A `VotePair` whose `/api/vote` read-back resolves
  `value: 1` or `value: -1` (a returning voter) never shows the
  placeholder, even before the viewer clicks anything this visit.
- **A5** A `VotePair` with `count === 0` throughout (the true
  zero-vote case) renders `zeroLabel` exactly as it does today —
  unaffected by this spec.
- **A6** The `near tie` label never renders while blind, even
  when `isNearTie(state.count, state.rawCount)` is true — proven
  by a test seeding a near-tie `rawCount`/`count` pair with
  `value: 0`.
- **A7** A mobile-reflow check (375px) on a season page showing
  the blind placeholder has no horizontal scroll and no visible
  console error — the placeholder string is the longest text the
  count cell ever renders, so this is the layout's worst case.

## Open questions

None — the scope is additive and self-contained inside
`VotePair`/`votePair.ts`.

## Chunks

Measure: 7 open · 0 closed · next A8

Not chunked yet.
