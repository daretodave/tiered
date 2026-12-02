import { createHash } from 'node:crypto'

/**
 * `next start` with no reverse proxy in front of it (local dev, the e2e
 * harness) synthesizes `x-forwarded-for` from the raw socket address when
 * nothing upstream set it — every request then reports the same loopback
 * address, which would collapse every distinct guest into one IP-brigade
 * bucket. A loopback address is never a real, distinct client in any
 * deployment that has an actual proxy (Vercel's edge) in front of it, so
 * it's treated the same as a missing header: degrade to "no IP-level
 * check," never a false shared bucket.
 */
function isLoopback(ip: string): boolean {
  return ip === '::1' || /^127\./.test(ip) || /^::ffff:127\./i.test(ip)
}

/**
 * Extracts the client IP from the `x-forwarded-for` header: the first
 * comma-separated entry, trimmed. Returns `null` when the header is absent
 * (a client that strips the header) or resolves to a loopback address
 * (local dev, the e2e harness — no real proxy terminated the request)
 * rather than throwing.
 */
export function extractClientIp(headers: Headers): string | null {
  const forwardedFor = headers.get('x-forwarded-for')
  if (forwardedFor === null) return null
  const [first] = forwardedFor.split(',')
  const ip = (first ?? '').trim()
  if (ip === '' || isLoopback(ip)) return null
  return ip
}

/**
 * Derives a salt that rotates on the first of every UTC month, so a hash
 * computed in one calendar month can't be correlated against the same IP's
 * hash the following month — without a persisted, DB-managed salt table.
 */
export function monthlySalt(secret: string, now: Date = new Date()): string {
  const year = now.getUTCFullYear()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  return `${secret}:${year}-${month}`
}

/**
 * SHA-256 hex digest of the IP concatenated with the month-rotating salt.
 */
export function hashIp(ip: string, secret: string, now: Date = new Date()): string {
  return createHash('sha256')
    .update(ip + monthlySalt(secret, now))
    .digest('hex')
}
