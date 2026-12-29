# Bearings — tiered.tv

> Standing context for every command. Read alongside the
> relevant skill file and the matching phase brief. If anything
> here changes, update in the same commit as the change.

## What we're building

`spec.md` at the repo root is the canonical product description.
TL;DR:

> **tiered.tv** — a spoiler-free home for ranked TV seasons.
> Every show gets its own tiered: an Editor's Canon (AI-written,
> blurb-rich) and a Community Rank (vote-driven), side by side.
> Reality genre cluster at launch (~12 shows, ~250 seasons).

The promise (reinforced at every depth — pediment flame, hero
headline, shield pill, vote question, inline comment reminder):
**The seasons, ranked. No spoilers.**

**Live at:** `https://tiered.tv`

## Surface

**Surface:** `site`

**Auth:** `session-cookie` (per nexus's auth-aware-critique
patterns). tiered.tv's read pages are public — meaning
`/critique` runs **two passes per invocation**:

1. **Anonymous pass** — no cookie attached. Walks the URL set
   as a first-time visitor would. Captures: hero copy, sign-in
   CTA visibility, the spoiler shield, vote-pair affordance
   in its un-acted state, comment-area "sign in to comment"
   prompt, public canon + community pages.
2. **Authenticated pass** — cookie attached as the
   `e2e@tiered.app` user. Walks the URL set as a returning
   member would. Captures: /sign-in's authed-redirect target,
   /u/[handle] for itself, the comment-input affordance in its
   live state, the vote-pair in its post-click state with
   delta animation, the "your account" chrome.

Both passes file findings to `plan/CRITIQUE.md` tagged
`anon:` or `authed:` in the source column so `/iterate` can
distinguish "first-impression cold-search regression" from
"member-only path regression." Coverage is union, not
intersection — a finding present in both passes is still one
finding (the reader sub-agent dedupes by message).

The authed cookie is minted by `scripts/mint-e2e-cookie.mjs`
(password-realm grant against Auth0) and surfaced via the
`CRITIQUE_SESSION_COOKIE` env var (auto-managed in `.env`).
Same cookie powers Playwright storageState for the e2e
harness — one mint, two consumers.

See `setup/04_auth0.md` Section M for the e2e user setup; see
"Hermetic e2e contract" below for the harness wiring.

## Stack (locked — do not re-litigate)

| Layer | Choice | Why |
|---|---|---|
| Repo | single-package Next.js (no monorepo) | small surface; defer pnpm workspaces until justified |
| Framework | Next.js 15 (App Router) | SSG/ISR for SEO pages; server actions for vote/comment/mod |
| Language | TypeScript strict | match tiered.tv's editorial precision |
| Styling | Tailwind CSS reading from CSS custom properties | per-show palette swap is the delight moment; CSS vars are the cleanest path |
| Content | Markdown + frontmatter (Zod-validated) under `content/` | nexus's GitHub-as-DB sweet spot for SEO pages |
| Structured data (dynamic) | Supabase Postgres (hybrid-with-managed-postgres) | votes, comments, sessions, mod actions, ai_decisions |
| Schemas | Zod, generated to JSON Schema for migrations | one source of truth for content + Supabase rows |
| Test (unit) | Vitest | fast, ESM-native |
| Test (e2e) | Playwright | hermetic, alt-port `:4173` against `next start`, walks every URL with no live network |
| Lint / format | Biome | one tool, fast |
| Pkg mgr | pnpm | matches keyboard / nexus convention |
| Hosting | Vercel | best Next.js integration, deploy gate API ready |
| Analytics | Vercel Web Analytics (`@vercel/analytics/next`) gated on `DISABLE_ANALYTICS=1` env var (set by Playwright config) — pattern lifted from keyboard's `VercelAnalytics.tsx` | First-party, no script tag, privacy-acceptable; server-side env gate keeps the production dataset clean of bot pageviews |

## External services

Per `nexus/customization/external-services.md`, tiered.tv ships
its `setup/` runbooks pre-flighted before phase 1.

| # | Service | Runbook | Status | Last verified | Dashboard |
|---|---|---|---|---|---|
| 01 | GitHub | `setup/01_github.md` | ✅ | 2026-05-12 | github.com/daretodave/tiered |
| 02 | Vercel | `setup/02_vercel.md` | 🟡 | 2026-05-12 | vercel.com/<team>/tiered |
| 03 | Supabase | `setup/03_supabase.md` | 🟡 | 2026-05-12 | supabase.com/dashboard/project/dvdzfugmmivjxzvmpiiq |
| 04 | Auth0 | `setup/04_auth0.md` | 🟡 | 2026-05-12 | manage.auth0.com (tenant: tiered-app.us.auth0.com) |
| 05 | Email (Resend) | `setup/05_email.md` | ⏸️ | n/a | deferred until domain owned |
| 06 | OpenAI | `setup/06_openai.md` | 🟡 | 2026-05-12 | platform.openai.com |

`/oversight` reads `setup/00_files.md` every tick and surfaces
drift before it stalls a `/march` run.

## Auth provider

**Auth provider:** Auth0

Tenant: `tiered-app.us.auth0.com`. API audience:
`https://api.tiered.app` (logical identifier — does not
require domain ownership). Magic-link passwordless only; no
social, no password DB. RBAC enabled for the `mod` role gate.

Full runbook: `setup/04_auth0.md`.

## Identity tiers

- **Anonymous** (no Auth0 round-trip): can read everything. Can
  vote — Next.js middleware sets an HttpOnly UUID-v4 cookie on
  first request, mapped to a row in `sessions`. IP-rate-limited;
  vote weight 0.1×. Hard daily cap on guest votes.
- **Authenticated** (magic-link via Auth0): can comment, can
  flag, can edit/delete own comments. Vote weight 1.0× after
  account is 7 days old; 0.25× during the new-account ramp.
- **Mod** (Auth0 `mod` role granted manually in dashboard):
  drains the `/mod` queue. Permissions checked via the
  `permissions` claim in the Auth0 access token (RBAC enabled
  on the API).
- **Account-age requirement for write:** 7 days for full vote
  weight; comments allowed immediately but first 5 are pre-mod
  hold.
- **Email verification:** required for the comment tier (magic
  link IS the verification).

## Anti-abuse posture

- **Vote weighting:**
  - Logged-in user, account ≥ 7 days old → weight `1.0`.
  - Logged-in user, account < 7 days → weight `0.25`.
  - Anonymous-guest session → weight `0.1`.
- **Vote rate-limit:** 1 vote per (target, voter) — DB unique
  constraint enforces. Plus IP-level rate-limit on guest
  sessions: 100 votes/IP/day.
- **Comment rate-limit:** 5 comments/user/hour, 30/day. 20
  comments/IP/hour for guest-attempted writes (rejected
  pre-DB; comments require auth).
- **Submission rate-limit:** N/A — tiered.tv doesn't accept user
  submissions in v1.
- **IP-hash retention:** SHA-256 of `(ip + monthly_salt)`,
  retained 30 days.
- **CAPTCHA threshold:** never in v1 (Auth0's bot detection
  handles signup flow). Add in v2 if needed.
- **Account-age gate before write:** comments allowed
  immediately but pre-mod for first 5 (see Moderation flow).

## Moderation flow

- **Mod flow:** `ai-pre-filter`
- **Mod queue location:** Supabase `comments` table where
  `status = 'pending' | 'hidden'`
- **AI pre-filter model:** `openai:gpt-5-mini-2025-08-07`
  (pinned date; bump explicitly via a phase, not silently)
- **`/oversight` escalation thresholds:**
  - Flagged spike: ≥ 5 flags in 1 hour on the same target
  - New-account hold queue ageing: any held comment >24h
    awaiting human review
  - Repeat-flag pattern: ≥ 3 flags on the same `user_id` in
    7 days
- **Mod audit log:** Supabase `mod_actions` table (immutable
  rows, every action logged with mod_id + target + reason)
- **Mod role membership:** Auth0 `mod` role granted manually
  in Auth0 dashboard → User Management → Users → Roles. The
  Auth0 Action `Add tiered.tv claims` ships the `permissions`
  claim that includes `mod:read`, `mod:approve`, etc.

See `nexus/customization/moderation-loop.md` for queue-drain
mechanics.

## Database posture

**tiered.tv v1 is an experiment.** The agent has full destructive
authority on Supabase: drop tables, drop the database, truncate,
rewrite migrations, replay schemas. No confirmation required.

The audit trail is git (every migration is a committed file in
`supabase/migrations/`) plus Supabase's built-in daily backups
(7-day retention on free tier).

This rule tightens when:
1. Real users have non-recoverable data (e.g. genuine comments
   the user wants to preserve)
2. We graduate from `experiment` posture (will be marked here)

For now: the agent is comfortable destroying state if a clean
rebuild is the simplest path forward. Phase briefs that touch
schemas should normalize this — they note "drop existing schema
and re-migrate from current state" as a valid step rather than
a last resort.

## AI usage map

| Surface | AI's role | Human gate | Model |
|---|---|---|---|
| Editor's Canon ranking + blurbs | generated by `/iterate` | post-edit by `/oversight` reads + `/critique` flags | Claude Code agent itself (the loop) |
| Show page hero blurb | generated by `/iterate` | post-edit on critique signal | Claude Code agent |
| Themed list curation | generated by `/iterate` / `/ship-content` | post-edit on critique signal | Claude Code agent |
| Shared brand mark + favicons + OG + wordmark | rendered by `brander` from spec | re-rendered by `brander` if critique flags | Claude Code agent |
| Per-show palette | hand-picked when the show is added (color + typography is the brand) | manual override always available | Claude Code agent |
| Comment moderation pre-filter | filter (verdict in / out) | mod review on hold queue | `openai:gpt-5-mini-2025-08-07` |
| Mod actions (remove, ban, approve) | none — human only | — | — |
| Spec writing | none — human only | — | — |
| Build plan changes | proposed by `/expand` | promoted by `/oversight` | Claude Code agent |

The trustworthiness contract: every AI moderation decision is
logged to `ai_decisions`. Editorial AI prose is reviewed by
`/critique` (fresh-eyes) periodically. No AI decision is
irreversible.

**Graduated flag-hold on the mod queue (spec 49, complete).** A
`flag`-verdict pending comment whose target season's `ended_date`
(optional season frontmatter field, `src/content/schemas.ts`) is
more than `FLAG_HOLD_DAYS` (30, `src/lib/supabase/mod.ts`) days in
the past auto-resolves to `published` the next time `getModQueue()`
runs — no mod click needed. `block`-verdict comments (named
winners/eliminations/deaths/twists/outcomes) never read
`ended_date` and never auto-resolve, regardless of season age —
agents.md §7 stays a permanent, binary gate, full stop.
Backfilling `ended_date` on existing seasons is ordinary content
work (`content-curator`), not a blocking migration. Extending this
graduation to editorial content (season blurbs, canon, themed
lists) is explicitly deferred — it would need per-episode
air-progress data the catalog doesn't track and risks softening
"no spoilers" on the surfaces readers trust most; `/oversight` must
weigh it explicitly before any follow-up spec touches content
rather than just comments. `flag_hold_days`'s 30-day default is an
unevidenced starting guess — revisit once the queue has real
flagged-volume data to tune against.

## URL contract (locked)

Permanent surfaces. Add new ones via new phases; don't change
existing shapes.

```
GET  /                              home (featured show + featured rankings)
GET  /shows                         index of all shows
GET  /shows/[show]                  show page — hero + Editor's Canon + Community vote (one page; ?view=community opens the community pane)
GET  /shows/[show]/canon            308 → /shows/[show] (Phase 33 — canon + community consolidated into the show page)
GET  /shows/[show]/community        308 → /shows/[show]?view=community (Phase 33 — consolidated into the show page)
GET  /shows/[show]/season/[n]       single season page (vote + comments)
GET  /themes                        index of themed lists
GET  /themes/[theme]                single themed ranking
GET  /about                         about + methodology + spoiler policy
GET  /terms                         terms of service (minimal, no contact)
GET  /privacy                       privacy policy (minimal, no contact)
GET  /sign-in                       magic-link entry
GET  /u/[handle]                    public user profile
GET  /mod                           moderation queue (mod role only)
GET  /api/auth/[...auth0]           Auth0 SDK routes
POST /api/vote                      { season_id, value: +1|-1 }
POST /api/comment                   { target_id, target_type, body }
POST /api/flag                      { comment_id, reason }
GET  /api/ranking/[show]            cached aggregate, served via ISR
POST /api/webhooks/resend           bounce/complaint webhook (deferred)
```

## Repository shape

```
tiered/
├── spec.md
├── agents.md
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
├── biome.json
├── playwright.config.ts
├── vitest.config.ts
├── public/                                 # generated assets + static
│   ├── favicon.ico                         # shared brand mark — generated by brander
│   ├── favicon.svg
│   ├── icon-{16,32,48,180,192,256,512}.png
│   └── apple-touch-icon.png
│                                           # NO per-show SVGs — color + type only
├── src/
│   ├── app/                                # Next.js App Router
│   ├── components/
│   ├── lib/
│   └── content/                            # markdown loaders + Zod schemas
├── content/                                # show + season + theme markdown
│   ├── shows/<slug>.md
│   ├── shows/<slug>/seasons/NN-<title>.md
│   ├── shows/<slug>/canon.md
│   └── themes/<slug>.md
├── supabase/
│   ├── config.toml
│   ├── migrations/*.sql
│   └── seed.sql
├── scripts/
│   ├── deploy-check.mjs
│   ├── build-icons.mjs
│   └── content/manifest.mjs
├── plan/, skills/, .claude/, .github/, design/, setup/
└── .env, .env.example, .gitignore
```

## The `design/` folder

The user emits design exports asynchronously. The folder is the
**single source of truth** for anything visible — chrome, page
composition, brand mark, interactions, type, color. Read order:

1. `design/CLAUDE.md` — visual law. Supreme on conflict with
   any older guidance in this file or elsewhere.
2. `design/tiered.tv · Brand.html` — brand mark, header, footer
   spec.
3. `design/tiered.tv · Survivor.html` — canonical production
   show page.
4. `design/tiered.tv · Heroes vs. Villains.html` — canonical
   production season page.
5. `design/tiered.tv · {Show Identity, Compositions, Tokens}.html`
   — supporting reference.
6. `design/compositions/screens.jsx` + `screens.css` — React +
   CSS source of truth for chrome and page shells.
7. `design/compositions/interactions.jsx` — VotePair,
   CommentInput, RankShiftPill. Production ports, not
   re-interpretations.
8. `design/tokens.json` — design tokens (Tailwind + CSS vars
   derive from this).

The reading order is also mirrored in the repo root `CLAUDE.md`.

**The loop does not wait for design.** Ship from sibling +
bearings if a piece is missing; integrate when it lands.
**Design's own brief wins over bearings on conflict.**

## Visual & tonal defaults

tiered.tv's identity rests on **color + typography**. Each show
has a three-color palette (paper / ink / primary) and a serif
wordmark. **There is no per-show illustration**: no facades, no
per-show sigils, no mascots, no ornaments. The only SVG in the
product is the **shared tiered.tv brand mark** (pediment + three
columns, monochromatic, `0 0 28 28` viewBox, 1.4-unit strokes
in `currentColor`) which appears in every header and footer.

Where a show needs a marker — in a list, beside a wordmark, in
a crumb — use a 12–16px filled circle in `var(--show-primary)`,
class `.bullet`. That is the only show-specific graphic
permitted in the entire system.

The May 2026 facade grammar (column / pediment / frieze /
ornament on a 1200×800 frame) was **prototyped and rejected**.
Do not retry; do not "improve;" do not add "just one small
icon." `design/CLAUDE.md` carries the binding statement.

Locked specifics:
- **Mode:** dark default + light opt-in. Toggle lives in the
  footer. Persisted in `localStorage.tiered_theme`. Ships in
  phase 1.
- **Palette tokens:** `design/tokens.json` is canonical. Dark
  primary `#E8B65A` (ceremonial gold); light primary `#8B5A1F`
  (warm clay). Never override paper / ink / line colors
  per-show — those are the tiered.tv defaults; per-show tinting
  uses `--show-paper / --show-ink / --show-primary` CSS vars
  on a page wrapper, not token overrides.
- **Per-show chrome tinting:** on a show page (show home,
  canon, community, season), the **page body AND the topnav +
  footer chrome** read `--show-paper / --show-ink /
  --show-primary`. The brand mark uses `currentColor` so it
  picks up the show ink automatically. On non-show pages
  (home, themes, search, about, terms, privacy, sign-in,
  /u/[handle], /mod) the chrome reads the neutral tiered.tv
  paper. Implementation: CSS custom properties scoped to
  `[data-show=<slug>]` on the page wrapper, or to the page
  layout file directly.
- **Page width:** show + season pages are **full-bleed** (the
  whole viewport tints to the show palette); home, themes,
  search, and editorial routes are **bounded** by a max-width
  1240px wrap with 32px x-padding (20px on mobile). The wrap
  pattern is `class="wrap"` in design/. See `tiered.tv · Brand.html`
  for the header/footer wrap usage.
- **The brand mark:** a single inline SVG, shared across every
  show. Rendered at six standard sizes only: **16 / 22 / 28 /
  48 / 96 / 240**. Never recolor with a gradient; never crop or
  rotate; never invent per-show variants.
- **Wordmark:** the serif word "tiered.tv" in Source Serif 4
  weight 600, sized to context, sitting 10px right of the
  brand mark in the header and footer lockup.
- **Type families:** Source Serif 4 (headlines / blurbs / body
  prose), Inter (UI chrome), JetBrains Mono (rank numbers,
  meta, eyebrows).
- **Type scale:** as in `tokens.json` `type.scale`.
- **Spacing scale:** 8px base, full ramp in `tokens.json`.
- **Shadow contract:** single 1px offset, opacity varies. Never
  geometry. (See `tokens.json` `shadow._note`.)
- **Motion:** durations 120ms / 240ms / 480ms; named eases
  rise / settle / linear / dwell. `prefers-reduced-motion`
  replaces transforms with opacity fades at duration.base.
- **Voice:** knowledgeable peer — confident, warm, plain-spoken,
  never pretentious. No exclamation points unless quoted. Plain
  sentences over clever ones.

## Show identity (the seven-field contract)

Every show in `content/shows/<slug>.md` carries exactly seven
frontmatter fields. No more, no less.

```yaml
slug: survivor
name: Survivor
palette:
  paper:   "#0E2A2A"
  ink:     "#EFE2BD"
  primary: "#D55E36"
seasons: 47
status: airing                    # airing | ended | hiatus
blurb:   "47 seasons. One torch at a time."
tagline: "47 seasons of strangers on a beach. We've ranked every single one. No spoilers, no exceptions."
```

Notes:
- **`seasons`** is an int — the count of aired/airing seasons.
- **`blurb`** is the short hero subtitle (one sentence,
  preferably two short lines as printed).
- **`tagline`** is the longer editorial line readers quote to
  friends — appears in the show page hero meta column.
- **No `hero_motifs`. No `format`. No `network`. No
  illustration field of any kind.** The May 2026 facade
  grammar that needed those fields is retired; if a contributor
  proposes an eighth field that is graphical in nature, reject
  it.

## Plan expansion posture

**Mode: bold** (default).

`/expand` runs at standard cadence and files candidates to
`plan/CANDIDATES.md`. `/oversight` promotes them to the
build plan. This balances autonomous growth (the loop notices
gaps and proposes work) with human curation (only promoted
candidates ship).

Switch to `autonomous` once tiered.tv has shipped 15+ phases
cleanly and the user trusts `/expand`'s judgment.

## Critique cadence

**Mode: normal (shipping gate lifted 2026-05-17 via oversight).**

`/march` Step 2's standard rate-limited `/critique` cadence is
active. The shipping-mode suppression that held from 2026-05-16
is **retired**: Phase 36 shipped (e95b019; row `[x]`), so the
community/auth read path is live and an auth-aware critique can
now meaningfully evaluate the returning-member experience. The
historical rationale (static routes rendered permanently
signed-out until 36) no longer applies.

### Working harness contract (revised 2026-05-19)

> **2026-05-19 correction (oversight).** The 2026-05-17
> contract below was true only *incidentally* — it held because
> the operator's shared Chrome profile happened to be logged
> out that day. Critique pass 1 (2026-05-19) proved the
> `reader` sub-agent **drives the operator's real, shared
> Chrome profile** and had **no cookie primitive**, so its
> "anon" walk inherited the operator's live session (false HIGH
> filed and withdrawn) and its authed walk could not run at
> all. **Resolved this oversight (user-approved):** `reader.md`
> now (a) carries `mcp__claude-in-chrome__javascript_tool` and
> (b) has a mandatory Step 0 that *deterministically* clears
> cookies + verifies `/api/auth/me → signedIn:false` for the
> anon pass, and sets `__session` + verifies `signedIn:true`
> for the authed pass, exiting `auth-failed` rather than
> walking a contaminated profile. Reliability is now structural,
> not incidental. The verified mechanics below still hold:

- **Anon pass** — a new `tabs_create_mcp` tab group starts with
  no tiered.tv cookies; the header renders "Sign in"
  (`document.cookie` empty, `/api/auth/me` → `signedIn:false`).
  The anonymous walk is genuinely logged-out. No incognito
  profile needed; the earlier "persistent login" symptom was a
  stale-profile artifact, not a structural block.
- **Authed pass** — on that clean profile (no pre-existing
  httpOnly `__session`), `document.cookie = "__session=" +
  CRITIQUE_SESSION_COOKIE` is **accepted by the server**:
  `/api/auth/me` → `signedIn:true, handle:"e2e"` and the chrome
  reflects `@e2e / Sign out` after reload. The 2026-05-16
  reasoning ("httpOnly ⇒ document.cookie cannot write it") was
  wrong for a clean profile — httpOnly only blocks JS from
  shadowing a cookie the server already set; with none present,
  the JS-set cookie is sent and validated.

Harness steps for a local `/critique` (now enforced in
`reader.md` Step 0, both modes): (1) open the origin; **anon
walk** — expire all `tiered.tv` cookies via `javascript_tool`,
reload, and **verify** `/api/auth/me → signedIn:false` before
walking (exit `auth-failed` if the shared profile re-hydrates a
session — never walk-and-mislabel). (2) **Authed walk** — read
`CRITIQUE_SESSION_COOKIE` from `.env`, `document.cookie`-inject
it as `__session` on the live origin, reload, and **verify**
`signedIn:true` with the expected handle before walking. This
path is **local-only** — the cloud `/march` runner has no
Chrome MCP, so scored critique passes only ever originate from
a local invocation. The shared-profile contamination caveat is
permanent: the verify-or-exit gate, not profile luck, is what
keeps a pass honest.

## Content velocity & editorial cadence

> **Mission (reset 2026-07-12 via oversight; supersedes the
> 2026-06-14 perpetual-expansion directive).** In priority
> order: **(1) Season fill + ranking — ASAP.** Every declared
> season of every catalogued show filed AND ranked (Rule 2 is
> the sprint; 282 missing seasons across 28 shows at reset).
> **(2) Themed lists — the main perpetual objective.** Hundreds
> of excellent lists over months and years (Rule 3 is the
> marathon; it owns every content tick once the gap hits zero).
> **(3) New shows — LOCKED.** Free-form show creation is
> retired, replaced by a biweekly add-and-drain-fully cadence
> that arms only at gap-zero (Rule 1). A weekly season sweep
> (Rule 1a) guarantees no season is ever missed. Clocks + gap
> table: `plan/CADENCE.md`. List ledger + review nags:
> `plan/LISTS.md`. Critique, triage, iterate, and digest
> cadences are unchanged.

tiered.tv's `/iterate` and `/ship-content` skills enforce the
content rules below. The loop dispatches to `/ship-content`
when any of these surface in `plan/AUDIT.md` with score ≥ 3.0:

### Rule 1 — show coverage (LOCKED 2026-07-12; biweekly cadence at gap-zero)

**New-show creation is locked.** The 2026-06-14 "standing
perpetual mandate" (always be adding shows) is retired, along
with its "keep the queue fed" nudge — `/expand` must not file
new-show waves or add-show rows, ever. Do not scaffold a new
`content/shows/<slug>.md` except through the show-add clock
below.

**The show-add clock (the standing cadence).** A new show may
be added only when BOTH hold, per `plan/CADENCE.md`:

1. **≥ 14 days** have passed since the last show add completed
   its drain, AND
2. **the catalog season gap is zero** — every already-catalogued
   show fully drained per the CADENCE gap table. A sweep-found
   gap re-locks adds until it clears: existing seasons always
   outrank new shows.

When both hold, the `/march` Step 1.5 cadence gate files ONE
add-show `category: content-gaps` row (pick a well-known
reality franchise that strengthens the catalog — flavor
clusters and genre gaps first) and stamps the clock. The add is
**not complete until the show is fully drained**: a scaffold
tick (frontmatter + `canon.md` + first season batch per the
always-working rule), then consecutive Rule 2 ticks until every
aired season is filed and ranked. Record the drain-completed
date in the CADENCE show-add log — the next 14-day window
measures from completion.

**Author with care.** Verify each show's exact aired-season
count and each season's exact title at author time — counts and
titles rot, so never trust a number written in a queue row.
Follow every rule in this section (canon completeness,
editorial-tenure honesty, themed-list cross-canon coverage) and
the voice rules above. No per-show illustration (Rule 4,
retired) — color + type only.

**Cross-flavor list capture.** When a franchise edition lands,
its seasons must become eligible entries in the relevant themed
lists so cross-canon lists genuinely span the flavors. The
cross-canon-coverage invariant (Rule 3, ≥3 distinct shows for
tone/structure/craft/era lists) already enforces breadth; franchise
editions count as distinct shows for that purpose. A completed
show add also event-flags plausible lists `review-due` in
`plan/LISTS.md` (see Rule 3).

### Rule 1a — weekly season sweep (standing; never miss a season)

Every **7 days** (clock in `plan/CADENCE.md`), a `/march` tick
IS the sweep — this is the standing guarantee behind "we never
miss a season on ANY show in the catalog":

1. **Web-search the whole catalog.** Spawn `scout` agents
   (batch ≤ 12 shows per agent) covering EVERY show in
   `content/shows/*.md` — all statuses; `ended` shows get a
   cheap revival check. Question per show: any newly aired or
   newly announced season not reflected in the show's
   `seasons:` count or season files?
2. **Cross-grep the filesystem.** Every show's frontmatter
   `seasons:` vs. files in `content/shows/<slug>/seasons/` —
   the authoritative gap scan. (This is the scan `/iterate` used
   to run ad hoc; scheduling it is what makes drain rows unable
   to silently go unfiled again.)
3. **Update `plan/CADENCE.md`.** Regenerate the gap table,
   stamp the sweep clock, append the sweep log line.
4. **File findings.** Newly found seasons join the gap table
   (the frontmatter `seasons:` bump happens at drain time,
   verified against sources); flag plausibly-affected themed
   lists `review-due` in `plan/LISTS.md`; a publicly-dated
   upcoming finale lands in `content/calendar.yml` so the
   phase-39 finale gate picks it up later. A staggered-release
   show (its finale reaches different tracked markets/releases
   on different dates, e.g. `love-island-uk`/`love-island-us`)
   also sets that entry's optional `spoiler_safe_date` — the
   latest date any tracked market sees the finale — so the gate
   doesn't fire while a later audience is still
   spoiler-vulnerable (spec 58).

Commit as `sweep: weekly season sweep — <N> new seasons found,
gap <M>`. A sweep that finds nothing still stamps the clock.

### Rule 2 — canon completeness (THE ASAP SPRINT)

**Elevated 2026-07-12: this rule owns every content tick until
the `plan/CADENCE.md` gap table reads zero.** Every declared
season of every covered show must have a 50–80 word blurb in
`content/shows/<slug>/seasons/NN-<title>.md`, **and** a
`canonical_position` + ranked `canon.md` entry landed in the
same commit — as seasons are added, our ranking is added with
them, never back-filled later. **The golden pattern is
Survivor** (`content/shows/survivor/` — season files at the
Heroes vs. Villains standard, a full ranked canon with
rationales and era bands).

Drain mechanics: one show per tick, **up to 10 seasons per
batch**, **smallest-gap-first** from the gap table (finish
shows — a completed show is worth more than two half-filled
ones); tie-break by higher tier, then older `est_year`. Stats
from public record, editorial block where confident, spoiler
discipline P0, and the 31a canon discipline (canon rebase +
`canonical_position` sync + era-band widening) binding on every
batch. After the catalog reaches zero, Rule 2 work arises only
from sweep findings (new seasons) — and it outranks list work
whenever present: seasons never wait.

**Editorial-tenure honesty (phase 43).** Any spelled-out year
count that cites a show's tenure — "twenty-five years of
casting work", "twenty years in" — must either substitute via
the `{yearsWord}` / `{years}` tagline tokens (loader runs
`renderShowTaglineTokens` on every read), call the show-tenure
helper directly from a render component, or be rephrased to a
milestone-anchored form that does not rot ("a quarter-century",
"the franchise's first decade", "the twenty-fifth anniversary
season"). The `content-check` invariant `collectYearTenureIssues`
scans every editorial surface (show frontmatter, season
frontmatter + body, canon entry rationale + metadata) for
`\b<tens>-<word> years\b` and pins each match to today's
`numberToWords(yearsSinceEst(estYear))`. **Strict since the
phase-43 final tick** — a literal that no longer matches today's
helper-derived value fails `pnpm content:check` (allowlisted via
`TENURE_ANCHOR_ALLOWLIST` only for milestone-anchored canon
entries like Survivor S40 "Winners at War"). The `/shows/survivor`
e2e additionally asserts the rendered tagline word equals
exactly what the helper reads today.

**Stat-tile caption honesty (spec 48, complete).** The season
hero's stat strip renders six value/caption pairs
(`ep_count`/`episodes_caption`, `cast_size`/`cast_size_caption`,
`location`/`filming_caption`, `premiere_date`/`premiere_caption`,
`format_summary`/`format_caption`, `host`/`host_caption`). A
caption must never open by bare-restating its own tile's value —
lead with a genuinely new fact instead. Enforced by six
`collect*CaptionBareRestatementIssues()` gates in
`scripts/content-check.ts` (`episodes_caption`/`premiere_caption`
strict; `cast_size_caption`/`filming_caption`/`format_caption`/
`host_caption` LAX pending corpus drain — each flips to strict
once its drain reaches zero). `content-curator`'s brief documents
the convention for new season authoring.

**Canon-rationale / season-body echo guard (spec 50, complete).**
A canon.md entry's rationale ("Where It Sits in the Canon") must
not restate its matching season's body ("The Shape of the
Season") in near-verbatim phrasing — the season body argues the
season's own case, the rationale argues its placement relative to
the rest of the canon; each surface needs its own angle. Enforced
by `collectCanonRationaleSeasonBodyEchoIssues()` in
`scripts/content-check.ts` (LAX today — the corpus carries 20+
live instances pending drain, same lax→strict pattern as spec
48's caption gates). `content-curator`'s brief documents the
convention for new canon-rationale authoring.

### Rule 3 — themed lists (THE MAIN OBJECTIVE)

**Reset 2026-07-12: themed lists are the loop's main perpetual
objective** — the marathon that runs for months, maybe years.
Target: **hundreds of lists, each excellent**. There is no
total cap and this rule never goes dry. It owns every content
tick once — and only once — the Rule 2 gap table reads zero
(the launch-10 quota is long satisfied and retired).

**Cadence cap: ONE list per content tick.** Quality over
volume — a tick may ship zero lists if no concept clears the
bar (pick a different concept, or run a review batch instead).
Every new list adds a ledger row to `plan/LISTS.md` in the same
commit.

**The excellence gate (every new list, before commit):**

1. **Distinct angle.** Dedup against every existing list in the
   `plan/LISTS.md` ledger. If more than ~40% of the natural
   entries would coincide with an existing list, that is not a
   new list — extend the existing one as a review instead.
2. **A reader would click it.** The title names a real
   editorial idea, not a "best X" boilerplate permutation; the
   tagline carries an actual observation.
3. **Every entry earns its slot.** Specific blurbs, no
   templated phrasing repeated across entries,
   `title`/`season_label` matching season frontmatter exactly,
   spoiler-safe framing throughout.
4. **Schema + cross-canon floor pass strict** (below).

**The review nag (lists stay alive as the catalog grows).**
Every list is re-reviewed at least every **90 days**: a review
tick batches **3–5 due lists** (due = ledger `last_reviewed`
older than 90 days, or event-flagged `review-due` by a sweep or
completed show add whose seasons plausibly feed it). A review
checks new seasons/shows since the last look for candidate
entries, verifies facts still hold, extends or trims.
`last_revised` (reader-facing) bumps ONLY on real content
change; ledger `last_reviewed` bumps on every review. **When
≥ 5 lists are due, review work outranks new-list creation.**
Concept ideas accumulate in `plan/LISTS.md` `## Ideas` — any
skill may append; Rule 3 ticks draw from it or invent.

After phase 19f lands the schema refresh, every new themed list
**must carry**: `category` (one of tone / structure / craft /
era / single — `structure` split out of `tone` at critique
pass-31 for format/structural cuts: returnees, post-merge,
reunion specials, firsts; see `src/content/schemas.ts`
`themeCategorySchema`), `tagline` (detail-page pull, ≤360 chars,
one optional `<b>` span), `sentiment`, `status`, `curator`,
`last_revised` (ISO), `featured` (boolean, default false),
`related` (0-4 slugs), and optional `era_range` (required for
category=era). Every entry **must carry** `title` (≤140 chars,
the curator's framing phrase) plus the existing `blurb`. The
schema enforces this; a list without a `category` or with a
tagline missing the `<b>` discipline will fail
`pnpm content:check` and block the commit.

**Cross-canon coverage (phase 41).** Every themed list with
`category` in {`tone`, `structure`, `craft`, `era`} must carry
entries from **≥ 3 distinct shows**. The `/themes` hero copy and
every `CROSS-CANON LIST` tag promise cross-show coverage, so the
data has to back the claim. `category: single` is the legal
carve-out for a deliberately one-show tier. `scripts/content-check.ts`
enforces this — lax (warns) during the phase-41 drain, strict
(fails) once the drain completes. A themed-list entry's `title`
and `season_label` must also match the season's own frontmatter
`title` — never authored free-hand — so list rows and
canon/season-page rows name the same season identically.

### Rule 4 — retired (was: facade completeness)

The May 2026 facade grammar was prototyped and rejected. There
is no per-show illustration in tiered.tv. The visual identity
is **color + typography** with a shared brand mark — see the
Visual & tonal defaults section above and `design/CLAUDE.md`.

If a `/ship-content` queue has any historical row tagged
`category: facade-gap` or referencing `hero_motifs`, mark it
`[x]` with the note `superseded by 19a` and move on. New
content-gap findings of this kind should not be filed.

### Bias mechanism
`/oversight` can write a `> Bias: content-gaps` line in
`plan/AUDIT.md` to multiply content-gap scores by 1.5x for the
next N ticks. Use after substrate is solid (phases 1–18) to
direct the loop into content velocity.

## Standing decisions (the loop will not ask)

- **Pagination:** none until N > 50 items in any list (after
  which, fetch-as-you-scroll, no page numbers).
- **Sort default for rankings:** highest-ranked at top; ties
  broken by `canonical_position` then alphabetical.
- **Sort default for comments:** weighted vote score desc,
  then newest first.
- **Empty state copy template:** `"<noun> haven't been added
  yet — this page populates as the loop ships them."` Tone:
  matter-of-fact, not apologetic.
- **Loading state:** skeleton screens via Tailwind `animate-pulse`,
  no spinners, no `Loading…` text.
- **Error state:** `text-warm-down` color, 14px, with a
  `Retry` link below.
- **Top-N count for "trending" or "featured":** 5.
- **Comments default visibility threshold:** weighted score
  ≥ −2 (auto-collapse below).
- **Season blurb word count:** 50–80 words. Strict.
- **Canon rationale word count:** 80–120 words per ranked
  position.
- **Themed list size:** 10–24 entries typical; schema cap 30
  (the 19f refresh superseded the original 10-default/15-max).
- **Mobile breakpoint:** 768px (Tailwind `md`).
- **Theme toggle:** lives in the footer. Reads/writes
  `localStorage.tiered_theme` (`'dark' | 'light'`). On
  mount, falls back to `'dark'` if absent. Sets
  `<html data-theme="...">` so the token sheets switch
  cleanly. Ships in phase 1.
- **Spoiler ambiguity:** when in doubt, redact. The `spoiler`
  label always exists in GitHub; `/triage` opens issues for
  review when uncertain.
- **Pre-launch sign-in:** Auth0 dev SMTP is the v1 sender
  (per `setup/04_auth0.md` Section F). Magic links arrive from
  `no-reply@auth0.com`-flavored addresses until domain is owned.
- **Custom domain:** deferred. All references stay at
  `tiered.tv`. When the domain lands, swap
  refs via a single `chore: custom domain` commit.

## Hard rules

(Mirrors `agents.md` Standing Rules. Update there first;
this echoes.)

1. **Commit and push as a single atomic act.**
2. **No `Co-Authored-By:` trailers, no emojis.** One carve-out:
   `Cloud-Run:` trailer for cloud-loop commits.
3. **Verify gate non-negotiable. Deploy gate non-negotiable.**
4. **No `--no-verify`, no force-push, no destructive resets.**
5. **Every commit ships unit tests AND contributions to the
   e2e harness** (canonical-urls + page-reads if new URL).
   See agents.md §5a for the discipline.
6. **tiered.tv is lowercase in body prose.**
7. **Spoilers are P0.**
8. **DB mutations are autonomous in v1 experiment posture.**
9. **Content stays in `content/`; data stays in Supabase.**
10. **Never commit secrets.**
11. **Vercel Analytics is gated on `DISABLE_ANALYTICS=1`.**
    Playwright config sets it; the production beacon never
    sees bot traffic.

## Verify gate (composition)

```bash
pnpm typecheck      # tsc --noEmit
pnpm test:run       # vitest run (unit tests; required on every commit)
pnpm content:check  # zod-validate every content/*.md (lands phase 2)
pnpm build          # next build
pnpm e2e            # playwright against `next start` on :4173, hermetic
```

Single command:
```bash
pnpm verify
```

## Hermetic e2e contract

Adopted from keyboard, ships as **phase 3** (not late polish).
Every later phase inherits the harness; new URLs pay the
"contribute to the harness" tax automatically.

The three load-bearing fixtures:

- `apps/e2e/src/fixtures/canonical-urls.ts` — single source of
  truth listing every URL the site serves, derived
  programmatically from the content loaders (every show slug,
  every season number, every theme slug auto-included). The
  sitemap and the smoke walker both consume this fixture.
- `apps/e2e/src/fixtures/page-reads.ts` — typed map keyed by
  URL pattern (`/shows/[show]`, `/shows/[show]/season/[n]`,
  etc.) declaring what each page family asserts: H1 present,
  N expected elements, no console errors, no horizontal scroll
  at 375px, response status `200`.
- A **mobile spec template** — every page tested at 375px
  viewport. Reflow violations fail the gate.

The harness runs against `next start` on port `:4173` (not the
dev server) — production build, real Server Components, real
ISR cache. With `DISABLE_ANALYTICS=1` set in
`apps/e2e/playwright.config.ts` so the Vercel Analytics beacon
stream stays clean.

**Hermetic** means: the e2e leg makes no live external calls
during the test run itself.
- **Supabase**: a local Supabase instance via `supabase start`
  (Section B of `setup/03_supabase.md`). Migrations + seed run
  before tests. Tests can drop and reset between specs.
- **Auth0**: NOT stubbed — we hit Auth0 once to mint the e2e
  user's session cookie (`scripts/mint-e2e-cookie.mjs` →
  password-realm grant → encrypted session via the v4 SDK
  algorithm). The cookie caches at `.cache/e2e-cookie.json`
  with a freshness window; subsequent runs re-use until ≤5
  min from expiry. The test run itself never talks to Auth0.
- **OpenAI moderation**: faked via a deterministic stub. The
  `/api/comment` route checks `process.env.OPENAI_FAKE === '1'`
  and returns a canned verdict. Set in playwright config.
- **Vercel Analytics**: gated off via `DISABLE_ANALYTICS=1`
  (per agents.md §11).
- **Resend**: not exercised in e2e (deferred email path).

The `/critique` reader sub-agent uses the SAME minted cookie
(via `CRITIQUE_SESSION_COOKIE` env var) when walking the LIVE
site. So critique is automatically authenticated and can see
+ click vote pairs, write comments (against the live mod
queue, which then drains via the mod's own /critique pass),
inspect /u/[handle], etc. This is the auth-aware-critique
pattern from nexus's customization/auth-aware-critique.md.

The minter script is the load-bearing piece. Pattern: Auth0
password-realm grant → mint OIDC tokens → encrypt session
payload with `AUTH0_SECRET` matching the `@auth0/nextjs-auth0`
v4 SDK's exact JWE algorithm (HKDF SHA-256 → A256GCM, info
`"JWE CEK"`, 32-byte length) → cache at
`.cache/e2e-cookie.json` with a 5-minute pre-expiry refresh
window → upsert `CRITIQUE_SESSION_COOKIE=__session=<value>`
in `.env`. tiered.tv's port lands as part of phase 3 at
`scripts/mint-e2e-cookie.mjs`.

## Deploy gate

```bash
pnpm deploy:check
```

Polls Vercel for the deploy at HEAD. Exits 0 ready, 1 error,
2 timeout, 3 config/auth.

Implementation: `scripts/deploy-check.mjs`. Provider block
enabled for Vercel. Reads `VERCEL_TOKEN`, `VERCEL_PROJECT`,
`VERCEL_TEAM_ID`.

## Operational notes

- **Auto-deploys:** every push to `main` deploys.
- **Preview deploys:** every PR.
- **A red `main` = a red site.** Verify is pre-flight; deploy
  is post-flight.
- **Cloud loop:** `.github/workflows/march.yml`, manual
  `workflow_dispatch` only for now (per user direction; cron
  re-enables once vetted locally).
- **Operational secrets:** in `.env` (gitignored); mirrored
  to Vercel + GH Actions per `setup/`.

## Useful commands

```bash
pnpm dev              # local dev
pnpm verify           # full pre-commit gate
pnpm deploy:check     # post-push deploy gate
pnpm build:icons      # regenerate favicon set from public/sigil.svg
supabase db push      # apply pending migrations to remote
supabase db reset     # local: drop + replay all migrations + seed
```

## Loop knobs

`Improve: bold` (set 2026-10-27 via the owner): the loop pushes past
the plan as far as it can justify. Every knob follows the dial
unless it has its own line below (`nexus/customization/improvement-dial.md`;
`node scripts/plan/improve.mjs` prints what resolves):

- Support `fix-all`: a collaborator's bug or small enhancement is fixed
  in the tick (or plotted Asap), not only triaged.
- Promote `aged`: a Pending candidate that scores at the floor and has
  aged promotes itself behind the `loop:veto` hold window. Throughput
  knobs (nexus ca3c79f, set 2026-11-01): up to 3 a week, after 7 days,
  behind a 1-day veto; `/march` Step 0 promotes while fewer than 2 specs
  are open, and the pick prefers `kind: product` over `kind: guard`.
- Generators: the kit's four (issue-age, stale-candidate, motion,
  mirror-orphan).
- Research `3d`: `/march` reads the field on the topics below every
  three days and files at most 3 `field` candidates a run.
- UI walk `both`: `/critique`'s reader and `/iterate` dimension H
  browse the live site.
- `loop: on`, `stall_action: promote`, cadence eager (march.yml's
  ceiling of 60 stays).

- Improve: bold
- promote_per_week: 3
- promote_after_days: 7
- veto_days: 1
- promote_queue_depth: 2
- promote_prefer: product
- Research: 3d
- Research topics: reality TV season rankings and fan discourse; competition-show format changes and casting trends; community voting and ranking UX on fan sites; editorial list and canon features on entertainment sites; spoiler-safe coverage of airing seasons

**UI:** `url https://tiered.tv`

**UI routes:** `/`, `/shows`, `/themes`, `/shows/survivor`, `/shows/survivor?view=community`, `/shows/survivor/season/heroes-vs-villains`

## Generators

When no chunk is ready, `/march`'s stock `refill` lane runs each
generator listed here (`nexus/concepts/generators.md`). No list
line here hands the list to the improvement dial (bold: the kit's
three, at the lines below, plus any project generator):

<!--
- issue-age · daily · target 3 · cap 5/wk
- stale-candidate · weekly · target 2 · cap 2/wk
- motion · daily · target 1 · cap 1/wk
-->
