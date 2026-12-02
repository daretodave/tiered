import { expect, test } from '@playwright/test'
import { cookieCacheStatus, loadAuthedStorageState } from '../src/auth'

// Phase 11 — votes are durable in Supabase. The webServer chain
// runs `supabase db reset --no-seed` before this spec runs, so
// all four phase-11 migrations apply and the votes table starts
// empty.
//
// We exercise the API via page.evaluate(fetch) so the cookies
// follow the browser context's cookie jar naturally.

const SEASON_TARGET = 'survivor:1'

async function castVote(
  page: import('@playwright/test').Page,
  args: { targetType: 'season' | 'comment'; targetId: string; value: -1 | 0 | 1 },
): Promise<{ status: number; body: unknown }> {
  return await page.evaluate(async (a) => {
    const res = await fetch('/api/vote', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(a),
      credentials: 'include',
    })
    const text = await res.text()
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      parsed = text
    }
    return { status: res.status, body: parsed }
  }, args)
}

async function readVote(
  page: import('@playwright/test').Page,
  args: { targetType: 'season' | 'comment'; targetId: string },
): Promise<{ status: number; body: { ok: boolean; value: number; count: number } }> {
  return await page.evaluate(async (a) => {
    const params = new URLSearchParams(a as Record<string, string>)
    const res = await fetch(`/api/vote?${params.toString()}`, {
      credentials: 'include',
    })
    const text = await res.text()
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      parsed = text
    }
    return {
      status: res.status,
      body: parsed as { ok: boolean; value: number; count: number },
    }
  }, args)
}

test('GET /api/vote reads back the persisted vote + true net (closes refresh-shows-0)', async ({
  page,
  context,
}) => {
  await context.clearCookies()
  await page.goto('/', { waitUntil: 'domcontentloaded' })

  const TARGET = `${SEASON_TARGET}:readback`

  // Before voting: value 0, but the aggregate is still readable.
  const before = await readVote(page, { targetType: 'season', targetId: TARGET })
  expect(before.status).toBe(200)
  expect(before.body.ok).toBe(true)
  expect(before.body.value).toBe(0)

  // Cast +1, then read it back — this is the page-refresh path.
  const cast = await castVote(page, { targetType: 'season', targetId: TARGET, value: 1 })
  expect(cast.status, `cast: ${JSON.stringify(cast.body)}`).toBe(200)

  const after = await readVote(page, { targetType: 'season', targetId: TARGET })
  expect(after.status).toBe(200)
  expect(after.body.value).toBe(1)
  expect(after.body.count).toBeGreaterThan(0)

  // Retract (value 0) — read-back reflects the cleared state, not
  // a phantom net (the "re-click drops the net" symptom).
  const retract = await castVote(page, {
    targetType: 'season',
    targetId: TARGET,
    value: 0,
  })
  expect(retract.status).toBe(200)
  const cleared = await readVote(page, { targetType: 'season', targetId: TARGET })
  expect(cleared.body.value).toBe(0)
  expect(cleared.body.count).toBe(0)
})

test('GET /api/vote rejects a missing target with 400', async ({ page, context }) => {
  await context.clearCookies()
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const result = await page.evaluate(async () => {
    const res = await fetch('/api/vote?targetType=season', { credentials: 'include' })
    return { status: res.status }
  })
  expect(result.status).toBe(400)
})

test('anon vote round-trip persists in Supabase', async ({ page, context }) => {
  await context.clearCookies()

  // First page load — middleware mints the anon cookie.
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const cookies = await context.cookies()
  expect(cookies.find((c) => c.name === 'tiered_anon_id')?.value).toBeDefined()

  // Cast +1.
  const cast = await castVote(page, {
    targetType: 'season',
    targetId: SEASON_TARGET,
    value: 1,
  })
  expect(cast.status, `cast: ${JSON.stringify(cast.body)}`).toBe(200)
  const body = cast.body as {
    ok: boolean
    value: number
    weight: number
    count: number
    persisted: boolean
  }
  expect(body.ok).toBe(true)
  expect(body.value).toBe(1)
  expect(body.weight).toBe(0.1)
  expect(body.persisted).toBe(true)
  expect(body.count).toBeGreaterThan(0)

  // Retract — value 0.
  const retract = await castVote(page, {
    targetType: 'season',
    targetId: SEASON_TARGET,
    value: 0,
  })
  expect(retract.status).toBe(200)
  expect((retract.body as { value: number }).value).toBe(0)
})

test('vote in opposite direction swaps the stored value', async ({ page, context }) => {
  await context.clearCookies()
  await page.goto('/', { waitUntil: 'domcontentloaded' })

  let r = await castVote(page, {
    targetType: 'season',
    targetId: `${SEASON_TARGET}:swap`,
    value: 1,
  })
  expect(r.status).toBe(200)

  r = await castVote(page, {
    targetType: 'season',
    targetId: `${SEASON_TARGET}:swap`,
    value: -1,
  })
  expect(r.status).toBe(200)
  expect((r.body as { value: number }).value).toBe(-1)
})

test('/api/vote rejects malformed bodies with 400', async ({ page, context }) => {
  await context.clearCookies()
  await page.goto('/', { waitUntil: 'domcontentloaded' })

  const result = await page.evaluate(async () => {
    const res = await fetch('/api/vote', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ value: 1 }),
      credentials: 'include',
    })
    return { status: res.status }
  })
  expect(result.status).toBe(400)
})

// 54.3 — IP-level brigade backstop (spec 54-vote-ip-rate-limit.md,
// A2/A3/A4). Clearing cookies + a cheap GET round-trip mints a fresh
// anon session via the middleware (POST can't mint-and-use in the
// same request — the handler reads the *incoming* cookie header, and
// the mint only lands on the *response*). A custom `x-forwarded-for`
// isn't a forbidden fetch header name, so the client can drive it
// directly per spec's Design note.

async function mintAnonSession(page: import('@playwright/test').Page): Promise<void> {
  await page.evaluate(async () => {
    await fetch('/api/vote?targetType=season&targetId=ip-brigade-warmup', {
      credentials: 'include',
    })
  })
}

async function castVoteBatch(
  page: import('@playwright/test').Page,
  items: Array<{ targetType: 'season' | 'comment'; targetId: string; value: -1 | 0 | 1 }>,
  ip: string,
): Promise<Array<{ status: number; body: unknown }>> {
  return await page.evaluate(
    async ({ items, ip }) => {
      const out: Array<{ status: number; body: unknown }> = []
      for (const item of items) {
        const res = await fetch('/api/vote', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
          body: JSON.stringify(item),
          credentials: 'include',
        })
        const text = await res.text()
        let parsed: unknown
        try {
          parsed = JSON.parse(text)
        } catch {
          parsed = text
        }
        out.push({ status: res.status, body: parsed })
      }
      return out
    },
    { items, ip },
  )
}

test.describe('IP-level vote brigade backstop (54.3 — A2, A3)', () => {
  const IP_A2 = '203.0.113.11'
  const IP_A3_ONE = '203.0.113.21'
  const IP_A3_TWO = '203.0.113.22'

  test('A2 — 101st anon vote from a new session sharing one IP is rejected', async ({
    page,
    context,
  }) => {
    test.setTimeout(120_000)
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    // 10 distinct anon sessions × 10 votes each = 100 votes recorded
    // against IP_A2 — every individual session stays at 10, far under
    // the pre-existing 100/session cap, so only the new per-IP check
    // can be in play here.
    for (let s = 0; s < 10; s++) {
      await context.clearCookies()
      await mintAnonSession(page)
      const items = Array.from({ length: 10 }, (_, v) => ({
        targetType: 'season' as const,
        targetId: `ip-brigade:a2:${s}:${v}`,
        value: 1 as const,
      }))
      const results = await castVoteBatch(page, items, IP_A2)
      for (const [i, r] of results.entries()) {
        expect(r.status, `session ${s} vote ${i}: ${JSON.stringify(r.body)}`).toBe(200)
      }
    }

    // An 11th, brand-new session's first vote against the same IP is
    // the 101st in the rolling 24h window. This session itself has
    // cast 0 votes, so the existing per-session cap cannot be what
    // rejects it — only the IP-level check can.
    await context.clearCookies()
    await mintAnonSession(page)
    const overflow = await castVoteBatch(
      page,
      [{ targetType: 'season', targetId: 'ip-brigade:a2:overflow', value: 1 }],
      IP_A2,
    )
    expect(overflow[0]?.status, JSON.stringify(overflow[0]?.body)).toBe(429)
    expect((overflow[0]?.body as { error?: string } | undefined)?.error).toBe('rate_limited')
  })

  test('A3 — the same volume split across distinct IPs, none over 100, is not rejected', async ({
    page,
    context,
  }) => {
    test.setTimeout(60_000)
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    for (const [idx, ip] of [IP_A3_ONE, IP_A3_TWO].entries()) {
      await context.clearCookies()
      await mintAnonSession(page)
      const items = Array.from({ length: 10 }, (_, v) => ({
        targetType: 'season' as const,
        targetId: `ip-brigade:a3:${idx}:${v}`,
        value: 1 as const,
      }))
      const results = await castVoteBatch(page, items, ip)
      for (const [i, r] of results.entries()) {
        expect(r.status, `ip ${idx} vote ${i}: ${JSON.stringify(r.body)}`).toBe(200)
      }
    }
  })
})

test.describe('IP-level vote brigade backstop — authed exemption (54.3 — A4)', () => {
  const state = loadAuthedStorageState()
  const status = cookieCacheStatus()
  test.skip(
    !state,
    `e2e cookie cache ${status}; run \`node scripts/mint-e2e-cookie.mjs\` to refresh`,
  )
  test.use({ storageState: state ?? undefined })

  test('A4 — an authed session voting past 100 from one shared IP is not rejected', async ({
    page,
  }) => {
    test.setTimeout(60_000)
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    // 105 votes, all over the same IP, all from the one authed
    // session — comfortably past the anon-only 100/IP cap. Only the
    // existing 1000/24h per-session cap could apply to an authed
    // session, and this is nowhere near it; the IP check must never
    // fire for v_sub is not null, cap or no cap.
    const items = Array.from({ length: 105 }, (_, v) => ({
      targetType: 'season' as const,
      targetId: `ip-brigade:a4:${v}`,
      value: 1 as const,
    }))
    const results = await castVoteBatch(page, items, '203.0.113.31')
    for (const [i, r] of results.entries()) {
      expect(r.status, `vote ${i}: ${JSON.stringify(r.body)}`).toBe(200)
    }
  })
})
