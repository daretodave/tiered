import { describe, expect, it } from 'vitest'
import {
  LOCK_MS,
  NEAR_TIE_RATIO,
  NEAR_TIE_VOTER_FLOOR,
  initialState,
  isDisabled,
  isNearTie,
  nextValue,
  reduce,
} from '../votePair'

describe('votePair.initialState', () => {
  it('starts idle with the given count and value 0 by default', () => {
    const s = initialState({ initialCount: 12 })
    expect(s).toMatchObject({ phase: 'idle', value: 0, count: 12, lockedUntil: null, flash: null })
  })

  it('honors an explicit initialValue', () => {
    const s = initialState({ initialCount: 5, initialValue: 1 })
    expect(s.value).toBe(1)
  })

  it('produces the exact full state shape (userActed false on mount)', () => {
    expect(initialState({ initialCount: 3, initialValue: -1 })).toEqual({
      phase: 'idle',
      value: -1,
      count: 3,
      rawCount: 0,
      lockedUntil: null,
      flash: null,
      userActed: false,
    })
  })

  it('honors an explicit initialRawCount', () => {
    const s = initialState({ initialCount: 5, initialRawCount: 3 })
    expect(s.rawCount).toBe(3)
  })
})

// Critique pass-34 MED: `count` is the distinct voter count on
// the target (not the signed net). Click semantics:
//   - entering value=0 (retract) → voter count -= 1
//   - leaving value=0 (first vote) → voter count += 1
//   - swapping non-zero → non-zero (up↔down) → voter count
//     unchanged (the viewer was already a voter)
describe('votePair.reduce — click', () => {
  it('clicking up from neutral adds the viewer to the voter count and locks', () => {
    const s = reduce(initialState({ initialCount: 10 }), { type: 'click', direction: 'up', now: 100 })
    expect(s.value).toBe(1)
    expect(s.count).toBe(11)
    expect(s.phase).toBe('locked')
    expect(s.lockedUntil).toBe(100 + LOCK_MS)
    expect(s.flash).toBe('up')
  })

  it('clicking down from neutral also adds the viewer to the voter count and locks', () => {
    // A downvote is still a vote — voter count tracks presence,
    // not direction.
    const s = reduce(initialState({ initialCount: 10 }), { type: 'click', direction: 'down', now: 100 })
    expect(s.value).toBe(-1)
    expect(s.count).toBe(11)
    expect(s.flash).toBe('down')
  })

  it('clicking the same direction again retracts (value 1 → 0) and drops the voter count', () => {
    const after = reduce(initialState({ initialCount: 10, initialValue: 1 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(after.value).toBe(0)
    expect(after.count).toBe(9)
  })

  it('clicking the opposite direction swaps (value 1 → -1) and leaves the voter count unchanged', () => {
    // The viewer was already a voter; the swap changes their
    // direction, not their presence.
    const after = reduce(initialState({ initialCount: 10, initialValue: 1 }), {
      type: 'click',
      direction: 'down',
      now: 100,
    })
    expect(after.value).toBe(-1)
    expect(after.count).toBe(10)
  })

  it('floors the voter count at zero on a retract from count 0', () => {
    // Unreachable in practice (the viewer can only retract if
    // they were a voter, in which case the count is ≥ 1), but
    // the floor is the safe guarantee — voter count never goes
    // negative.
    const after = reduce(initialState({ initialCount: 0, initialValue: 1 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(after.value).toBe(0)
    expect(after.count).toBe(0)
  })

  it('ignores clicks while locked', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    const ignored = reduce(locked, { type: 'click', direction: 'up', now: 200 })
    expect(ignored).toBe(locked)
  })
})

describe('votePair.reduce — tick', () => {
  it('returns the same state when not locked', () => {
    const s = initialState({ initialCount: 0 })
    expect(reduce(s, { type: 'tick', now: 100 })).toBe(s)
  })

  it('returns the same state when locked and lock window not yet elapsed', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(reduce(locked, { type: 'tick', now: 200 })).toBe(locked)
  })

  it('unlocks and clears flash when the lock window has elapsed', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    const unlocked = reduce(locked, { type: 'tick', now: 100 + LOCK_MS })
    expect(unlocked.phase).toBe('idle')
    expect(unlocked.lockedUntil).toBeNull()
    expect(unlocked.flash).toBeNull()
    expect(unlocked.value).toBe(1)
    expect(unlocked.count).toBe(1)
  })
})

describe('votePair.reduce — hydrate (mount read-back)', () => {
  it('seeds value + count from the server before the viewer acts', () => {
    const s = reduce(initialState({ initialCount: 0 }), {
      type: 'hydrate',
      value: 1,
      count: 7,
      rawCount: 7,
    })
    expect(s.value).toBe(1)
    expect(s.count).toBe(7)
    expect(s.rawCount).toBe(7)
    expect(s.userActed).toBe(false)
  })

  it('is a no-op once the viewer has clicked (stale-fetch guard)', () => {
    const clicked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(clicked.userActed).toBe(true)
    const after = reduce(clicked, { type: 'hydrate', value: -1, count: 99, rawCount: -99 })
    expect(after).toBe(clicked)
  })

  it('returns the same state reference when the snapshot matches', () => {
    const s = initialState({ initialCount: 5, initialValue: 1, initialRawCount: 5 })
    expect(reduce(s, { type: 'hydrate', value: 1, count: 5, rawCount: 5 })).toBe(s)
  })
})

describe('votePair.reduce — reconcile (post-write server truth)', () => {
  it('snaps value + count to the server voter-count aggregate, leaving the lock intact', () => {
    const clicked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    // Optimistic voter count was 1; server says the target has
    // 4 distinct voters.
    const reconciled = reduce(clicked, { type: 'reconcile', value: 1, count: 4, rawCount: 2 })
    expect(reconciled.value).toBe(1)
    expect(reconciled.count).toBe(4)
    expect(reconciled.rawCount).toBe(2)
    expect(reconciled.phase).toBe('locked')
    expect(reconciled.flash).toBe('up')
  })
})

describe('votePair.nextValue', () => {
  it('resolves a fresh up-click to +1 and a fresh down-click to -1', () => {
    expect(nextValue(0, 'up')).toBe(1)
    expect(nextValue(0, 'down')).toBe(-1)
  })

  it('resolves a re-click in the same direction to 0 (retract)', () => {
    expect(nextValue(1, 'up')).toBe(0)
    expect(nextValue(-1, 'down')).toBe(0)
  })

  it('resolves an opposite click to the opposite value (swap)', () => {
    expect(nextValue(1, 'down')).toBe(-1)
    expect(nextValue(-1, 'up')).toBe(1)
  })
})

describe('votePair.isDisabled', () => {
  it('returns false when state is idle', () => {
    expect(isDisabled(initialState({ initialCount: 0 }), 0)).toBe(false)
  })

  it('returns true while locked and now < lockedUntil', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(isDisabled(locked, 200)).toBe(true)
  })

  it('returns false once now >= lockedUntil', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(isDisabled(locked, 100 + LOCK_MS)).toBe(false)
  })
})

// --- Edge coverage added on the §5a consolidation (#78) ---
// Every case above is retained verbatim from the prior sibling
// src/lib/votePair.test.ts. The block below hardens branches the
// sibling left implicit: the down/swap flash+lock+userActed path,
// the negative-direction retract/swap symmetry, hydrate count-only
// updates, reconcile's same-reference short-circuit and its
// idle-state (no in-flight write) path, and the exact lock
// boundary on isDisabled / tick.

describe('votePair.reduce — click (down/swap lock + userActed symmetry)', () => {
  it('a down click from neutral also locks, flashes down, and marks userActed', () => {
    const s = reduce(initialState({ initialCount: 4 }), { type: 'click', direction: 'down', now: 50 })
    expect(s.phase).toBe('locked')
    expect(s.lockedUntil).toBe(50 + LOCK_MS)
    expect(s.flash).toBe('down')
    expect(s.userActed).toBe(true)
  })

  it('a fresh up click marks userActed true', () => {
    const s = reduce(initialState({ initialCount: 0 }), { type: 'click', direction: 'up', now: 0 })
    expect(s.userActed).toBe(true)
  })

  it('re-clicking down from -1 retracts to 0 and drops the voter count by 1', () => {
    const after = reduce(initialState({ initialCount: 10, initialValue: -1 }), {
      type: 'click',
      direction: 'down',
      now: 100,
    })
    expect(after.value).toBe(0)
    expect(after.count).toBe(9)
  })

  it('clicking up from -1 swaps to +1 and leaves the voter count unchanged', () => {
    // Swap stays a voter — voter count tracks presence, not
    // direction.
    const after = reduce(initialState({ initialCount: 10, initialValue: -1 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(after.value).toBe(1)
    expect(after.count).toBe(10)
    expect(after.flash).toBe('up')
  })
})

describe('votePair.reduce — hydrate (count-only / value-only deltas)', () => {
  it('applies a server snapshot that differs only in count', () => {
    const s = initialState({ initialCount: 5, initialValue: 1 })
    const after = reduce(s, { type: 'hydrate', value: 1, count: 9, rawCount: 0 })
    expect(after).not.toBe(s)
    expect(after.value).toBe(1)
    expect(after.count).toBe(9)
  })

  it('applies a downvote server snapshot before the viewer acts', () => {
    // Voter count tracks presence (non-negative); a downvote
    // contributes one voter, same as an upvote.
    const after = reduce(initialState({ initialCount: 0 }), {
      type: 'hydrate',
      value: -1,
      count: 3,
      rawCount: -3,
    })
    expect(after.value).toBe(-1)
    expect(after.count).toBe(3)
    expect(after.userActed).toBe(false)
  })
})

describe('votePair.reduce — reconcile (short-circuit + idle path)', () => {
  it('returns the same state reference when the server snapshot already matches', () => {
    const clicked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    // clicked is value 1 / count 1 / rawCount 1 — server agrees exactly.
    expect(reduce(clicked, { type: 'reconcile', value: 1, count: 1, rawCount: 1 })).toBe(clicked)
  })

  it('snaps an idle (no in-flight write) state to server truth without inventing a lock', () => {
    const idle = initialState({ initialCount: 2 })
    const reconciled = reduce(idle, { type: 'reconcile', value: -1, count: 7, rawCount: -5 })
    expect(reconciled.value).toBe(-1)
    expect(reconciled.count).toBe(7)
    expect(reconciled.rawCount).toBe(-5)
    expect(reconciled.phase).toBe('idle')
    expect(reconciled.lockedUntil).toBeNull()
    expect(reconciled.flash).toBeNull()
  })
})

describe('votePair.reduce — click updates rawCount optimistically', () => {
  it('a fresh up click moves rawCount by +1 (new voter, net +1)', () => {
    const s = reduce(initialState({ initialCount: 0, initialRawCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(s.rawCount).toBe(1)
  })

  it('a fresh down click moves rawCount by -1', () => {
    const s = reduce(initialState({ initialCount: 0, initialRawCount: 0 }), {
      type: 'click',
      direction: 'down',
      now: 100,
    })
    expect(s.rawCount).toBe(-1)
  })

  it('a retract (re-click same direction) moves rawCount back by the vote value', () => {
    const after = reduce(
      initialState({ initialCount: 10, initialValue: 1, initialRawCount: 4 }),
      { type: 'click', direction: 'up', now: 100 },
    )
    expect(after.value).toBe(0)
    expect(after.rawCount).toBe(3)
  })

  it('a swap (up to down) moves rawCount by -2 (loses the up, gains the down)', () => {
    const after = reduce(
      initialState({ initialCount: 10, initialValue: 1, initialRawCount: 4 }),
      { type: 'click', direction: 'down', now: 100 },
    )
    expect(after.value).toBe(-1)
    expect(after.rawCount).toBe(2)
  })
})

describe('votePair.isNearTie', () => {
  it('is false below NEAR_TIE_VOTER_FLOOR regardless of how even the split is', () => {
    expect(isNearTie(NEAR_TIE_VOTER_FLOOR - 1, 0)).toBe(false)
  })

  it('is true at the floor with a dead-even split', () => {
    expect(isNearTie(NEAR_TIE_VOTER_FLOOR, 0)).toBe(true)
  })

  it('is true right at the NEAR_TIE_RATIO boundary', () => {
    const count = 10
    const rawCount = count * NEAR_TIE_RATIO
    expect(isNearTie(count, rawCount)).toBe(true)
  })

  it('is false just past the NEAR_TIE_RATIO boundary', () => {
    const count = 10
    const rawCount = count * NEAR_TIE_RATIO + 1
    expect(isNearTie(count, rawCount)).toBe(false)
  })

  it('treats a lopsided split (large count, large net) as decisive, not a near tie', () => {
    expect(isNearTie(300, 280)).toBe(false)
  })

  it('is symmetric in the sign of rawCount', () => {
    expect(isNearTie(20, 2)).toBe(isNearTie(20, -2))
  })
})

describe('votePair lock-boundary exactness', () => {
  it('isDisabled is true one ms before the lock elapses and false at the boundary', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(isDisabled(locked, 100 + LOCK_MS - 1)).toBe(true)
    expect(isDisabled(locked, 100 + LOCK_MS)).toBe(false)
  })

  it('a tick exactly at lockedUntil unlocks; one ms earlier does not', () => {
    const locked = reduce(initialState({ initialCount: 0 }), {
      type: 'click',
      direction: 'up',
      now: 100,
    })
    expect(reduce(locked, { type: 'tick', now: 100 + LOCK_MS - 1 })).toBe(locked)
    const unlocked = reduce(locked, { type: 'tick', now: 100 + LOCK_MS })
    expect(unlocked.phase).toBe('idle')
  })
})
