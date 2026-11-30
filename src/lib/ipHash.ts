import { createHash } from 'node:crypto'

/**
 * Extracts the client IP from the `x-forwarded-for` header: the first
 * comma-separated entry, trimmed. Returns `null` when the header is absent
 * (local dev, a client that strips the header) rather than throwing.
 */
export function extractClientIp(headers: Headers): string | null {
  const forwardedFor = headers.get('x-forwarded-for')
  if (forwardedFor === null) return null
  const [first] = forwardedFor.split(',')
  return (first ?? '').trim()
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
