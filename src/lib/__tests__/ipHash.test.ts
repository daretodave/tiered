import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { extractClientIp, hashIp, monthlySalt } from '../ipHash'

describe('extractClientIp', () => {
  it('returns the first entry when x-forwarded-for has multiple, comma-separated', () => {
    const headers = new Headers({ 'x-forwarded-for': '203.0.113.5, 70.41.3.18, 150.172.238.178' })
    expect(extractClientIp(headers)).toBe('203.0.113.5')
  })

  it('trims whitespace around the first entry', () => {
    const headers = new Headers({ 'x-forwarded-for': '  203.0.113.5  , 70.41.3.18' })
    expect(extractClientIp(headers)).toBe('203.0.113.5')
  })

  it('returns the single entry when there is only one', () => {
    const headers = new Headers({ 'x-forwarded-for': '203.0.113.5' })
    expect(extractClientIp(headers)).toBe('203.0.113.5')
  })

  it('returns null when the header is absent', () => {
    const headers = new Headers()
    expect(extractClientIp(headers)).toBeNull()
  })
})

describe('monthlySalt', () => {
  it('is the same within the same UTC month', () => {
    const early = new Date('2026-11-01T00:00:00.000Z')
    const late = new Date('2026-11-30T23:59:59.999Z')
    expect(monthlySalt('s3cr3t', early)).toBe(monthlySalt('s3cr3t', late))
  })

  it('rotates across a UTC month boundary', () => {
    const lastMomentOfNovember = new Date('2026-11-30T23:59:59.999Z')
    const firstMomentOfDecember = new Date('2026-12-01T00:00:00.000Z')
    expect(monthlySalt('s3cr3t', lastMomentOfNovember)).not.toBe(
      monthlySalt('s3cr3t', firstMomentOfDecember),
    )
  })

  it('formats as secret:year-month, zero-padded, month 1-indexed', () => {
    expect(monthlySalt('s3cr3t', new Date('2026-01-15T12:00:00.000Z'))).toBe('s3cr3t:2026-01')
    expect(monthlySalt('s3cr3t', new Date('2026-12-15T12:00:00.000Z'))).toBe('s3cr3t:2026-12')
  })

  it('defaults `now` to the current date when omitted', () => {
    const before = new Date()
    const salt = monthlySalt('s3cr3t')
    const after = new Date()
    expect(salt).toBe(monthlySalt('s3cr3t', before))
    expect(monthlySalt('s3cr3t', before)).toBe(monthlySalt('s3cr3t', after))
  })
})

describe('hashIp', () => {
  it('matches a sha256 hex digest of ip + monthlySalt', () => {
    const now = new Date('2026-11-30T12:00:00.000Z')
    const expected = createHash('sha256')
      .update(`203.0.113.5${monthlySalt('s3cr3t', now)}`)
      .digest('hex')
    expect(hashIp('203.0.113.5', 's3cr3t', now)).toBe(expected)
  })

  it('is deterministic for the same inputs', () => {
    const now = new Date('2026-11-30T12:00:00.000Z')
    expect(hashIp('203.0.113.5', 's3cr3t', now)).toBe(hashIp('203.0.113.5', 's3cr3t', now))
  })

  it('differs across a UTC month boundary for the same ip and secret', () => {
    const lastMomentOfNovember = new Date('2026-11-30T23:59:59.999Z')
    const firstMomentOfDecember = new Date('2026-12-01T00:00:00.000Z')
    expect(hashIp('203.0.113.5', 's3cr3t', lastMomentOfNovember)).not.toBe(
      hashIp('203.0.113.5', 's3cr3t', firstMomentOfDecember),
    )
  })

  it('differs for different ips given the same secret and time', () => {
    const now = new Date('2026-11-30T12:00:00.000Z')
    expect(hashIp('203.0.113.5', 's3cr3t', now)).not.toBe(hashIp('70.41.3.18', 's3cr3t', now))
  })

  it('produces a 64-character lowercase hex digest', () => {
    const digest = hashIp('203.0.113.5', 's3cr3t', new Date('2026-11-30T12:00:00.000Z'))
    expect(digest).toMatch(/^[0-9a-f]{64}$/)
  })

  it('does not throw with an empty secret', () => {
    const now = new Date('2026-11-30T12:00:00.000Z')
    expect(() => hashIp('203.0.113.5', '', now)).not.toThrow()
  })
})
