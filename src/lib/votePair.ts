// Pure state machine for the per-season vote pair.
//
// The component layer mounts a useReducer over this module.
// Phase 9 shipped the optimistic-only component; phase 35
// stage 3 wires the read-back path:
//   - `hydrate` seeds value + count from GET /api/vote on mount,
//     but only while the viewer hasn't acted yet (a click that
//     races the fetch must win — the fetch is stale by then).
//   - `reconcile` snaps value + count to the server's truth after
//     a POST resolves, so a refresh and the live pill agree and a
//     re-click can never drift the net.
//
// Critique pass-34 MED: `count` is the distinct voter count on
// the target (matches the ShiftCard's vote_count framing), not
// the signed net. Optimistic click logic toggles voter count by
// presence change: entering value=0 → voterCount -= 1, leaving
// value=0 → voterCount += 1, swapping sign (non-zero to non-zero)
// leaves voterCount unchanged.

export type VoteSentiment = 'up' | 'down' | null

export type VoteValue = 1 | -1 | 0

export type VotePhase = 'idle' | 'locked'

export type VotePairState = {
  phase: VotePhase
  value: VoteValue
  count: number
  // The unweighted up-minus-down net (`raw_count` from the RPC/API
  // contract — SUM(value) over every voter on the target). Never
  // rendered as a number (spec 57, Contracts: the pass-34 voter-
  // count display convention stays); read only by `isNearTie` to
  // judge how close the split is.
  rawCount: number
  lockedUntil: number | null
  flash: VoteSentiment
  // True once the viewer has clicked. Gates `hydrate`: a vote
  // that races the mount fetch must not be overwritten by the
  // (now stale) server snapshot the fetch carries.
  userActed: boolean
}

export const LOCK_MS = 800

// Spec 57.2: below this many distinct voters the signal is too
// thin to call either way — same shape as `MOVER_VOTE_FLOOR`
// (`src/lib/community/live.ts`), which hides a trend pill below
// 5 ballots rather than show a noisy one. Kept as its own constant
// (not a shared import) since `votePair.ts` is a generic primitive
// used for both season and comment votes and has no dependency on
// the community/canon module.
export const NEAR_TIE_VOTER_FLOOR = 5

// Spec 57.2: at or past the floor, the up/down split is a near tie
// when the net lean is within 20% of the voter count either way —
// `|rawCount| / count` is exactly `p(up) - p(down)` for a two-way
// split, so 0.2 means tighter than a 60/40 split. Deliberately a
// looser bound than `CommunityRankList`'s 2 percentage points
// (spec 57.1): that threshold compares two different seasons'
// independent approval shares, while this one compares the two
// sides of the same binary vote, and a 60/40 split is already a
// clear lean for a two-outcome question.
export const NEAR_TIE_RATIO = 0.2

export function isNearTie(count: number, rawCount: number): boolean {
  if (count < NEAR_TIE_VOTER_FLOOR) return false
  return Math.abs(rawCount) / count <= NEAR_TIE_RATIO
}

export function initialState(args: {
  initialCount: number
  initialRawCount?: number
  initialValue?: VoteValue
}): VotePairState {
  return {
    phase: 'idle',
    value: args.initialValue ?? 0,
    count: args.initialCount,
    rawCount: args.initialRawCount ?? 0,
    lockedUntil: null,
    flash: null,
    userActed: false,
  }
}

type Action =
  | { type: 'click'; direction: 'up' | 'down'; now: number }
  | { type: 'tick'; now: number }
  | { type: 'hydrate'; value: VoteValue; count: number; rawCount: number }
  | { type: 'reconcile'; value: VoteValue; count: number; rawCount: number }

function isLocked(s: VotePairState, now: number): boolean {
  return s.phase === 'locked' && (s.lockedUntil ?? 0) > now
}

export function reduce(s: VotePairState, action: Action): VotePairState {
  if (action.type === 'tick') {
    if (s.phase === 'locked' && (s.lockedUntil ?? 0) <= action.now) {
      return { ...s, phase: 'idle', lockedUntil: null, flash: null }
    }
    return s
  }

  if (action.type === 'hydrate') {
    // Stale-fetch guard: once the viewer has voted, the mount
    // snapshot is behind the optimistic state — drop it.
    if (s.userActed) return s
    if (
      s.value === action.value &&
      s.count === action.count &&
      s.rawCount === action.rawCount
    )
      return s
    return {
      ...s,
      value: action.value,
      count: action.count,
      rawCount: action.rawCount,
    }
  }

  if (action.type === 'reconcile') {
    // Server truth wins after a write. Leave phase/lock/flash
    // alone so the in-flight flash + lock window still play out;
    // the subsequent `tick` clears them.
    if (
      s.value === action.value &&
      s.count === action.count &&
      s.rawCount === action.rawCount
    )
      return s
    return {
      ...s,
      value: action.value,
      count: action.count,
      rawCount: action.rawCount,
    }
  }

  if (isLocked(s, action.now)) return s

  const delta: VoteValue = action.direction === 'up' ? 1 : -1
  const newValue: VoteValue = s.value === delta ? 0 : delta
  // Voter-count delta: presence change only. Entering value=0
  // (retract) drops a voter; leaving value=0 (first vote) adds
  // one; swapping non-zero → non-zero (up↔down) keeps the same
  // voter on the target.
  const wasVoter = s.value !== 0 ? 1 : 0
  const isVoter = newValue !== 0 ? 1 : 0
  const newCount = Math.max(0, s.count + (isVoter - wasVoter))
  // raw_count is SUM(value) over every voter: this voter's own
  // contribution moves from the old value to the new one, so the
  // sum shifts by exactly that difference regardless of presence.
  const newRawCount = s.rawCount + (newValue - s.value)
  return {
    phase: 'locked',
    value: newValue,
    count: newCount,
    rawCount: newRawCount,
    lockedUntil: action.now + LOCK_MS,
    flash: action.direction,
    userActed: true,
  }
}

// The value a click would resolve to, given the current value.
// Exported so the component POSTs the *resulting* vote (which may
// be 0 — a retract) instead of the raw button direction. Sending
// the raw direction was the root of the "re-up makes the net go
// down" bug: the UI toggled to 0 but the server kept the +1.
export function nextValue(current: VoteValue, direction: 'up' | 'down'): VoteValue {
  const delta: VoteValue = direction === 'up' ? 1 : -1
  return current === delta ? 0 : delta
}

export function isDisabled(s: VotePairState, now: number): boolean {
  return isLocked(s, now)
}
