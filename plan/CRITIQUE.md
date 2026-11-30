# CRITIQUE

> Last pass: 2026-11-30 at commit e36c6caa
> Pass count: 210
> Gated: NO — shipping-mode gate remains lifted (Phase 36 `[x]`).

## Pending

### [LOW] [anon] /themes — the page's own nav, breadcrumb, and H1 all call this surface "Lists," never "Themes," while the URL and route are `/themes`

- pass: 210 (commit e36c6caa)
- viewport: desktop
- category: navigation
- observation: The header nav item reads "Lists," the breadcrumb reads "TIERED.TV / LISTS," and the H1 reads "Themed lists. / Cross-canon and single-show." — none of the page's own visible language uses the word "themes," even though the route is `/themes`.
- evidence: `.nexus/walk/2026-11-30T17-08-13-086Z/url--desktop--themes.png`.
- suggested fix: Align the route with the visible vocabulary (rename the route to `/lists` to match what every on-page label already calls it), rather than leaving the URL as the one place that disagrees with the UI.
- source: walk

### [LOW] [anon] /shows/survivor/season/heroes-vs-villains — the episode-heat strip has no visible legend for what the color shading means

- pass: 207 (commit 4764639c)
- viewport: desktop
- category: comprehension
- observation: The "Episode heat" strip renders one color-coded bar per episode (cold/med/hot, mapped to editor heat reading) with a caption that only summarizes the overall range ("peak run · eps 7-14"). Each bar carries a `title` tooltip ("Ep N") and the strip has an `aria-label` summarizing the episode count, but neither is visible without a mouse hover — there is no persistent on-page legend telling a reader what the three shades mean or which episode number a given bar is.
- evidence: `src/components/composition/SeasonEpStrip.tsx:23-38` — the only persistent text is `<div className="ep-key">Episode heat</div>` plus the optional caption; per-bar `title={Ep ${i + 1}}` is hover-only. Screenshot: `.nexus/walk/2026-11-17T12-36-01-633Z/url--desktop--shows-survivor-season-heroes-vs-villains.png`.
- suggested fix: Add a short inline legend near the strip (e.g. "cold → hot" with matching swatches) so the color scale reads without a hover, keeping the bars themselves untouched (no removal of the color treatment — `UI magic: keep`).
- source: walk

### [LOW] [anon] /shows/survivor/season/heroes-vs-villains — the FILMED caption's "S19" shorthand is the page's one unglossed abbreviation

- pass: 206 (commit e8336a42)
- viewport: desktop
- category: comprehension
- observation: The FILMED stat tile's caption uses the bare internal shorthand "S19" for a prior season, with no full "Season 19" spelled out anywhere else on the page for a first-time reader to anchor it to. Every other season reference on the page (the "SEASON 20" breadcrumb) spells it out in full, making "S19" the one unglossed abbreviation on an otherwise fully-spelled-out page.
- evidence: `content/shows/survivor/seasons/20-heroes-vs-villains.md:17` — `filming_caption: "same beach as S19"`.
- suggested fix: Expand to "same beach as Season 19" to match the page's otherwise fully-spelled-out register.
- source: walk

### [MED] [anon] /shows/survivor/season/heroes-vs-villains — the eyebrow line leaves "Samoa" orphaned on its own line at mobile width (bumped LOW → MED at pass 210: independently reconfirmed byte-for-byte unaddressed since pass 206, 4 passes later)

- pass: 206 (commit e8336a42); reconfirmed pass 210 (commit e36c6caa)
- viewport: mobile
- category: mobile
- observation: The eyebrow line wraps to leave a single orphaned word, "Samoa," alone on its own line at 390px width: "AIRED WINTER–SPRING 2010 · FILMED IN" / "SAMOA".
- evidence: `content/shows/survivor/seasons/20-heroes-vs-villains.md:11` — `eyebrow: "Aired winter–spring 2010 · Filmed in Samoa"`; pass 210's scripted walk independently re-surfaced the identical orphan in `url--mobile--shows-survivor-season-heroes-vs-villains.png`.
- suggested fix: Add a non-breaking space between "in" and "Samoa" in the eyebrow string so the location doesn't orphan onto its own line at narrow viewports.
- source: walk

### [MED] [authed] /shows/survivor/season/heroes-vs-villains — the pass-169 restatement fix just moved the duplicate to a new pair of facts, which now echo each other the same way

- pass: 201 (commit a80e42d4)
- viewport: desktop
- category: voice
- observation: Pass 169 flagged "THE TAKE" and "WHERE IT SITS IN THE CANON" both opening on the same twenty-returnee/two-tribe headcount, and the pass-169 remediation (commit bd897819) rewrote both openers to lead with "structural/canon-placement reasoning" instead — the all-veteran cast giving the season accumulated audience memory, and that memory doing the season's structural pre-merge work. That rewrite is itself now duplicated near-verbatim across the same two sections: the restatement defect moved, it didn't close.
- evidence: THE TAKE: "The split does the structural work before episode one even starts... The casting team draws from ten prior seasons of accumulated audience memory, so every confessional carries weight a fresh cast cannot generate." WHERE IT SITS IN THE CANON: "A decade of accumulated context means every move lands with the weight of prior seasons of text, and the tribe line down the bench does the season's structural work before the merge ever reshuffles anything." Both on `content/shows/survivor/canon.md` (slot #02) and the season's `pull` field, `content/shows/survivor/seasons/20-heroes-vs-villains.md`.
- suggested fix: Let "THE TAKE" keep sole ownership of the accumulated-memory/structural-work claim. Rewrite "WHERE IT SITS IN THE CANON" to argue the comparative canon-slot case only (why #02 specifically, relative to #01 and #03) without re-deriving why an all-veteran cast does structural work — the same scoping the pass-169 fix already applied to the cast-size fact, now needed for the claim that replaced it.
- source: browser (critique-pass-201, authed)

### [MED] [anon] /themes — the "Featured this month" badge reads "Featured for October 2026" while the catalog is well into November (4th recurrence of the rotation-staleness bug, closed pass-103/168/178)

- pass: 198 (commit b7bd1810)
- viewport: desktop
- category: voice
- observation: `/themes`' "Featured this month" strip derives its badge month from the latest `last_revised` across the three `featured: true` themes (`plan/LISTS.md`'s standing "Featured rotation" note, by design). The two stalest of the three — `someone-else-held-the-chair-for-a-while` and `the-other-side-of-the-table` — both carry `last_revised: 2026-10-14`, 24 days before this pass, past the standing note's own ~3-week swap threshold. The badge still reads "FEATURED FOR OCTOBER 2026" on a page whose own "LISTS REVISED" stat reads "November 2026."
- evidence: rendered text: `EDITOR-SELECTED · FEATURED FOR OCTOBER 2026` directly above the three featured cards; `content/themes/someone-else-held-the-chair-for-a-while.md` and `content/themes/the-other-side-of-the-table.md` both `last_revised: 2026-10-14`; catalog max is `last_revised: 2026-11-01` (two themes), so fresher candidates already exist.
- suggested fix: Swap the two oldest featured themes for two of the catalog's current freshest (`last_revised: 2026-11-01` or `2026-10-30`), authoring a `featured_pull` for each per the pass-168 `FEATURED_THEME_PULL_STRICT` playbook — the same swap pattern pass-103/168/178 each used. Per the standing note's own ask, consider making this a proactive Rule 3 housekeeping check rather than waiting for a 4th critique catch.
- source: walk

### [MED] [anon] /shows/chopped/season/the-double-first — the season's two structural-first facts restate near-verbatim four times each across the page, including two near-duplicate "What to watch for" entries

- pass: 198 (commit b7bd1810)
- viewport: desktop
- category: voice
- observation: Season 62's two facts (a swapped charity-round order; Ted Allen judging as a guest panelist) are introduced in THE TAKE ("two genuine structural firsts... make it one of the cleanest, most distinctive entries"), restated in THE SHAPE OF THE SEASON ("A No Kid Hungry charity hour swaps the format's usual appetizer-entrée-dessert order for breakfast, lunch, and dessert, and a Ted's Takeover episode puts Ted Allen on the other side of the table as a fourth judge"), restated again in WHERE IT SITS IN THE CANON ("adds real format credit — two structural firsts Season 27 never attempts"), and then restated a fourth time each inside WHAT TO WATCH FOR — which lists 4 "moments" for only 2 facts: "NO KID HUNGRY · SWAPPED ROUND ORDER" and "NO KID HUNGRY HOUR · THE PANTRY PROBLEM" both re-describe the same charity-round swap; "TED'S TAKEOVER · HOST AT THE TABLE" and "TED'S TAKEOVER · JUDGING FROM THE OTHER SIDE" both re-describe the same Ted Allen judging turn. Same single-fact-owner-drift defect class fixed repeatedly elsewhere in the catalog, here compounded by the "4 moments" list itself being only 2 facts doubled.
- evidence: `content/shows/chopped/seasons/62-the-double-first.md` (take/shape fields) + `canon.md`'s Season 62 slot rationale; rendered "WHAT TO WATCH FOR" section lists exactly 4 entries for 2 underlying facts.
- suggested fix: Rewrite the "What to watch for" section to either cut to 2 genuinely distinct moments, or add 2 new facts not already stated in THE TAKE/THE SHAPE/THE CANON SLOT (e.g. a specific contestant beat or judging-panel reaction) so the section earns its 4-entry length instead of doubling the same two facts.
- source: walk

### [MED] [anon] /shows/american-idol/season/the-nashville-round — the single-venue-audition fact restates near-verbatim three times across the page before a fourth restatement opens "What to watch for"

- pass: 198 (commit b7bd1810)
- viewport: desktop
- category: voice
- observation: The season's headline fact — the audition tour compressed into one Nashville venue — opens THE TAKE ("A touring circuit compressed into one Nashville venue..."), is restated in THE SHAPE OF THE SEASON ("Season twenty-four tore up the format's oldest piece of furniture — the multi-city audition tour — for a single stop at Belmont University in Nashville"), restated again in WHERE IT SITS IN THE CANON ("Trading the decades-old multi-city tour for a single stop at Belmont University in Nashville cuts against the usual reward for a wide touring circuit"), and restated a fourth time as the first "What to watch for" entry ("EP 1 · THE NASHVILLE CONSOLIDATION — The premiere that replaces the decades-old multi-city audition tour with a single venue..."). The other 4 "what to watch for" entries are genuinely distinct, so this is a single fact over-anchoring the page rather than full-page templating.
- evidence: `content/shows/american-idol/seasons/24-the-nashville-round.md` (take/shape fields) + `canon.md`'s Season 24 slot rationale; rendered "EP 1 · THE NASHVILLE CONSOLIDATION" entry.
- suggested fix: Drop the "EP 1 · THE NASHVILLE CONSOLIDATION" what-to-watch entry (already fully covered by THE TAKE and THE SHAPE above it) and replace it with a moment not already stated elsewhere on the page — e.g. the Luke Bryan/Lionel Richie/Carrie Underwood panel-chemistry beat currently only summarized in the canon-slot paragraph.
- source: walk

### [HIGH] [anon] /shows/survivor — the hero tagline narrates in first person while the canon/community explainer directly below it narrates in third person (bumped MED → HIGH at pass 210: independently reconfirmed byte-for-byte unaddressed since pass 197, 13 passes later, still above the fold on the flagship show)

- pass: 197 (commit 3101859c); reconfirmed pass 210 (commit e36c6caa)
- viewport: desktop
- category: voice
- observation: The show hero reads "...has spent twenty-six years rediscovering what it is. I've ranked every single one." (`tagline` in `content/shows/survivor.md`) in first person. Scrolling to the canon/community explainer immediately below it, the same page switches to third person: "One editor's ranking, written by an editor who has rewatched every season at least twice. The community argues back in the next tab." (`src/components/canon/ShowRanking.tsx`). The narrator identity flips from "I" to "an editor" within the same above-the-fold view, on the site's flagship show.
- evidence: `.nexus/walk/2026-11-06T18-35-30-888Z/url--desktop--shows-survivor.png` (hero: "I've ranked every single one"); `src/components/canon/ShowRanking.tsx:101` ("written by an editor who has rewatched"); pass 210's scripted walk independently re-surfaced the identical split in `url--desktop--shows-survivor.png`.
- suggested fix: Pick one narrator voice for the show-page template — either rewrite the per-show `tagline` fields to drop first person (matching the shared third-person "editor" framing), or rewrite `ShowRanking.tsx`'s explainer copy to first person so it doesn't contradict the hero it sits directly beneath.
- source: walk

### [LOW] [anon] /shows/survivor/season/heroes-vs-villains — the word "Filmed" appears twice within the first screen, once in the eyebrow and once as a stat-tile key

- pass: 197 (commit 3101859c)
- viewport: desktop
- category: comprehension
- observation: The eyebrow reads "Aired winter–spring 2010 · Filmed in Samoa" (`eyebrow` field, `content/shows/survivor/seasons/20-heroes-vs-villains.md`), and the stat-tile row directly below it carries a tile keyed "Filmed" with value "Upolu, Samoa" (`{ key: 'Filmed', value: season.location, ... }`, `src/app/shows/[show]/season/[slug]/page.tsx:218`). The tile does add the specific island name, but reusing the identical word "Filmed" right under a sentence that already said "Filmed in Samoa" reads as an echo rather than new information. Not a catalog-wide pattern: only 112 of 1031 season eyebrows mention "Filmed" at all, so this is a page-specific overlap, not an established convention.
- evidence: `.nexus/walk/2026-11-06T18-35-30-888Z/url--desktop--shows-survivor-season-heroes-vs-villains.png`; `content/shows/survivor/seasons/20-heroes-vs-villains.md` line 12; `src/app/shows/[show]/season/[slug]/page.tsx:218`.
- suggested fix: Relabel the stat tile key from "Filmed" to "Location" (it already renders `season.location`), which removes the echo on every season page without touching the smaller set of eyebrows that happen to mention filming.
- source: walk

### [HIGH] [anon] /shows/survivor?view=community (mobile) — the community/canon tab state renders byte-identical to the canon view, so a mobile reader can't tell the switch worked (bumped MED → HIGH at pass 210: independently reconfirmed byte-for-byte identical since pass 196, 14 passes later)

- pass: 196 (commit 2051a05b); reconfirmed pass 210 (commit e36c6caa)
- viewport: mobile
- category: navigation
- observation: On desktop (1280x800), `/shows/survivor` and `/shows/survivor?view=community` render visibly distinct above-the-fold copy at the same scroll position (canon: "One editor's ranking... The community argues back in the next tab."; community: "Each season carries a yes/no vote... Updated every Thursday at 9pm ET."). At 390x844 the two URLs produce a byte-for-byte identical screenshot — the tab switch that's legible on desktop is invisible on mobile until the reader scrolls past the fold. Server-fetched HTML for both URLs already contains both panels' copy in the raw response (the switch is a client-side/CSS toggle, not a different SSR payload), so the defect is specifically in how the mobile layout surfaces which panel is active, not a missing route.
- evidence: `md5sum .nexus/walk/2026-11-05T18-36-42-666Z/url--mobile--shows-survivor.png .nexus/walk/2026-11-05T18-36-42-666Z/url--mobile--shows-survivor-view-community.png` → both `6e31fb54465cc363318f99db41d61224`; desktop equivalents differ in visible body copy at the same scroll position; pass 210's scripted walk independently re-confirmed the identical mobile hash (`6e31fb54465cc363318f99db41d61224`) again, with desktop still differing (`a1b8bbb0...` vs `eae8600c...`).
- suggested fix: Surface a visible tab/active-state indicator (e.g. a "Canon | Community" pill) near the top of the mobile layout so the view switch is confirmed without scrolling, matching the desktop experience.
- source: walk

### [MED] [anon] /shows/survivor/season/heroes-vs-villains — the anonymous vote widget's "counts more once you sign in" copy doesn't say what an anonymous vote actually does (bumped LOW → MED at pass 203: independently reconfirmed byte-for-byte unaddressed since pass 196, 7 passes later)

- pass: 196 (commit 2051a05b); reconfirmed pass 203 (commit d57e957d)
- viewport: desktop
- category: comprehension
- observation: The vote widget reads "CAST A VOTE / COUNTS MORE ONCE YOU SIGN IN" next to a live vote counter and up/down arrows. "Counts more" is vague mechanics-speak — it doesn't tell a first-time, signed-out reader whether their vote counts at all, counts as a fraction, or risks being overwritten, which is exactly the information they'd need to decide whether casting an anonymous vote is worth it.
- evidence: Rendered page (confirmed via `curl https://tiered.tv/shows/survivor/season/heroes-vs-villains`); pass 203's scripted walk independently re-surfaced the identical copy on both desktop and mobile screenshots: "Cast a vote" / "counts more once you sign in" directly above the vote counter.
- suggested fix: Replace with a concrete statement, e.g. "Anonymous votes count once per session — sign in to make yours permanent," so the signed-out reader knows what they're trading off.
- source: walk

### [LOW] [anon] /shows/survivor and /shows — "revised" stat carries the identical label-free word on two pages with two different dates, reading as inconsistent to a reader moving between them
- pass: 195 (commit bf601dc4)
- viewport: desktop
- category: comprehension
- observation: The `/shows` catalog hero shows "November 2026 / Shows revised" (the catalog index's own refresh date) while Survivor's own show page shows "September 2026 / Canon revised" (that show's canon refresh date). The two labels are already distinct strings, but both render as a bare month-year under a one-word-different caption with no gloss explaining that one tracks the whole catalog and the other tracks a single show's ranking — a reader who notices the two-month gap between pages has no on-page cue it's intentional, not stale data.
- evidence: `/shows` stat tile: `data-testid="shows-hero-canon-revised"` → "November 2026" under caption "Shows revised". `/shows/survivor` stat tile: "September 2026" under caption "Canon revised".
- suggested fix: Add a short title/aria gloss to each stat (e.g. "Shows revised — when a show last joined or changed tier" vs. "Canon revised — when this show's season ranking last changed") so the two dates read as measuring different things, not one page being stale.
- source: walk

### [LOW] [anon] /shows/hells-kitchen/season/the-anniversary-class — the under-25-cast/anniversary-trim premise is restated near-verbatim across four fields on the same page

- pass: 194 (commit 37bc90d4)
- viewport: desktop
- category: voice
- observation: The season's meta description, "The take," "The shape of the season," and its canon "WHY THIS SLOT" callout each independently restate the same fact — the under-25 cast rule repeating Season 20, dressed in anniversary programming — with only light rewording. Same single-fact-owner-drift defect class fixed repeatedly elsewhere in the catalog.
- evidence: description: "repeating the all-under-25 cast rule from Season 20, then layering in anniversary programming"; THE TAKE: "A second trip through the under-25 conceit, dressed in anniversary trim"; shape-of-season: "every chef is under 25, the same ceiling Season Twenty used... anniversary trappings"; canon slot: "tying its milestone to an age ceiling the show already tried on Season Twenty... anniversary programming."
- suggested fix: Vary at least one of the four fields to add new information (e.g. a specific returning-alumni name or challenge) instead of re-paraphrasing the same under-25/anniversary fact. `content/shows/hells-kitchen/seasons/25-the-anniversary-class.md` + `canon.md`.
- source: web-fetch (critique-pass-194, anon)

### [LOW] [anon] /lists — `plan/bearings.md`'s `UI routes:` line points at a dead literal path; the real pillar page is `/themes`

- pass: 194 (commit 37bc90d4)
- viewport: desktop
- category: config
- observation: `plan/bearings.md`'s `UI routes:` line lists `/lists`, which 404s on the live site. The real pillar page is `/themes`, and the header nav's "Lists" label already points there correctly — this is a stale doc/config line, not a broken user-facing path.
- evidence: scripted walk: `"route": "/lists"` → `"failed": ["404 GET /lists"]` on both viewports; site renders its real 404 page; `src/components/composition/TopNavTinted.tsx:16` — `{ href: '/themes', label: 'Lists' }`.
- suggested fix: Update `plan/bearings.md`'s `UI routes:` line to read `/themes` instead of `/lists` so future critique/e2e passes don't walk a dead literal path.
- source: walk (critique-pass-194, anon)

### [MED] [anon] /shows/rhoc/season/the-homecoming — the season's headline facts restate near-verbatim across the eyebrow, lede, shape, and take sections, including an identical "Billed as..." opening clause twice

- pass: 193 (commit 72f85b9b)
- viewport: desktop
- category: voice
- observation: Vicki Gunvalson's return, Carmella Garcia joining, Katie Ginella's exit, and the "mixed reception" verdict are each stated with only light rewording across four separate fields/sections on the same page, including two sentences that open with the identical "Billed as..." construction.
- evidence: `pull`: "Billed as the franchise's 20th-anniversary showcase, the season drew mixed reviews for pacing that slows more than it should — the marquee comeback promises more than the hour-to-hour delivers." Body: "Billed as a milestone season, the reception landed mixed — the format's biggest levers didn't fully pay off."
- suggested fix: Let `pull` keep sole ownership of the "billed as / mixed reception" verdict. Rewrite the body's closing sentence to argue a distinct angle (e.g. what specifically underdelivered — pacing, screen time balance — rather than restating that reception was mixed) and drop the second "Billed as..." opener. Content-only, `content/shows/rhoc/seasons/20-the-homecoming.md`.
- source: web-fetch (critique-pass-193, anon)

### [MED] [anon] /shows/rhoc — the canon rationale for Seasons 1 and 2 re-derives the observation the body prose directly above it already makes

- pass: 193 (commit 72f85b9b)
- viewport: desktop
- category: comprehension
- observation: Season 2's `slot_argument` ("WHY THIS SLOT" callout) and its own body paragraph both independently state that the show gains "format fluency/confidence" in its second season — the same canon-rationale-restates-the-body defect class already fixed on other shows' canon pages (below-deck/phuket, project-runway/new-york-2026, love-is-blind/boston), not previously flagged on RHOC.
- evidence: body: "The format confidence that the debut couldn't have yet arrives here in full: the production reads the cast's dynamics with fluency..."; `slot_argument`: "The format gains operational fluency here — more cast movement, higher dramatic stakes, and the show beginning to understand what it actually is."
- suggested fix: Rewrite Season 2's `slot_argument` in `content/shows/rhoc/canon.md` to argue only the comparative canon-slot case against its neighbor (Season 1, rank 2) instead of re-stating the "format gains fluency" observation the body already owns.
- source: web-fetch (critique-pass-193, anon)

### [LOW] [anon] /shows/rhoc/season/the-homecoming — the HOST stat caption bare-restates the tile's own value before adding new information

- pass: 193 (commit 72f85b9b)
- viewport: desktop
- category: voice
- observation: The HOST stat tile's value is "Andy Cohen"; its caption opens by repeating that name verbatim before adding the one new fact (that he hosts the reunion). Same stat-tile-caption bare-restatement class already fixed across traitors/dancing-with-the-stars/big-brother/below-deck-down-under (pass 183/184/192); RHOC hadn't been swept for this yet.
- evidence: `host`: "Andy Cohen"; `host_caption`: "Andy Cohen hosts the reunion".
- suggested fix: Drop the restated name and lead with the new detail: `host_caption: "Hosts the reunion"`. Content-only, `content/shows/rhoc/seasons/20-the-homecoming.md`.
- source: web-fetch (critique-pass-193, anon)

### [LOW] [anon] /themes — the pillar index has no dedicated `opengraph-image` route and falls back to the generic homepage OG card

- pass: 191 (commit 37660861)
- viewport: desktop
- category: seo
- observation: A social share of the `/themes` list index looks identical to a share of the homepage, because the index has no bespoke OG image. Every `/themes/[theme]` detail page already has its own dynamic OG image route, so this is the one themes-pillar surface that doesn't match the per-route-OG convention the rest of the site follows (shows, seasons, and individual themes all have bespoke OG images).
- evidence: Captured `ogImage` for `/themes`: `https://tiered.tv/opengraph-image` — identical to the home page's OG image. Repo check: `src/app/themes/[theme]/opengraph-image.tsx` exists; no equivalent `src/app/themes/opengraph-image.tsx` for the index route.
- suggested fix: Add an `opengraph-image.tsx` route for `/themes` (e.g. a card reading "Lists — N rankings, no spoilers") so shares of the pillar page are distinguishable from the homepage share card. Pattern already exists at the `[theme]` level to port from.
- source: browser (critique-pass-191, anon)

### [LOW] [anon] /themes — the four-word status-badge vocabulary (`stable list` / `growing` / `started <year>` / `updated <recency>`) carries no on-page legend distinguishing what each state means

- pass: 190 (commit faceb537)
- viewport: desktop
- category: comprehension
- observation: `ThemeStatus` (`src/lib/themes-format.ts`, `formatThemeStatus()`) renders one of four distinct lifecycle labels per list card across the `/themes` index and featured rail. The hero's existing gloss ("Every list here is editor-signed and stable — written once, revised when I change my mind, not vote-driven") only explains the `stable` state; a reader scanning cards that read `growing`, `started 2026`, or `updated this year` has no on-page cue for how those differ from `stable` or from each other. Distinct from the already-resolved community-trend `◆ HOLD` badge legend (pass 140, `CanonEraToolbar`'s `.cp-community-legend`) — that fix covers a different badge on a different surface.
- evidence: cards observed back-to-back: "11 SHOWS · 13 ENTRIES STABLE LIST", "16 SHOWS · 18 ENTRIES GROWING", "7 SHOWS · 13 ENTRIES STARTED 2026", plus "UPDATED THIS YEAR" variants elsewhere in the grid.
- suggested fix: Extend the existing `lists-hero-meta` gloss (`src/components/lists/ListsHero.tsx`) to name all four states in one sentence (e.g. "stable means settled, growing means still taking entries, started/updated mark when a list is new or was last touched"), mirroring the pattern already used for the community-trend legend.
- source: browser (critique-pass-190, anon)

### [LOW] [authed] /shows/below-deck — the show's own canon-ranking page "WHY THIS SLOT" boxes for ranks #01/#02 open with an identical sentence template back-to-back

- pass: 190 (commit faceb537)
- viewport: desktop
- category: voice
- observation: The `slot_argument` callouts for Below Deck's top two canon entries both open with the exact same clause shape — "The <Season> season is the <superlative claim>" — immediately followed by a feature list, back-to-back. This is the same sentence-template-reuse defect class already tracked for themed-list entries, now recurring on a show's own canon page rather than a themed list.
- evidence: #01: "The Bahamas season is the first time Below Deck ran at full capacity: confident production, friction across all three departments, and a location the cameras knew how to frame." #02: "The Tahiti season is the strongest mid-run Below Deck entry — seventeen episodes, cast friction across all..."
- suggested fix: Vary the opening clause of one of the two entries so adjacent ranks don't read from the identical template — argue #02's slot comparatively against #01 and #03 instead of restating the "season is the X" superlative shape. `content/shows/below-deck/canon.md`.
- source: browser (critique-pass-190, authed)

### [MED] [anon] /shows/bachelor/season/grant-ellis — the episode-count fact ("nine episodes") is restated across six fields, a second restatement defect on the same page distinct from the casting-precedent one

- pass: 189 (commit fa5bb4ef)
- viewport: desktop
- category: voice
- observation: Independent of the casting-precedent fact pair above, the season's nine-episode runtime is separately restated six times with only light rewording. This fact wasn't in scope of the fa5bb4ef fix (which addressed the casting-precedent fact only), so the same defect class is live on this page a second time, on a different fact, right now.
- evidence: lede: "Nine episodes, the shortest run in years"; `episodes_caption`: "Nine episodes — the fewest since 2008's season twelve."; `format_summary`: "Traditional format, nine-episode run"; body: "nine episodes keep the run tight"; `canon.md` line 101: "nine episodes is the tightest runway the modern era has allowed"; `watch_list` Ep 8 body: "Nine episodes keep the pacing brisk from open to finale."
- suggested fix: Keep `episodes_caption`'s "fewest since 2008" framing as the sole owner of the episode-count observation. Rewrite `format_summary`, the body's closing clause, `canon.md`'s "tightest runway" clause, and the Ep 8 `watch_list` closer to each state a different consequence of the short run (pacing of travel legs, cut frequency, etc.) instead of re-asserting "nine episodes" with a near-synonymous adjective. Content-only, `content/shows/bachelor/seasons/29-grant-ellis.md` + `content/shows/bachelor/canon.md`.
- source: browser (critique-pass-189, anon)

### [MED] [authed] /shows/love-is-blind/season/boston — canon.md's rationale paragraph re-derives the cast-size/format facts "the shape of the season" already owns, the same defect class just found on grant-ellis

- pass: 189 (commit fa5bb4ef)
- viewport: desktop
- category: voice
- observation: Same single-fact-owner drift class documented and fixed dozens of times elsewhere in the catalog (amazing-race/family-edition, shark-tank/season-17, bachelorette/jenn-tran, and others) — fresh and previously unfiled on this page. THE SHAPE OF THE SEASON already states the cast size and pod-to-altar format; WHERE IT SITS IN THE CANON restates both facts rather than arguing the canon-slot comparison.
- evidence: THE SHAPE: "thirty singles, pods, proposal, a first meeting, and a wedding sprint toward the altar." WHERE IT SITS IN THE CANON: "The thirty-person cast and standard pod-to-altar format mirror what the established era has been running since Seattle."
- suggested fix: Let THE SHAPE OF THE SEASON keep sole ownership of the cast-size/format facts. Rewrite WHERE IT SITS IN THE CANON to argue the comparative canon-slot case only (why this season sits where it does relative to Columbus/Charlotte/Denver, per the sentences that follow) without re-stating "thirty-person cast" / "pod-to-altar format." Content-only, `content/shows/love-is-blind/canon.md`.
- source: browser (critique-pass-189, authed)

### [LOW] [authed] /shows/love-is-blind/season/boston — "where it sits in the canon" references prior seasons by bare city name with no cue they're prior seasons of the same show

- pass: 189 (commit fa5bb4ef)
- viewport: desktop
- category: comprehension
- observation: The canon-placement paragraph leans on bare city names (Seattle, Columbus, Charlotte, Denver) as comparison points without identifying them as prior Love Is Blind seasons. A reader landing directly on this season page via search or a shared link has no cue that these are other seasons of the same show rather than unrelated references.
- evidence: "That's not enough to place it near Columbus's demonstrated bounce-back, but there's also no sign yet of the inconsistency that sank Charlotte or the subdued energy that defines Denver."
- suggested fix: Add a light in-line qualifier on first use (e.g., "Columbus's demonstrated bounce-back" → "the Columbus season's demonstrated bounce-back") or hyperlink each city name to its season page — gives a cold-landing reader the context without padding the prose. Content-only, `content/shows/love-is-blind/canon.md`.
- source: browser (critique-pass-189, authed)

### [LOW] [anon] /shows/bachelor/season/grant-ellis — meta description truncates mid-clause right before the em dash introducing the season's second precedent, reading as an unfinished thought

- pass: 187 (commit c8fc6b43)
- viewport: desktop
- category: seo
- observation: The rendered meta description cuts off with an ellipsis exactly where the source `lede` sentence continues into its second clause, so the search-result/social-preview snippet reads as abandoned mid-sentence rather than a complete thought.
- evidence: rendered description: "The franchise's second Black Bachelor takes the mansion in the fastest turnaround the show has staged…" — the source `lede` in `content/shows/bachelor/seasons/29-grant-ellis.md` continues "— cast the same year he appeared on the preceding Bachelorette season," which `clipToSeoBudget()` truncates before reaching.
- suggested fix: Either author a dedicated `meta_description`-equivalent field that's a complete standalone sentence within the ~160-char SEO budget, or adjust the lede's first clause to be independently complete so the clip point lands on a full thought. Content-only, one field.
- source: browser (critique-pass-187, anon)

### [LOW] [anon] /themes/every-season-strikes-a-different-bargain-with-lana — ranked entries carry a "→" link affordance but the two related-list cards below them don't, making it unclear at a glance that those cards are also clickable

- pass: 187 (commit c8fc6b43)
- viewport: desktop
- category: navigation
- observation: Every ranked entry (#01-#06) ends with a "→" signaling it's a link. The two cards under "MORE LISTS IN THIS VEIN" carry no equivalent cue in the rendered text, so the two navigation zones on the same page read inconsistently — one visibly clickable, one ambiguous.
- evidence: ranked entries render "...throws more at its own format than any run before it.\n→"; the related-list cards render their blurb text with no trailing → before the next card begins.
- suggested fix: Add the same "→" affordance to the related-list cards so both navigation zones on the page read consistently as clickable. Likely a shared component fix (wherever the related-list card markup lives) rather than a per-theme content change — check if other themed-list pages have the same gap before scoping as content-only vs. component-level.
- source: browser (critique-pass-187, anon)

### [LOW] [authed] /themes/every-season-strikes-a-different-bargain-with-lana — rank #1 entry's title and blurb both lean on the identical "final/finale season" framing back to back

- pass: 187 (commit c8fc6b43)
- viewport: desktop
- category: voice
- observation: Rank #1's title and blurb both open on the same framing word, landing twice in two consecutive lines of copy a reader takes in together.
- evidence: `content/themes/every-season-strikes-a-different-bargain-with-lana.md` rank 1 — `title: "The finale season stacks a mirror-image twist on top of everything else"`; blurb ends "...The final season throws more at its own format than any run before it."
- suggested fix: Drop "final/finale season" from one of the two lines so the blurb adds a new angle rather than restating the title's own framing. Content-only, one field.
- source: browser (critique-pass-187, authed)

### [MED] [anon] /themes/built-for-one-playing-as-a-team — roughly half the entries open with the identical "cast-count noun verb team-math" sentence shape, three of them back-to-back at the top

- pass: 186 (commit 383a5dab)
- viewport: desktop
- category: voice
- observation: Ranks #1-#3 — the first three entries a reader scrolls past — each open with the same "[cast-count] [cast noun] [become/face/travel-to-compete-as] [team noun]" sentence shape: "Ten solo survivalists become seven two-person teams...", "Nine rookie shops face nine veteran shops...", "Twenty-four home cooks travel to a new city to compete as twelve pairs...". Three more entries further down the list (#4, #5, #8) echo a looser version of the same shape ("Mentors and apprentices compete as linked teams...", "Three past champions each lead a six-artist team...", "Sixteen houseguests move in already coupled up..."). That's 6 of the list's 12 entries sharing one opening grammar, with the tightest three landing consecutively at the very top where a reader's template-detection is sharpest. The remaining 6 entries (#6, #7, #9-#12) each open differently, so this isn't full-catalog templating — it's concentrated at the list's most-read position.
- evidence: `content/themes/built-for-one-playing-as-a-team.md` entry blurbs, lines 21 ("Ten solo survivalists become seven two-person teams sharing the same isolation the format is built on..."), 27 ("Nine rookie shops face nine veteran shops in a tag-team elimination format..."), 33 ("Twenty-four home cooks travel to a new city to compete as twelve pairs throughout..."), 39 ("Mentors and apprentices compete as linked teams instead of lone entrants..."), 45 ("Three past champions each lead a six-artist team, facing off directly..."), 62 ("Sixteen houseguests move in already coupled up, filling a winter slot...").
- suggested fix: Rewrite entries #2 and #3 (the two directly following the list's own rank-#1 template-setter) to open on something other than a cast-count-plus-team-math clause — e.g. lead with the stakes or the structural consequence instead of the mechanic, the same technique already used site-wide to break up adjacent-entry template echoes (e.g. the pass-41 A-tier `card_tagline` fix, the pass-180 "last ... together" adjacency fix). Content-only, two `blurb` fields, no schema change. Spoiler discipline P0 intact — format-mechanics only, no outcome/elimination exposure on any of the six entries touched.
- source: browser (critique-pass-186, anon)

### [MED] [anon] /themes/someone-else-held-the-chair-for-a-while — adjacent ranks #2/#3 both lean on the identical "A judge's seat [gets/goes to] ... instead of ..." sentence template

- pass: 184 (commit 0a312b4a)
- viewport: desktop
- category: voice
- observation: Rank #2 (Drag Race All Stars S02) title reads "A judge's seat gets a season-long guest instead of a substitute for one week." Rank #3 (So You Think You Can Dance S08), rendered immediately after, title reads "A judge's seat goes to a rotating cast of guests instead of a successor." Both open with the identical subject ("A judge's seat") and the identical "[verb] ... instead of ..." contrast structure, back-to-back — the same recurring near-identical-adjacent-entry defect class this catalog has repeatedly flagged and fixed on other lists (e.g. pass-180's "last ... together" pair).
- evidence: `content/themes/someone-else-held-the-chair-for-a-while.md:22` (rank 2 title) and `:25` (rank 3 title), rendered back-to-back on the live page.
- suggested fix: Vary rank #3's opener so it doesn't restate "A judge's seat [verb] ... instead of ..." immediately after rank #2 uses the same shape — e.g. "So You Think You Can Dance leaves the third chair open all season rather than naming a successor." Content-only edit to one `title` field.
- source: browser (critique-pass-184, anon)

### [LOW] [anon] /themes — pillar index reuses the exact same sitewide OG image as the homepage instead of a dedicated one

- pass: 182 (commit f57a9b6b)
- viewport: desktop
- category: seo
- observation: Every nested themed-list page (e.g. `/themes/the-other-side-of-the-table`) has its own page-specific `opengraph-image` route, but the `/themes` pillar index itself falls back to the sitewide default — identical to the homepage's OG image. A link preview for the lists index is visually indistinguishable from a link preview for the homepage.
- evidence: home OG image resolves to `https://tiered.tv/opengraph-image`; `/themes` OG image resolves to the identical `https://tiered.tv/opengraph-image`; `/themes/the-other-side-of-the-table` OG image resolves to its own distinct `https://tiered.tv/themes/the-other-side-of-the-table/opengraph-image`.
- suggested fix: Add a dedicated `opengraph-image.tsx` route under `app/themes/` (e.g. "182 lists, ranked. no spoilers.") matching the pattern already used for individual list pages.
- source: browser (critique-pass-182, anon)

### [LOW] [authed] /shows/90-day-fiance/season/season-12 (and 24 other seasons across 4 shows) — document `<title>` triple-restates the season number/year via a `seasonDisplayTitle()` branch gap

- pass: 181 (commit cf805933)
- viewport: desktop
- category: seo
- observation: Document `<title>` stutters the season identifier three ways: numeral prefix, spelled-out label, and parenthetical year — all carrying the same temporal fact already present in the fact block's premiere date. `seasonDisplayTitle()` (`src/app/shows/[show]/season/[slug]/page.tsx:119-135`) has three guard branches that drop the redundant `S<N>` prefix (bare `Season N`, spelled-out `Season One`, and "title contains both show name and number"), but none fire when `season.title` is `"Season 12 (2026)"` — it doesn't match the bare-numeral regex exactly (trailing `(2026)` breaks the `===` check) and doesn't contain the show name, so it falls through to the unconditional `${show.name} S${season.number} — ${season.title}` template. The pass-68 fix that introduced the first guard branch explicitly scoped this exact shape out at the time ("titles carrying extra info... are out of scope and keep the prefix" — see the pass-68 Done entry), so this is a known, deliberately-deferred gap reaching its moment rather than a surprise regression.
- evidence: Live title: `90 Day Fiancé S12 — Season 12 (2026) — tiered.tv`. `grep -rn '^title: "Season [0-9]* (20[0-9][0-9])"' content/shows/*/seasons/*.md` returns 25 matching season files across 4 shows (90-day-fiance, love-island-us, too-hot-to-handle, traitors) — all render the identical three-way stutter.
- suggested fix: Extend `seasonDisplayTitle()`'s guard set with a fourth branch matching `/^Season \d+ \(\d{4}\)$/` (or `/^Season \d+ \(\d{4}\)$/i` to be safe) that drops the `S<N>` prefix for that form too, parallel to the existing bare-numeral and spelled-out branches. Single function, no visual change for titles that already carry extra non-year info (e.g. "Season 3: Redemption") — those still intentionally keep the prefix per the pass-68 scoping decision. Add unit test cases for the new branch plus a non-firing control (a title with extra info beyond the year).
- source: browser (critique-pass-181, authed, via Path A2 — reader sub-agent, cloud)

### [LOW] [anon] /themes/the-matching-experts-never-sit-still-for-long — adjacent ranks #7/#8 both lean on the identical "last season ... together" construction

- pass: 180 (commit 9999e538)
- viewport: desktop
- category: voice
- observation: Rank #7 (Atlanta, S03) headline reads "The founding four run their last season together," closing with "...the last season before Miami rebuilds the table around a single holdover." Rank #8 (Philadelphia, S08), rendered immediately after, headline reads "A second straight hold turns out to be the panel's last together," closing with "...this is the last season this exact panel sits at the table together." Two consecutive entries landing on the same "last ... together" word pair in both headline and closing line reads as the editorial voice repeating itself rather than varying the framing — the recurring near-verbatim-phrase defect class this catalog has flagged and fixed many times before on other lists/shows.
- evidence: `content/themes/the-matching-experts-never-sit-still-for-long.md:56-57` (rank 7) and `:62-63` (rank 8), rendered back-to-back on the live page.
- suggested fix: Vary rank #8's closer so it doesn't restate "last ... together" right after rank #7 uses the same pairing — e.g. "this panel never sits at this table again" or similar. Content-only edit to one blurb field.
- source: browser (critique-pass-180, anon)

### [MED] [anon] /shows/big-brother/season/time-trip — the "1,000th episode" milestone fact is restated near-verbatim 5 times across the page

- pass: 178 (commit aeccb6ff)
- viewport: desktop
- category: voice
- observation: The franchise's-1,000th-episode fact appears in five distinct fields on the same page, each near-verbatim: the `premiere_caption` meta ("CBS · the franchise's 1,000th episode aired mid-season"), the `pull`/THE TAKE quote ("lands its milestone episode in the middle of a season built to look backward on purpose"), the `eyebrow` ("the franchise's 1,000th episode"), the `watch_list` mid-season entry (episode_label "Mid-season · the 1,000th episode" + body "Big Brother airs the first 1,000th episode of any US primetime series mid-run"), and the season body text ("a mid-season milestone in the show's 1,000th [episode]"). Same single-fact-owner-drift defect class fixed repeatedly elsewhere in the catalog (ink-master, hells-kitchen, 90-day-fiance S12, survivor-51, amazing-race Family Edition), fresh here on a page filed this same tick.
- evidence: `content/shows/big-brother/seasons/28-time-trip.md` — `eyebrow` (line 10), `pull` (line 12), `premiere_caption` (line 18), `watch_list` episode_label + body (lines 30-31), body text (line 41) all carry the "1,000th episode" fact.
- suggested fix: Let one field own the fact in full — the `watch_list` mid-season entry is the natural owner since it's the most specific (names it as a first for any US primetime series). Trim the `eyebrow`, `pull`, `premiere_caption`, and body text to reference the milestone obliquely (e.g. "landed mid-season," "arrives at a real production milestone") rather than re-deriving the "1,000th episode" phrase each time. Content-only, `content/shows/big-brother/seasons/28-time-trip.md`.
- source: browser (critique-pass-178, anon)
- reconfirmed pass 184 (commit 0a312b4a): still open, and the same page carries a second, independent instance of the identical defect class — the construction "built to look backward" (not "1,000th episode" this time) recurs near-verbatim in `pull` (line 12, "...a season built to look backward on purpose"), the `watch_list` mid-season entry body (line 31, "...a season already built to look backward"), and the closing body sentence (line 43, "...another summer built to look backward on purpose"). Same root cause (the page over-derives its own theme across fields), different phrase. The existing suggested fix's "let one field own the fact" principle covers this too — worth widening the fix's scope to also vary the "built to look backward" closer in two of its three occurrences, not just the 1,000th-episode phrase, while the file is being edited anyway.

### [MED] [anon] /shows/amazing-race/season/family-edition — season body and canon.md rationale are a near word-for-word duplicate paragraph, rendered twice on the same page

- pass: 177 (commit 85ef95ec)
- viewport: desktop
- category: voice
- observation: Same defect class documented and fixed dozens of times elsewhere in the catalog (season-body paragraph vs. `canon.md` rationale paraphrase), fresh and previously unfiled on this page. Here it's unusually blatant: the middle two sentences are copied verbatim, not just paraphrased, with only bookend clauses differing.
- evidence: Season body (`content/shows/amazing-race/seasons/08-family-edition.md`): "Ten teams of four — parents with their kids — ran an eleven-leg route that stayed almost entirely within the continental US, with short detours into Mexico, Costa Rica, and Canada. The four-person format crowded the vans and slowed the airport-to-airport rhythm the audience had come to expect. Phil Keoghan hosts with care. The experiment never returned." `canon.md` ("## 8. Family Edition"): "...Ten teams of four — parents with their kids — ran an eleven-leg route that stayed almost entirely within the continental US, with short detours into Mexico, Costa Rica, and Canada. The four-person teams crowded the vans and slowed the airport-to-airport rhythm the audience had come to expect, and the domestic route gave up the geographic argument the show relies on. Phil Keoghan hosts with care. The canon places it thirteenth because the experiment never returned..." Both render on the live page: the first under the H1 lede, the second under "WHERE IT SITS IN THE CANON" a few hundred pixels below.
- suggested fix: Keep the season body as the sole owner of the route/format-crowding/host facts. Rewrite `canon.md`'s "## 8. Family Edition" rationale to argue the #13 canon slot comparatively (why it sits below Season 9's "reset" — which `canon.md` itself already frames as snapping back from "the Family Edition experiment" — and above/below its other low-canon neighbors) instead of re-deriving the same route/crowding sentence. Content-only, `content/shows/amazing-race/canon.md`.
- source: browser (critique-pass-177, anon)
- resolved (2026-10-01, cloud march tick, content-gap redirect — `plan/CADENCE.md` gap table 37/37 starred confirmed-but-unaired, Rule 3 already drained two extends earlier today per `plan/AUDIT.md` row 31's progress log, so this tick redirected to the oldest actionable CRITIQUE finding instead of re-running an exhaustive Rule 3 search). Rewrote the rationale to argue the #13 slot comparatively against its immediate canon neighbors (#12 Season 12, #14 Unfinished Business) instead of re-deriving the season body's route/crowding/host facts — zero phrase overlap with the season body now, 118 words (schema floor 80-120). Commit 53485113.

### [MED] [anon] /shows/survivor/season/survivor-51 — two headline facts each restated near-verbatim 3-5 times across the page

- pass: 176 (commit 1517c887)
- viewport: desktop
- category: voice
- observation: The same single-fact-owner drift class fixed dozens of times elsewhere in the catalog appears fresh on Survivor 51, previously unfiled for this page. The premiere's "seven twists from six past seasons plus three new ones" stat is restated near-verbatim in "THE TAKE," "THE SHAPE OF THE SEASON," and "WHERE IT SITS IN THE CANON." Separately, "first odd-numbered cast since 2007" is restated five times: the lede, the CAST SIZE meta field, "THE SHAPE OF THE SEASON," "WHERE IT SITS IN THE CANON," and the EP1 "ODD CAST MATH" watch-for entry.
- evidence: THE TAKE: "Probst has described the two-hour premiere alone as stacking seven twists borrowed from six past seasons with three brand-new ones." THE SHAPE OF THE SEASON (same page): "Probst has described the two-hour premiere alone as stacking seven twists from six past seasons with three brand-new ones." WHERE IT SITS IN THE CANON (same page): "...the two-hour premiere alone reportedly pulled from six prior seasons before adding three new wrinkles." The "first odd-numbered cast since 2007" clause recurs across the lede, CAST SIZE meta, and both body sections plus the EP1 watch-for entry.
- suggested fix: Let "THE SHAPE OF THE SEASON" own both the premiere-twist-count fact and the odd-cast fact in full; rewrite "THE TAKE" and "WHERE IT SITS IN THE CANON" to reference either fact obliquely (or pivot to a distinct angle — e.g. what the twist-density does to early strategy, or how the odd cast size affects the merge math) rather than re-deriving the same numbers. Content-only, `content/shows/survivor/seasons/51-survivor-51.md` + `content/shows/survivor/canon.md`.
- source: browser (critique-pass-176, anon)

### [MED] [anon] /themes — the 182-entry "All lists" catalog renders list titles as `<span>`, not headings, so screen-reader users can only heading-jump to the 3 featured cards

- pass: 175 (commit bbef2177)
- viewport: desktop
- category: a11y
- observation: `/themes`' "Featured this month" section renders its 3 cards' titles as `<h3>{theme.title}</h3>` (`src/components/lists/FeaturedCard.tsx:64`), but the "All lists" catalog below renders all 182 entries' titles as `<span className="list-row-title">{theme.title}</span>` (`src/components/lists/ListRow.tsx:39`). A screen-reader user navigating by heading can reach the 3 featured lists but has no heading-level way to jump to any of the other 179 — they'd have to read the entire flat text stream sequentially. `/shows` doesn't share this gap: all 68 tier tiles correctly use `<h3 className="show-tile-name">` (`src/components/home/ShowTile.tsx:45`, `src/components/shows/ShowsTile.tsx:67`), so this is an isolated `/themes`-template regression, not a site-wide convention.
- evidence: `src/components/lists/ListRow.tsx:39` — `<span className="list-row-title">{theme.title}</span>`; `src/components/lists/FeaturedCard.tsx:64` — `<h3>{theme.title}</h3>`; `src/components/lists/ListsAllSection.tsx:37,57` — the "All lists" `<h2>` section wraps `<ListRow>` for every catalog entry.
- suggested fix: Change `ListRow`'s `list-row-title` element from `<span>` to a heading tag (`<h3>` or `<h4>`, matching the section's `<h2>` nesting) so all 182 entries become heading-navigable, matching the `/shows` tile pattern. Styling can stay identical via the existing `.list-row-title` class.
- source: browser (critique-pass-175, anon)

### [LOW] [anon] /shows/90-day-fiance/season/season-12 — the "Where it sits in the canon" paragraph breaks the site's plain-sentence voice with a clause-stacked, metaphor-heavy sentence

- pass: 175 (commit bbef2177)
- viewport: desktop
- category: voice
- observation: The canon-fit paragraph on the freshly-filed Season 12 page departs from bearings' "confident, warm, plain-spoken... plain sentences over clever ones" mandate — one 33-word sentence stacks two subordinate clauses around a sports metaphor, following a rhetorical question two sentences earlier.
- evidence: "does the format still work without any returning or crossover couples to lean on?" ... "That's not a structural first in the way the throuple casting or the seven-couple ensemble were, but reversing a six-season trend on purpose is a real editorial swing, not a coast." — `content/shows/90-day-fiance/canon.md`, Season 12 entry.
- suggested fix: Split into two plain declarative sentences; drop the "editorial swing, not a coast" metaphor and the rhetorical question, and state the comparison to the throuple/seven-couple firsts directly.
- source: web-fetch (critique-pass-175, anon)
- resolved (2026-10-04, cloud march tick, content-gap redirect — standing season-fill row stalled on Rule 2 and Rule 3 both exhausted for the day, per `plan/AUDIT.md` row 31's progress log). Rewrote the rationale: dropped the rhetorical question and the clause-stacked sports-metaphor sentence, split into two plain declaratives that compare directly against the throuple casting and seven-couple ensemble firsts. 106 words (floor 80-120). Commit d3fc2415.

### [LOW] [anon] /shows/90-day-fiance/season/season-12 (mobile) — the "no returning couples" fact is restated near-verbatim across three consecutive page sections

- pass: 175 (commit bbef2177)
- viewport: mobile
- category: voice
- observation: The freshly-filed Season 12 page shows the same single-fact-owner drift class documented repeatedly elsewhere (most recently pass-174's DWTS S35 / Traitors New Blood finding, itself following dozens of prior instances), but spanning three distinct on-page blocks rather than two: "THE TAKE" pull-quote, the "THE SHAPE OF THE SEASON" heading, and that section's own body sentence all restate "no returning/crossover couples" with only light rewording before any new information appears.
- evidence: "01 THE TAKE — No comeback couples to lean on, for the first time in years. Seven strangers-to-the-audience couples, the comeback device set aside for one season." followed immediately by "02 THE SHAPE OF THE SEASON — Seven couples, zero returning faces. Season twelve resets the flagship to a fully new cast: seven couples, none returning or crossing over from a prior season..." — all three clauses restate the identical fact.
- suggested fix: Let "THE TAKE" carry the single fact alone; open "THE SHAPE OF THE SEASON" with a different angle (episode count, premiere timing, or the Tell All structure) before circling back to cast-freshness. This is the fourth+ instance of this defect class this month — pass-174 already floated a systemic fix (a `content-check` invariant flagging the same clause repeated ≥4 times across a season's editorial fields); worth promoting from "consider" to "do" if a fifth instance appears.
- source: browser (critique-pass-175, authed)
- resolved (2026-10-04, cloud march tick, content-gap redirect — same tick as the adjacent pass-175 canon.md fix above). Gave `shape_h2` + the body's opening sentence their own angle (episode count + Tell All structure — "Eighteen episodes, closing with a three-part Tell All in September 2026") instead of restating "zero returning faces," which `take_h2`/`pull` already own. Body circles back to the cast-freshness fact in its second sentence, matching the convention `take_h2`/`pull` already use for their owned fact. Commit d3fc2415.

### [MED] [authed] /themes/the-clock-had-to-make-room, /themes/new-network-same-rulebook — the save button reads "Save (this device)" even for a signed-in reader, with no indication the save is (or isn't) tied to the account (bumped LOW → MED at pass 192: second occurrence, confirmed systemic across themed lists)

- pass: 175 (commit bbef2177); reconfirmed pass 192 (cloud march)
- viewport: desktop
- category: comprehension
- observation: The themed-list save affordance is labeled "Save (this device)" even when the visitor is signed in (`@e2e` confirmed in header chrome). For an authenticated reader this reads as a downgrade — the copy gives no indication the save could instead follow the account, so a signed-in reader has no reason to expect (or not expect) it to persist across devices. Pass 192 reconfirmed the identical copy on a second, unrelated themed list, confirming this is the shared list-save component's behavior rather than a one-off.
- evidence: `<button aria-label="Save 90 Day Fiancé: the clock had to make room" data-testid="list-save" data-saved="false">Save (this device)</button>` — rendered verbatim on the request made with the authenticated `__session` cookie. Pass 192: `/themes/new-network-same-rulebook` rendered "ENTRIES 13 UNIQUE SHOWS 7 CURATED BY tiered.tv editor LAST REVISED July 2026 SAVE (THIS DEVICE) SHARE" directly below header chrome showing `@e2e`.
- suggested fix: For authenticated sessions, either persist saves to the account and change the label to "Save," or keep device-local saves but note in copy/tooltip that signing in doesn't change that — so it reads as a deliberate choice, not an oversight.
- source: web-fetch (critique-pass-175, authed); browser (critique-pass-192, authed)

### [MED] [anon] /themes/[theme] — meta descriptions are never passed through `clipToSeoBudget()`, so 168 of 182 themed-list pages ship a search-snippet description over the ~160-char budget

- pass: 174 (commit 576769c1)
- viewport: desktop
- category: seo
- observation: `src/app/(default)/themes/[theme]/page.tsx:39` passes `theme.description` straight into `buildMetadata()` with no clipping call. `buildMetadata()` itself (`src/lib/seo.ts:161-176`) never clips either — it assumes the caller already budgeted the string. The two show/season page families both call `clipToSeoBudget(lede)` before `buildMetadata()` (confirmed: `grep -rl clipToSeoBudget src/app` returns only `shows/[show]/page.tsx` and `shows/[show]/season/[slug]/page.tsx`), but the themes page family never does. A corpus sweep of every `content/themes/*.md` `description` field found 168 of 182 (92%) exceed 160 characters — e.g. `built-for-the-drop.md`'s description is 244 chars, `a-dating-experiment-still-writing-its-own-rulebook.md` is 279 chars. This isn't a one-off content miss; it's a missing call in the page's metadata builder, so essentially the entire themed-list catalog under-serves search-result snippets (Google truncates around ~155-160 chars, landing mid-sentence on most theme pages).
- evidence: `src/app/(default)/themes/[theme]/page.tsx:37-40` — `return buildMetadata({ title: ..., description: theme.description, ... })`, no `clipToSeoBudget()` call anywhere in the file. Corpus check: `for f in content/themes/*.md; do desc=$(grep -m1 "^description:" "$f" | sed 's/^description: *//'); echo ${#desc}; done` → 168/182 lengths exceed 160.
- suggested fix: Wrap the `description` argument at `themes/[theme]/page.tsx:39` (and the `/themes` index page's own `buildMetadata()` call, if its description is also content-authored) in `clipToSeoBudget(theme.description)`, mirroring the show/season page precedent. Content-only field, no schema change — the full `description` still renders in the page body; only the meta-tag argument changes.
- source: browser (critique-pass-174, anon)

### [MED] [anon] /shows/dancing-with-the-stars/season/fall-2026, /shows/traitors/season/new-blood — each freshly-filed season's single headline fact is restated near-verbatim 5-6 times across the page

- pass: 174 (commit 576769c1)
- viewport: desktop
- category: voice
- observation: Both seasons the 2026-09-28 CADENCE drain just filed independently show the same defect: a single headline fact is restated with only light rewording across the eyebrow, lede, a meta-panel field, and two body sections, before any new information appears. On DWTS S35 the fact is "ties Seasons 9/31 for largest cast at 16 couples" (eyebrow, lede, FORMAT meta, CAST SIZE meta, "The shape of the season," "Where it sits in the canon" — six near-identical restatements). On Traitors S5 "New Blood" the fact is "first all-civilian cast, no alumni/celebrities" (eyebrow, lede, FORMAT meta, meta subtext, "The shape of the season," "Where it sits in the canon" — five near-identical restatements). This is the same single-fact-owner drift class fixed repeatedly elsewhere in the catalog (most recently pass-173's Shark Tank S17 finding), but its appearance on both same-day season drains suggests the season-fill drafting pattern itself over-anchors on one differentiator fact rather than a page-specific miss.
- evidence: DWTS S35 — eyebrow "A RECORD-TYING 16-COUPLE CAST"; lede "ties the series record for largest cast — sixteen celebrity-professional pairs"; FORMAT meta "Ties Seasons 9 and 31 for the largest cast in series history"; CAST SIZE meta "Ties seasons nine and thirty-one for the largest field ever fielded"; SHAPE section "tying the record held by seasons nine and thirty-one"; WHERE IT SITS section "tying seasons nine and thirty-one for the largest cast the format has assembled." Traitors New Blood — eyebrow "THE FRANCHISE'S FIRST ALL-CIVILIAN CAST"; lede "swaps its celebrity-and-alumni model for its first all-civilian cast"; FORMAT meta "All-civilian cast · broadcast NBC premiere" / "First season without a single reality-TV alum or celebrity"; SHAPE section "its first all-civilian cast, no reality alumni or celebrities anywhere in the mix"; WHERE IT SITS section "The cast goes all-civilian for the first time in the franchise's history — no reality alumni, no celebrities."
- suggested fix: Content-curator pass on both season files (`content/shows/dancing-with-the-stars/seasons/35-fall-2026.md`, `content/shows/traitors/seasons/05-new-blood.md`): keep the lede as the sole owner of the raw fact, and rewrite the meta-panel captions + one of the two body sections (SHAPE or WHERE IT SITS) to argue a distinct angle instead of re-deriving the same comparison — e.g. DWTS's "Where it sits in the canon" could argue the provisional rank against neighboring seasons rather than restate the cast-size record a sixth time; Traitors's meta subtext could point at the network-pivot angle (Peacock-exclusive → NBC/Peacock) instead of repeating "all-civilian." If this recurs on the next season-fill drain too, consider a `content-check` invariant flagging the same clause repeated ≥4 times across a season's editorial fields, mirroring the existing theme-level verb-stem/phrase-repetition checks.
- source: browser (critique-pass-174, anon)
- confirmed still open (2026-10-07, critique pass 183, anon): both pages still exhibit the drift, and it's broader than originally scoped — DWTS S35 also restates the Olympic/Paralympic-champion pairing + pregnant-pro-dancer facts near-verbatim 3 times (lede, "Shape of the Season," "Where it Sits in the Canon") beyond the cast-size-record fact already filed, and Traitors New Blood also duplicates its "80,000-plus applicants" + "first broadcast-NBC season" sentence verbatim between the lede and "Shape of the Season" beyond the all-civilian-cast fact already filed. Same root cause (season-fill drafting over-anchors on headline facts across every editorial field) — not filing as separate rows since the suggested fix (a full content-curator rewrite pass on both files) already covers these too. Strengthens the case for the suggested `content-check` repeated-clause invariant, since two independent facts per page are now confirmed drifting, not one.

### [MED] [authed] /shows/shark-tank/season/season-17 — two headline facts restated near-verbatim across at least 8 fields spanning the season file and canon.md

- pass: 173 (commit c95dc753)
- viewport: desktop
- category: voice
- observation: Season 17's two headline facts — the Wednesday timeslot move and Daniel Lubetzky becoming a full-time shark — are restated with only light rewording across `lede`, `pull`, `take_h2`, `format_caption`, `cast_size_caption`, and the first `watch_list` entry in `content/shows/shark-tank/seasons/17-season-17.md`, and again in canon.md's `tag`, `slot_argument`, and prose paragraph for the same season. A reader scrolling top to bottom (or reading the season page then clicking through to canon) encounters the identical two sentences reworded seven or eight times before hitting any new information — the same single-fact-owner drift class fixed dozens of times elsewhere in the catalog (traitors/ardross-2026, below-deck-mediterranean/dubrovnik-ii, alone/arctic-ii, and others).
- evidence: `lede`: "Daniel Lubetzky sits as a full-time shark for the first time, while Mark Cuban isn't part of the rotation" / `pull`: "A new night, a new full-time shark, and the loudest guest lineup yet" / `format_caption`: "A new timeslot and a new full-time seat at the table" / `cast_size_caption`: "Daniel Lubetzky's first season as a full-time shark" / `watch_list[1].body`: "Watch Daniel Lubetzky settle into a permanent seat after seasons as a recurring guest" / canon.md `tag`: "The new panel settles in — Lubetzky's first full season, a new night, and the loudest guest lineup yet" / canon.md `slot_argument`: "A timeslot move to Wednesday, a newly full-time shark, and a guest rotation pulling louder names than any prior season" — all restate the identical two facts.
- suggested fix: Leave `lede` (season file) as the sole owner of the raw facts. Rewrite `pull`, `take_h2`, `format_caption`, and `cast_size_caption` to each argue a distinct angle (e.g. what the new night does to the show's pacing/ratings context, what the guest-chair trend signals structurally) rather than re-deriving timeslot/Lubetzky. Rewrite canon.md's `tag`/`slot_argument`/prose to argue the #9 canon-slot comparison against neighboring seasons (per the established pattern — see the Done section's near-verbatim-restatement fixes) instead of restating the same two facts a third and fourth time.
- source: browser (critique-pass-173, authed)

### [MED] [anon] /shows/dragrace/season/season-18 — the meta-description word-boundary fallback lands on a dangling adjective ("full") with no noun

- pass: 171 (commit e9de6844)
- viewport: desktop
- category: seo
- observation: The season's `<meta name="description">` is generated from `lede` via `clipToSeoBudget()` with no `meta_description` override authored. The 174-char lede runs past the 159-char budget; the only comma in range (after "record,") sits before the 60%-of-budget `minCut` threshold so the clause-boundary branch correctly declines it, and the function falls through to the raw word-boundary fallback — which lands on "full," an adjective with no noun, one word before the sentence's actual payoff ("eliminated-cast tournament"). Rendered: "...trades the usual top-two lip sync for a full…". This is the same defect class already fixed twice for other trigger words (pass-79's trailing stop-words denylist, pass-136's trailing-ordinal trim) but "full" is in neither list, so the fallback still produces a dangling modifier here.
- evidence: Reproduced directly against the current `clipToSeoBudget()` implementation (`src/lib/seo.ts:88-120`) using the exact lede from `content/shows/dragrace/seasons/18-season-18.md:12` — confirmed the clause-boundary comma (index 79) falls short of `minCut` (95), so the word-boundary fallback fires and returns `"...for a full…"` verbatim, matching the live rendered meta tag.
- suggested fix: Content-level fix is simplest and matches how most instances of this defect class have been closed (rewrite `lede` in `content/shows/dragrace/seasons/18-season-18.md` so the sentence's payoff clause lands earlier, or add a `meta_description` override via the existing `descriptionFor()` escape hatch — see the-voice's `29-the-finale.md` precedent). If this keeps recurring on fresh trigger words, the more systemic fix is teaching the word-boundary fallback to also reject a cut landing on a bare adjective immediately preceding the window's true end (harder to generalize safely than the stop-word/ordinal lists — recommend content-level fix first).
- source: web-fetch (critique-pass-171, anon)

### [MED] [authed] vote-pair (confirmed on /shows/the-voice/season/the-finale and /shows/dragrace/season/season-18) — the vote count has no `aria-live` region, so a screen-reader user gets no announcement after casting a vote

- pass: 171 (commit e9de6844)
- viewport: desktop
- category: a11y
- observation: The vote-pair component's vote-state cap and vote-count elements carry no `aria-live` attribute anywhere in their markup. A sighted user casting a vote sees the count update and a delta-animation flash; a screen-reader user gets no announcement that the vote registered, what the new count is, or that the state cap changed from "you haven't voted yet."
- evidence: Rendered DOM on `/shows/the-voice/season/the-finale`: `<div class="vote-state-cap" data-vote-state="none">you haven't voted yet</div>` and `<div class="vote-count"><span class="vote-num" data-testid="vote-count">0</span><span class="vote-label">votes so far</span></div>` — zero occurrences of `aria-live` anywhere in the page source. Same absence confirmed on `/shows/dragrace/season/season-18`, so this is a shared-component gap, not a page-specific one.
- suggested fix: Add `aria-live="polite"` to the vote-count/vote-state-cap wrapper in the shared `VotePair` component (`src/components/composition/VotePair.tsx`) so the count and state-cap text update is announced after a click. Component-only, no visual change.
- source: web-fetch (critique-pass-171, authed)
- issue: #818
- RESOLVED (2026-09-26, cloud march tick, commit 0ff3655d): added `aria-live="polite"` to the shared `vote-pair-stack` wrapper in `VotePair.tsx` so both the state cap and the count are announced after a vote — component-only, no visual change. Verify gate green: fast gate (199 test files/3698 unit tests, content:check ok), build clean (1520 static pages), e2e 4969/4969 passed (31.8m).

### [MED] [authed] /mod — the access-denied copy names the internal auth vendor and admin console to end users

- pass: 170 (commit 7d6424d1)
- viewport: desktop
- category: voice
- observation: A signed-in reader without the moderation role sees copy that leaks an implementation detail — the name of the auth vendor's admin console — instead of a plain-spoken instruction. Breaks the "knowledgeable peer" voice, which never surfaces vendor/tooling names to readers.
- evidence: `src/app/(default)/mod/page.tsx:72` renders "Your account is signed in but doesn't have the moderation role. If you should have access, ask the admin to grant the mod role in the Auth0 dashboard."
- suggested fix: Drop the vendor name and console reference — "Ask a tiered.tv admin to add moderator access to your account."
- source: browser (critique-pass-170, authed)
- issue: #816
- RESOLVED (2026-09-25, cloud march tick, commit b72e97f2): rewrote the access-denied copy from "ask the admin to grant the mod role in the Auth0 dashboard" to "ask a tiered.tv admin to add mod access to your account" — drops the vendor name and console reference entirely, same instruction. Content-only, one file. Verify gate green: fast gate (199 test files/3693 unit tests, content:check ok), build clean (1519 static pages), e2e 4898/4898 passed (32.4m).

### [HIGH] [anon] /shows/top-chef/season/carolinas, /shows/bachelor/season/grant-ellis, /shows/survivor/season/heroes-vs-villains — the near-zero-vote community block reads as an abandoned feature long after the season aired (bumped MED → HIGH at pass 209: third occurrence, third flagship show, oldest season yet)

- pass: 170 (commit 7d6424d1); reconfirmed + extended pass 187 (commit c8fc6b43); reconfirmed + extended pass 209 (walk 2026-11-20T09-17-29-739Z)
- viewport: desktop
- category: comprehension
- observation: Top Chef Carolinas premiered 2026-03-09 (roughly six months before pass 170) yet its community vote block still reads "0 / BE THE FIRST TO VOTE," which sits oddly against the homepage's framing of community rank as "live, restless, real numbers per season." Pass 187 found the identical shape on a second flagship show: Bachelor Season 29 ("Grant Ellis," aired winter 2025, well over a year before this pass). Pass 209's scripted walk found a third instance on a season this canon treats as the flagship's best entry: Survivor "Heroes vs. Villains" (Editor's Canon #02 of 51, aired 2010) renders "1 VOTE SO FAR" — a single-digit count on the single most-promoted season on the site, sixteen years after it aired. Three independent instances across three separate flagship franchises, worsening rather than improving, is strong enough signal that this isn't a one-off stale page — it's a systemic gap in how community vote counts get seeded (or how the near-empty state reads) for any back-catalog season, including the ones the site itself links to most.
- evidence: Top Chef Carolinas rendered vote block: "0 / BE THE FIRST TO VOTE / one vote per reader; change your mind within 72h. community rank updates weekly." Bachelor Grant Ellis rendered vote block: "Does this belong in the community top 10? CAST A VOTE COUNTS MORE ONCE YOU SIGN IN 0 BE THE FIRST TO VOTE." Heroes vs. Villains vote block (`url--desktop--shows-survivor-season-heroes-vs-villains.png`, walk `2026-11-20T09-17-29-739Z`): "Does this belong in the community top 10?" directly above a counter reading "1" labeled "VOTE SO FAR." Homepage lede: "One you vote — live, restless, real numbers per season."
- suggested fix: Content/product question, not a code bug per se — either seed early community votes before a season page ships, or soften the empty-state copy specifically for seasons that have been live for months/years so "be the first"/a bare single-digit count doesn't read as stale or abandoned on well-aged, heavily-promoted pages. Flagging for iterate/editorial judgment rather than prescribing the fix. Three instances now, including the site's own most-featured season — worth prioritizing a systemic empty-state copy change (e.g. age-aware qualitative framing past some threshold, or suppressing the raw counter below a minimum sample size) over per-page patches.
- source: browser (critique-pass-170, anon; critique-pass-187, anon); walk (critique-pass-209, anon)

### [MED] [anon] /shows/survivor/season/survivor-50 — the "fiftieth season" milestone fact is restated near-verbatim four times on one page

- pass: 169 (commit 5cb1805c)
- viewport: desktop
- category: voice
- observation: The fact that this is Probst's/the show's fiftieth season is restated four separate times: the HOST meta tile, the season body paragraph, and twice in the canon rationale block (`slot_argument` and the prose paragraph below it).
- evidence: `content/shows/survivor/seasons/50-survivor-50.md` `host_caption`: "fiftieth season at the helm"; body: "Probst hosts his fiftieth season on the islands." `content/shows/survivor/canon.md` "## 50. Survivor 50" `slot_argument`: "The fiftieth season closes the show's first quarter-century..."; body: "The fiftieth season ran through spring 2026 on the same 26-day format..." All four render on the single `/shows/survivor/season/survivor-50` page.
- suggested fix: Let the HOST tile own the "fiftieth season" fact alone. Rewrite the season body's closing sentence to describe what the milestone does to the format rather than restating "fiftieth season." In canon.md, collapse `slot_argument` and the body paragraph into one argument — `slot_argument` is now fully redundant with the body's own point. Content-only, two files.
- source: browser (critique-pass-169, anon)
- RESOLVED (2026-09-24, cloud march tick, commit aa8d97f0): `host_caption` is now the sole owner of the "fiftieth season" fact. Rewrote the season body's closing sentence to a new angle (Probst as the only person who has personally clocked every cast era being merged into this season) instead of restating the milestone. In canon.md, dropped the `slot_argument`'s "fiftieth season closes the show's first quarter-century" clause (now argues purely from the freshly-aired-season-holds-provisionally logic) and swapped the body's "The fiftieth season ran..." / "Fiftieth is a placeholder..." restatements for "This season ran..." / "The round number is a placeholder...". Content-only, two files, no canon rank or CADENCE change.

### [MED] [anon] /shows/survivor/season/survivor-50 — the vote-button aria-labels duplicate the show name when a season's title already starts with the show name

- pass: 169 (commit 5cb1805c)
- viewport: desktop
- category: a11y
- observation: The three vote-button aria-labels read "Vote on Survivor Survivor 50", "Vote up Survivor Survivor 50", "Vote down Survivor Survivor 50" — the show name doubled, because the label template concatenates "Survivor" with the season title "Survivor 50" verbatim. Confirmed this is title-dependent, not universal: the same component on `/shows/survivor/season/heroes-vs-villains` correctly renders "Vote up Survivor Heroes vs. Villains" with no duplication, since that season's title doesn't start with the show name.
- evidence: raw HTML on `/shows/survivor/season/survivor-50`: `aria-label="Vote on Survivor Survivor 50"`, `aria-label="Vote up Survivor Survivor 50"`, `aria-label="Vote down Survivor Survivor 50"`.
- suggested fix: In the vote-button aria-label template, detect (or omit) the show-name prefix when the season title already starts with it, so numbered-title seasons (any `<Show> <N>` pattern) don't double the show name. Likely affects other numbered-season pages beyond Survivor 50 — worth a repo-wide grep for season titles that start with their own show name.
- source: browser (critique-pass-169, anon)

### [MED] [authed] /shows/survivor/season/heroes-vs-villains — the season H1's accessible name loses the word boundary across a forced `<br/>` line break

- pass: 169 (commit 5cb1805c)
- viewport: desktop
- category: a11y
- observation: `display_title: "Heroes <em>vs.</em><br/>Villains"` renders with no space adjacent to the `<br/>`, so `document.querySelector('h1').textContent` reads "Heroes vs.Villains" with no space — a screen reader announces it as one run-on token instead of "Heroes vs. Villains."
- evidence: `content/shows/survivor/seasons/20-heroes-vs-villains.md` line 5: `display_title: "Heroes <em>vs.</em><br/>Villains"`; component: `src/components/composition/SeasonHero.tsx` renders the title tokens with no space token adjacent to the literal `<br />`.
- suggested fix: In `SeasonHero.tsx`, ensure a space is preserved across the `<br/>` boundary in the accessible name (either insert a literal space token when rendering, or require `display_title` authors to leave a trailing space before `<br/>`). Shared component — any show/season using `<br/>` in `display_title` likely has the same defect; worth a repo-wide check after the fix.
- source: browser (critique-pass-169, authed)

### [MED] [authed] /shows/survivor/season/heroes-vs-villains — the "twenty returnees, two tribes" cast fact is restated near-verbatim four times on one page

- pass: 169 (commit 5cb1805c)
- viewport: desktop
- category: voice
- observation: The fact that twenty returning players split into a heroes tribe and a villains tribe is restated four separate times: the FORMAT meta field, the CAST SIZE meta field, the opening line of "THE TAKE," and the opening line of "WHERE IT SITS IN THE CANON."
- evidence: FORMAT: "Returnees · 2 tribes / all-veteran cast"; CAST SIZE: "20 players / 10 heroes, 10 villains"; THE TAKE: "Twenty returnees split into a heroes tribe and a villains tribe, filmed on the Samoan coast..."; WHERE IT SITS: "Twenty returning players, two clean tribal premises, a decade of accumulated context..." — all on `/shows/survivor/season/heroes-vs-villains`.
- suggested fix: Keep the fact once in the meta strip (FORMAT/CAST SIZE). Rewrite "THE TAKE" and "WHERE IT SITS" to build on it rather than re-deriving it — "WHERE IT SITS" in particular should open on canon-placement reasoning, not repeat the tribe/headcount. Content-only, one file.
- source: browser (critique-pass-169, authed)
- RESOLVED (2026-09-24, cloud march tick, commit bd897819): rewrote the season's `pull` field and `canon.md`'s slot #02 rationale so both open on structural/canon-placement reasoning (the tribe line's pre-merge work, the ten-season accumulated context) instead of restating the twenty-returnee/two-tribe headcount already carried by the FORMAT and CAST SIZE meta fields. Content-only, two files. Picked up per the established dispatch-starvation workaround (issue #758): Rule 2 (season-fill) fully starred in `plan/CADENCE.md` (all gap-slots confirmed-but-unaired), no actionable filesystem gap this tick. Verify gate green: fast gate clean, build 1519/1519 static pages, e2e 4898/4898 passed (31.2m).

### [MED] [authed] / (home, signed-in) — the header's nav links and account-menu trigger have no `:focus-visible` ring, unlike other interactive chrome

- pass: 169 (commit 5cb1805c)
- viewport: desktop
- category: a11y
- observation: Tabbing to the header "Shows" link or the `@e2e` account-menu trigger falls back to the thin unstyled browser default focus ring (`outlineStyle: auto`, `outlineWidth: 1px`, no box-shadow), while other interactive elements in the same system (skip-to-main link, comment textarea, search input) get a deliberate 2px `var(--color-primary-base)`/`var(--show-primary)` ring with offset.
- evidence: computed style on the header "Shows" link: `outlineStyle: 'auto', outlineWidth: '1px', boxShadow: 'none'`. Contrast with `src/app/globals.css` (`.skip-to-main:focus-visible { outline: 2px solid var(--color-primary-base) }`), `src/styles/screens.css` (`.comment-ta:focus-visible { outline: 2px solid var(--show-primary); outline-offset: 4px }`), `src/styles/search.css` (`.search-input:focus-visible { ... }`). No equivalent rule exists for header nav `a` or `.site-header-user-trigger`.
- suggested fix: Add a `:focus-visible` rule for header nav links and `.site-header-user-trigger` matching the 2px show-primary/brand-primary ring used elsewhere, so focus treatment is consistent across the chrome.
- source: browser (critique-pass-169, authed)

### [MED] [authed] /shows/hells-kitchen/season/battle-of-the-states — the one-chef-per-state cast fact is restated near-verbatim across six fields on the same page

- pass: 168 (commit 1650b60f)
- viewport: desktop
- category: voice
- observation: The "twenty chefs, one per U.S. state" fact appears in the eyebrow, lede, `format_summary`, `format_caption`, `cast_size_caption`, and the "Shape of the season" body opening — six placements restating the identical premise on one page render.
- evidence: `content/shows/hells-kitchen/seasons/24-battle-of-the-states.md` eyebrow: "One chef per U.S. state"; lede: "Twenty chefs — one representing each of twenty U.S. states"; `format_summary`: "one-per-state cast"; `format_caption`: "20-chef cast, one representative per state"; `cast_size_caption`: "twenty chefs, one from each represented U.S. state"; body: "twenty chefs — each representing a different U.S. state."
- suggested fix: Keep the full one-per-state fact in the lede only. `format_caption` and `cast_size_caption` sit stacked in the same stat rail restating the identical clause twice in a row — rewrite both to each add a fact the lede doesn't already own (e.g. the elimination format, the prize, a specific state detail) instead of re-deriving the cast structure a third and fourth time. Content-only, one file.
- source: browser (critique-pass-168, authed)

### [MED] [authed] /shows/married-at-first-sight-australia/season/season-13 — the Mel Schilling tribute fact is restated near-verbatim across five fields on the same page

- pass: 168 (commit 1650b60f)
- viewport: desktop
- category: voice
- observation: "Mel Schilling's final season with the panel she helped build (since season two) — she died during this season's broadcast run" is restated in the eyebrow, lede, pull quote, host caption, and the "Shape of the season" body opening — five separate placements of the same fact.
- evidence: `content/shows/married-at-first-sight-australia/seasons/13-season-13.md` eyebrow: "Mel Schilling's final season with the panel"; lede: "Mel Schilling's final season with the panel she helped build since season two — she died during this season's broadcast run"; pull: "Mel Schilling's final season closes a decade on the panel she helped define"; `host_caption`: "Mel Schilling's final season on the expert panel"; body: "Mel Schilling's final season with the expert panel she helped build from season two onward — she died during this season's broadcast run, a loss the show and its long-running panel felt deeply."
- suggested fix: Keep the full fact in the lede only (canon.md's own `tag`/`slot_argument` for this season already reference it more obliquely — mirror that pattern here). Rewrite the pull, `host_caption`, and body opening to reference the tribute without re-deriving the full clause four more times on one page. Content-only, one file.
- source: browser (critique-pass-168, authed)

### [MED] [authed] /shows/bachelorette/season/jenn-tran — the season body and canon.md rank-9 rationale restate nearly the same paragraph, same four facts in the same order

- pass: 168 (commit 1650b60f)
- viewport: desktop
- category: voice
- observation: The Rachel Lindsay comparison, first-Asian-American-lead milestone, Agoura-Hills-to-Hummingbird-Nest-Ranch venue move, and the ten-episode/~25-men/four-country travel/Jesse-Palmer's-third-season format facts appear in the same order with only light rewording in both the season body and canon.md's rank-9 rationale.
- evidence: season body: "The franchise's most overdue first since Rachel Lindsay. A physician-assistant student becomes the first Asian American lead in Bachelor or Bachelorette history, and the producers move the home base off the traditional Agoura Hills mansion to Hummingbird Nest Ranch... Ten episodes, roughly twenty-five men, a summer run, and travel to Seattle, Hawaii, Australia, and New Zealand under Jesse Palmer's third season." vs. `content/shows/bachelorette/canon.md` rank-9 rationale: "The franchise's most historically significant season since Rachel Lindsay's. A physician-assistant student becomes the first Asian American lead in Bachelor or Bachelorette history, and the producers pair the milestone with a structural shift, moving the home base from the traditional Agoura Hills mansion to Hummingbird Nest Ranch... Ten episodes, roughly twenty-five men, and travel to Seattle, Hawaii, Australia, and New Zealand under Jesse Palmer's third season." (`content/shows/bachelorette/seasons/21-jenn-tran.md`; `canon.md` line 91)
- suggested fix: Keep the full milestone/format fact set in the season body only. Rewrite canon.md's rank-9 rationale to argue the slot comparatively — why it beats the well-built-but-unambitious entries below it but sits below the structural-courage tier above — instead of re-deriving the same four facts already stated verbatim in the body. Content-only, `content/shows/bachelorette/canon.md`.
- source: browser (critique-pass-168, authed)

### [LOW] [authed] /shows/alone-the-skills-challenge/season/season-1 — the eyebrow field is a bare "Season N · Year" with no verb or network, the sole outlier across the entire season-file corpus

- pass: 167 (commit 73dd0977)
- viewport: desktop
- category: comprehension
- observation: The season's eyebrow line reads "Season 1 · 2022" with no premiere verb and no network — every other checked season file (including So You Think You Can Dance's Atlanta season, walked the same pass) follows a "Premiered/Aired/Debuted &lt;Month Year&gt; · &lt;Network&gt;" convention.
- evidence: `content/shows/alone-the-skills-challenge/seasons/01-season-1.md:11` `eyebrow: "Season 1 · 2022"` — the season's own `premiere_caption` field two lines below already carries the missing facts: `"History Channel · August 2022"`.
- suggested fix: Rewrite the eyebrow to match the corpus convention using facts already present in the file's own `premiere_caption`, e.g. "Premiered August 2022 · History Channel." Content-only, one field.
- source: browser (critique-pass-167, authed)

### [MED] [authed] /shows/so-you-think-you-can-dance — the show's `blurb` and `tagline` both hinge on the identical "not about celebrities" claim, rendered one directly under the other in the hero

- pass: 167 (commit 73dd0977)
- viewport: desktop
- category: voice
- observation: `blurb` (the short hero subtitle) and `tagline` (the longer meta-column sentence) are meant to serve distinct purposes per the CLAUDE.md field spec, but both fields here lead with the same "dancers/contestants judged on skill, not celebrities" concept plus the same Fox/2005-2024 run-length fact, so the hero reads as one claim stated twice rather than two fields each earning their space.
- evidence: `content/shows/so-you-think-you-can-dance.md` `blurb`: "18 seasons. Dancers, not celebrities, competing on technique alone." vs. `tagline`: "So You Think You Can Dance judged contestants on dance skill alone — open auditions, choreography rounds, a live public vote, no celebrity partners. Fox ran the series for nineteen years, 2005 to 2024, before ending it for good."
- suggested fix: Give `blurb` a distinct hook (e.g. lead with the judges-only-vote overhaul in the final season, or a specific numeric fact) and reserve the "no celebrities, skill-only" format-defining claim for `tagline` alone, so the two fields don't cover the same ground twice in the hero. Content-only, one field.
- source: browser (critique-pass-167, authed)

### [LOW] [anon] /shows/survivor/season/survivor-50 — the FORMAT meta field and the Episode 2 "what to watch for" callout restate the same fan-vote mechanics detail

- pass: 166 (commit 0bfe8ec1)
- viewport: desktop
- category: voice
- observation: The same three-item fan-vote detail (tribe colors, food rations, final stretch/endgame shape) is stated in full twice on the page — once in the FORMAT sidebar field, once in the Episode 2 watch-for callout — with no new information added the second time.
- evidence: FORMAT field: "Fans voted on tribe colors, food rations, and the final stretch." EP2 callout: "Watch for the first on-screen calls of tribe colors, food rations, and endgame shape — mechanics locked in across four separate rounds of voting during the prior season's broadcast..." `content/shows/survivor/seasons/50-survivor-50.md`.
- suggested fix: In the EP2 callout, reference the fan-voted mechanic once by name (e.g. "the fan-voted mechanics from Format") instead of re-listing all three specifics a second time. Content-only, one field.
- source: browser (critique-pass-166, anon)

### [MED] [authed] /shows/traitors-uk/season/series-4 — the "Canon rank, not season order" disambiguation caption never fires for "Series N"-numbered shows, only "Season NN"
- pass: 165 (commit 4d875a01)
- viewport: desktop
- category: comprehension
- observation: `canonOrderCaptionFor()` (`src/app/shows/[show]/season/[slug]/page.tsx:260-268`), added at pass-140 to disambiguate an adjacent-season card whose bare numbered title doesn't match its own canon rank, matches only `/^Season (\d+)$/i`. Traitors UK (and any other "Series N"-numbered international format) never matches that regex, so the identical mismatch — an adjacent link reading "#04 IN CANON → Series 3" — ships with no caption, while the same situation on a "Season N" show (e.g. dragrace-allstars) correctly shows "Canon rank, not season order."
- evidence: traitors-uk desktop+mobile: "← #02 IN CANON / Series 1 (2022) / #04 IN CANON → / Series 3 (2025)" — no caption. dragrace-allstars desktop+mobile, same adjacent-module structure: "← #08 IN CANON / Season 6 / Canon rank, not season order / #10 IN CANON → / Season 3 / Canon rank, not season order" — caption present both times.
- suggested fix: Widen `BARE_SEASON_TITLE_RE` (or add a sibling pattern) to also match `/^Series (\d+)$/i`, reusing the same `canonOrderCaptionFor` numeric-mismatch check. One regex, one file, covers every "Series N" show site-wide (traitors-uk, dragrace-uk, and future additions) the way the pass-140 fix already covers every "Season N" show.
- source: browser (critique-pass-165, authed)

### [LOW] [anon] /shows/dragrace-allstars/season/season-11 — the PREMIERED sidebar field repeats the same month on two consecutive lines
- pass: 165 (commit 4d875a01)
- viewport: desktop
- category: comprehension
- observation: The meta sidebar's PREMIERED stat reads "May 8, 2026" on its value line and "Paramount+ · May 2026" on its caption line directly beneath — the caption restates the same month already given one line above instead of adding a distinct fact, the way broadcast shows use the caption slot for a timeslot detail (e.g. MasterChef's "Fox · Wednesday 8/7c").
- evidence: Rendered sidebar: "PREMIERED / May 8, 2026 / Paramount+ · May 2026."
- suggested fix: For streaming-only shows without a weekly timeslot, drop the redundant month from the caption and use the slot for something distinct (e.g. release cadence, or just the platform name alone). Scoped to `premiere_caption` in `content/shows/dragrace-allstars/seasons/11-season-11.md`, and worth checking whether the pattern recurs on other streaming-only shows.
- source: browser (critique-pass-165, anon)
- investigated: 2026-09-23, cloud march tick. Checked all 11 `dragrace-allstars` season `premiere_caption` fields before editing — every one repeats the premiere month in the "Network · Month Year" caption form (e.g. S1 "Logo TV · February 2012", S10 "Paramount+ · May 2025"). Widened the check catalog-wide: this "Network · Month Year" caption pattern repeating the PREMIERED value's month is the norm across all 938 season files with a `premiere_caption`, not a defect isolated to this show. No edit made — the finding's premise (this caption should instead add a distinct fact, the way broadcast shows' timeslot captions do) doesn't hold for streaming-only shows, which have no timeslot to report; "Network · Month Year" is their entire established caption vocabulary. Leaving open rather than resolved, in case a future tick wants to deliberately redesign the streaming-caption convention catalog-wide — but this is not a one-file fix.

### [LOW] [authed] /shows/alone-australia/season/sapmi-finland — the FORMAT and CAST SIZE detail-card captions restate the identical fact
- pass: 164 (commit badef7cd)
- viewport: desktop
- category: voice
- observation: Two adjacent detail-card captions on the same page state the same fact back to back — that this is a 10-person cast facing Arctic conditions for the first time — reading as filler rather than two distinct pieces of information.
- evidence: `content/shows/alone-australia/seasons/04-sapmi-finland.md` `format_caption`: "10 solo survivalists, the show's first Arctic location." `cast_size_caption`: "Ten survivalists, the first cast to face Arctic conditions."
- suggested fix: Drop the Arctic-conditions clause from one caption. `cast_size_caption` could instead note something cast-specific (e.g. a return-vs-first-timer split, if sourced) rather than re-deriving `format_caption`'s point. Content-only, one field.
- source: browser (critique-pass-164, authed)

### [LOW] [authed] /shows/alone-australia/season/sapmi-finland — the eyebrow's "Aired" doesn't match the PREMIERED field label used elsewhere on the page
- pass: 164 (commit badef7cd)
- viewport: desktop
- category: comprehension
- observation: This season's `eyebrow` frontmatter reads "Aired July 2026," while the PREMIERED detail field lower on the page states the same fact under a different verb. This is a third reproduction of a pattern already tracked twice and still open (project-runway new-york-2026, alone arctic-ii) — confirms the drift isn't isolated to those two shows.
- evidence: Eyebrow: "Aired July 2026 · The show's first Arctic season." Detail card: "PREMIERED / Jul 15, 2026 / SBS · July 2026."
- suggested fix: Standardize on "Premiered" in the `eyebrow` field to match the PREMIERED detail-field label, per the same fix already suggested for the two still-open rows. Given this is now a three-show reproduction, worth adding a lightweight `content-check` invariant (flag any season `eyebrow` starting with "Aired" while the page also renders a PREMIERED field from `premiere_date`) the next time a content tick touches this class, rather than a fourth isolated one-file fix. Content-only, `content/shows/alone-australia/seasons/04-sapmi-finland.md`.
- source: browser (critique-pass-164, authed)
- investigated: 2026-09-23, cloud march tick. Trialed the suggested fix (edited the eyebrow to "Premiered"), then ran a catalog-wide check before committing: `grep -rlE` across `content/shows/*/seasons/*.md` finds 709 season files using "Aired ..." eyebrows vs. 134 using "Premiered ..." — "Aired" is the dominant, not minority, convention. More decisively, every one of this show's own sibling season eyebrows (`content/shows/alone-australia/seasons/01-*.md` through `03-*.md`) already uses "Aired," so applying the suggested fix here would have introduced a fresh within-show inconsistency to fix a cross-show one. Reverted the edit. This finding (and its three siblings below, passes 152/153/162) reads the wrong reference set — jersey-shore/southern-charm are the minority "Premiered" convention, not the catalog norm. No content-check invariant added; the premise doesn't hold. Leaving open rather than marking resolved, in case a future tick wants to formally flip the convention catalog-wide (a much larger, deliberate rename, not a one-file fix) — but the four-way "standardize on Premiered" suggested fix as written should not be applied piecemeal again.

### [MED] [anon] /shows/project-runway/season/new-york-2026 — the "Also appears in" cross-reference module mixes sentence-case and full Title Case theme titles in the same list
- pass: 163 (commit 06edc64d)
- viewport: desktop
- category: voice
- observation: The season page's "Also appears in" module renders four themed-list titles side by side; three follow the site's established sentence-case convention (capitalize only the first word and proper nouns) and one renders in full Title Case, reading as a style break within a single scannable module. Confirmed catalog-wide: 4 of 182 theme titles in `content/themes/*.md` use full Title Case while the other ~178 use sentence-case, and nothing in `src/styles/screens.css` normalizes casing (`.appears-row .name` has no `text-transform`), so the raw frontmatter renders verbatim everywhere the title appears — themes index, the list's own hero, and every "Also appears in" module.
- evidence: Live authed appears-row module on `/shows/project-runway/season/new-york-2026`: "A way back in", "The cast outgrew the format", "Too Few to Call It All-Stars", "When the chairs turned over" — the third breaks sentence-case. Catalog-wide grep confirms the same defect in three more theme titles: `content/themes/every-season-split-the-room-differently.md` (`title: "Every Season Split the Room Differently"`), `content/themes/the-founding-five-kept-getting-replaced.md` (`title: "The Founding Five Kept Getting Replaced"`), `content/themes/the-roster-never-held-still.md` (`title: "The Roster Never Held Still"`). Colon-subtitle titles (e.g. "Love Island US: it took five seasons to find a home") were excluded as legitimate — proper-noun prefix + lowercase continuation already matches convention.
- suggested fix: Content-only — re-case the `title:` frontmatter field in the four listed `content/themes/*.md` files to sentence-case (capitalize only the first word and any proper nouns), matching the other 178 theme titles. No component change needed since rendering is already verbatim from frontmatter.
- source: browser (critique-pass-163, authed)

### [MED] [anon] /themes/the-city-already-had-a-show — two entries missed the round-7 headline-to-body echo drain that just swept the other 16
- pass: 163 (commit 06edc64d)
- viewport: desktop
- category: voice
- observation: The 2026-09-17 "echo drain round 7" (commit dd3704e6) reworded most of this list's entries to remove headline-to-body noun-phrase echoes, but two entries still carry the exact defect class the round targeted. Rank 9 (Love Island US S02) repeats "the same Strip" verbatim between title and blurb. Rank 11 (America's Next Top Model S08 / RHOS Sydney pairing) repeats "the same year" between title and blurb.
- evidence: `content/themes/the-city-already-had-a-show.md` rank 9 — title: "A dating show reroutes its villa to the same Strip a cooking competition used years earlier" / blurb: "...but a rival culinary format had already staked out the same Strip more than a decade before." Rank 11 — title: "Sydney Harbour gets a modeling shoot the same year a share-house crew moves into the same view" / blurb begins "...uses the famous harbor for the show's first Oceania trip in 2007. That same year, an unrelated MTV format ships a whole cast..."
- suggested fix: Apply the same round-7 treatment to ranks 9 and 11 — reword the blurb's echoing noun phrase ("the same Strip" → "the Strip" / "that stretch of the Strip"; "That same year" → a non-echoing temporal marker) so the two remaining entries match the other 16 already swept.
- source: browser (critique-pass-163, anon)

### [LOW] [authed] /shows/project-runway/season/new-york-2026 — the eyebrow's "Aired summer 2026" doesn't match the PREMIERED detail field's "Jul 9, 2026" a few lines down
- pass: 162 (commit b0af7a0d)
- viewport: desktop
- category: comprehension
- observation: A second, independent instance of the still-open pass-152 verb-mismatch finding on `/shows/alone/season/arctic-ii` (that row's suggested fix was scoped to one file). This season's eyebrow uses "Aired" while the detail card a few sections down uses "Premiered" for the identical date fact — reproducing on a different show confirms the underlying convention drift isn't isolated to Alone.
- evidence: Eyebrow: "Aired summer 2026 · Filmed in Manhattan · Freeform's second season". Detail card: "PREMIERED / Jul 9, 2026". Source: `content/shows/project-runway/seasons/22-new-york-2026.md`.
- suggested fix: Standardize on "Premiered" in the `eyebrow` field to match the PREMIERED detail-field label, per the same fix already suggested for the still-open Alone row. Given this is now a two-show reproduction, worth considering a lightweight `content-check` invariant (flag any season eyebrow starting with "Aired" while a `premiere_date` also renders a PREMIERED field) the next time a content tick touches this class, rather than treating each recurrence as an isolated one-file fix. Content-only, `content/shows/project-runway/seasons/22-new-york-2026.md`.
- source: browser (critique-pass-162, authed)
- investigated: 2026-09-23, cloud march tick. Same false-positive class as pass-164's sibling row above: catalog-wide, "Aired" (709 files) outnumbers "Premiered" (134) as the eyebrow convention, and this show's own other Project Runway season eyebrows already use "Aired." Trialed and reverted the "Premiered" edit for the same reason — see pass-164's investigated note for the full catalog check. No content-check invariant added; leaving open rather than resolved.

### [MED] [anon] /shows/alone-australia/season/sapmi-finland, /shows/below-deck-mediterranean/season/dubrovnik-ii — `clipToSeoBudget()` can clip a meta description before any of the lede's actual descriptive content
- pass: 161 (commit cf50047f)
- viewport: desktop
- category: seo
- observation: The shared SEO-snippet clipper in `src/lib/seo.ts` has two edge cases that both land the cut too early on long, punctuation-heavy ledes, reproduced directly on two freshly-filed season pages. (1) Alone Australia S4's lede is "The Australian version goes furthest yet. Ten survivalists self-film in Finland's Sápmi region — Arctic terrain, a different cold-weather skill set, and the biggest environmental leap since the move to Fiordland. The format's boldest location bet to date." The pass-68 em-dash-preference override (added to avoid stopping mid-list) fires here and clips at the em dash — even though a later, more complete comma boundary exists that would keep "Arctic terrain, a different cold-weather skill set" in the snippet. Rendered: "The Australian version goes furthest yet. Ten survivalists self-film in Finland's Sápmi region…" — the entire descriptive payload of the sentence is discarded. (2) Below Deck Mediterranean S11's lede is "...aboard the new M/Y Akira One, with Aesha Scott, Nathan Gallagher, and Joe Bradley anchoring a mostly rebuilt crew..." — no em dash present, so the function just takes the last comma inside the 159-char budget, which happens to land after the first of three listed cast names. Rendered: "...aboard the new M/Y Akira One, with Aesha Scott…" — reads as an arbitrary cutoff mid-enumeration, precisely the "stopping mid-list" failure mode the em-dash override was written to prevent, just via the plain-comma path instead.
- evidence: Reproduced directly with `node -e` against `clipToSeoBudget()`'s current implementation (`src/lib/seo.ts:88-120`) using both ledes verbatim from `content/shows/alone-australia/seasons/04-sapmi-finland.md` and `content/shows/below-deck-mediterranean/seasons/11-dubrovnik-ii.md`; both season pages source their meta/og/twitter description from this exact function via `descriptionFor()` in `src/app/shows/[show]/season/[slug]/page.tsx:151-159` (no `meta_description` override authored on either season, so both fall through to the `clipToSeoBudget(lede)` branch).
- suggested fix: In `clipToSeoBudget`, don't let the em-dash override win when it discards a comma cut that's meaningfully closer to the budget (e.g. only prefer the em dash if the comma cut it's overriding is more than ~20 chars earlier than the em dash itself) — this fixes case (1) without reopening the original pass-68 mid-list problem it was added for. For case (2), add a lightweight enumerated-list detector (e.g. don't accept a comma cut if the text immediately following it, within the next ~15 chars, matches `/^\s*[A-Z][a-z]+.*,.*\band\b/` — a strong "more items and a conjunction follow" signal) so a plain Oxford-comma list doesn't get cut mid-enumeration either. Both fixes are localized to the existing function; add regression tests pinning both ledes verbatim (matching the existing pass-62/67/79 regression-test pattern in `src/lib/__tests__/seo.test.ts`).
- source: browser (critique-pass-161, anon)

### [LOW] [anon] /shows/below-deck-mediterranean — the "best premiere numbers in years / renewed for a twelfth season before the finale even aired" fact for S11 (Dubrovnik II) is restated near-verbatim across three separate surfaces on the site
- pass: 161 (commit cf50047f)
- viewport: desktop
- category: voice
- observation: The same fact, in near-identical phrasing, appears on the show canon page, the season's own page, and a themed-list entry that references the season. Show page: "The premiere drew the franchise's best ratings in years... Bravo renewed the show for a twelfth season before the finale even aired." Season page (`/shows/below-deck-mediterranean/season/dubrovnik-ii`): "posted the franchise's best premiere numbers in years, and Bravo renewed it for a twelfth season before the run even finished." Themed list (`/themes/been-here-before`, entry #06, filed this same week per the ab99ff14 Rule-3 staking tick): "the franchise's best premiere numbers in years, and a season 12 renewal announced before this one even wrapped." A reader who lands on more than one of these — a plausible path given the show page links to both the season and the themed list — reads the same fact restated in barely-varied words each time, the same cross-callout repetition class already drained across dozens of other shows (e.g. issue #-adjacent pass-150/153/160 fixes on Top Chef, Big Brother, Traitors), reaching Below Deck Mediterranean fresh here.
- evidence: Verbatim strings quoted above from `content/shows/below-deck-mediterranean/canon.md`, `content/shows/below-deck-mediterranean/seasons/11-dubrovnik-ii.md`, and `content/themes/been-here-before.md` entry #06.
- suggested fix: Pick one surface as the sole owner of the raw "best premiere numbers in years / renewed before finale aired" fact (following the established precedent — usually the season page's `pull` or lede, since that's the season's own record) and rewrite the other two to argue a different angle using the same underlying fact — e.g. the canon rationale could argue what the early renewal *means* for the season's canon slot (network confidence as a signal), and the themed-list entry could tie the fact back to the list's own thesis (freshly-filed seasons staking early claims) rather than re-deriving the premiere-numbers fact itself. Content-only, up to three files, following the standard voice-repetition fix pattern already applied dozens of times.
- source: browser (critique-pass-161, anon)

### [MED] [anon] /shows/top-chef/season/carolinas — two separate facts (the location clause and Kristen Kish's tenure as host) are each restated near-verbatim across multiple surfaces, including the meta description
- pass: 160 (commit 7eeb9379)
- viewport: desktop
- category: voice
- observation: The meta description is copied verbatim as the opening sentence of the hero lede — a first-time reader scanning from the tab title into the page hits the identical sentence twice. Separately, "Kristen Kish's third season as host" (or a close paraphrase) is restated across five sections of the same page: the lede, the HOST metadata row, THE TAKE, WHERE IT SITS IN THE CANON, and the first WHAT TO WATCH FOR entry. Same repetition class already drained across dozens of other shows (dancing-with-the-stars, shark-tank, the-voice, chopped, married-at-first-sight, and others); not yet reached Top Chef.
- evidence: Meta description: "A Charlotte-centered season with stops in Greenville, Asheville and the U.S. National Whitewater Center." — identical to the hero lede's opening sentence. Host fact: lede "Kristen Kish's third season as host"; HOST row "Kristen Kish's third season as host"; WHERE IT SITS IN THE CANON "Kristen Kish's third season at the host chair"; EP 1 of WHAT TO WATCH FOR "Kristen Kish opening her third season at the host chair."
- suggested fix: Add a `meta_description` override (the field the #801 fix built for exactly this case) that summarizes the season without quoting the lede verbatim. Keep the host-tenure fact once in the HOST metadata row's caption and rewrite THE TAKE / WHERE IT SITS IN THE CANON / the EP 1 watch-for entry to each argue a distinct angle instead of re-stating it. Content-only, `content/shows/top-chef/seasons/23-carolinas.md` (+ `canon.md` Season 23 rationale).
- source: browser (critique-pass-160, anon, via Path A2)

### [MED] [anon] /shows/top-chef — the "Themed lists for Top Chef" section dumps roughly 41 list titles into one flat, ungrouped grid under a single `<h2>`, unlike `/themes` itself which buckets its 182 lists by tone/structure/craft/era
- pass: 160 (commit 7eeb9379)
- viewport: desktop
- category: comprehension
- observation: The show-home cross-reference section renders all of Top Chef's themed-list appearances as one undifferentiated `.lists-grid` of ~41 cards with no sub-grouping, immediately after the tightly curated canon sections above it. `/themes` (the site's own index for the same content) groups its far larger 182-list catalog by tone/structure/craft/era/single-show, so the contrast reads as a step down in curation quality on a show-level page a reader is likely to linger on.
- evidence: `<section class="show-themes"><h2 id="show-themes-top-chef">Themed lists for Top Chef.</h2>...<div class="lists-grid">` with ~41 flat `<a class="list-card">` entries (e.g. "A second life, built into the format," "Before the spinoff had a name," "Running long, running short," "When the vote came back tied") and no category headers between them.
- suggested fix: Group the show-page theme cross-references by the same tone/structure/craft/era taxonomy `/themes` uses, or cap the visible list with a "show more" affordance once it exceeds a threshold. Component-level fix in the show-home theme-card grid template, not per-show content.
- source: browser (critique-pass-160, anon, via Path A2)

### [MED] [anon+authed] /shows/rhobh/season/the-renewal — the season's three headline facts (Bozoma Saint John joining, the Mexico location, the cast's unproven new-era identity) are restated near-verbatim across five surfaces, including the meta description
- pass: 159 (commit aeec2a31)
- viewport: desktop
- category: comprehension
- observation: The meta/og/twitter description is a verbatim, ellipsis-truncated copy of the on-page lede's first two sentences; the same three facts (Saint John's arrival, the Mexico trip as a geographic departure, the cast still settling its identity) then repeat in near-identical phrasing across "The Shape of the Season," "Where It Sits in the Canon," and the FILMED sidebar caption. This season has no `meta_description` frontmatter override set, so it falls through to the raw `lede` path the pass-146/147 systemic fix (#801) built the escape hatch for — same repetition class already drained across dozens of shows; not yet reached this one.
- evidence: Meta description: "Bozoma Saint John arrives as the new-cast era looks to stabilize. The Mexico location marks a geographic departure for the franchise…" — identical to the lede's opening two sentences. Section 02 ("Shape of the Season"): "Bozoma Saint John arrives and adds a distinct energy to a cast still working out its new-era identity. The Mexico trip is a geographic novelty for the franchise." Section 03 ("Where It Sits in the Canon"): "Bozoma Saint John's arrival adds a distinct energy to a cast that is still working out its new-era identity, and the Mexico trip is a genuine geographic novelty for a franchise that has leaned heavily on the same European circuit." FILMED caption: "Beverly Hills · a Mexico departure from the usual European circuit."
- suggested fix: Add a `meta_description` override (the field the #801 fix built for exactly this case) that summarizes the season without quoting the lede verbatim. Rewrite "Where It Sits in the Canon" to argue the canon-slot placement against an adjacent RHOBH season instead of re-deriving the same three facts a third time; let "Shape of the Season" keep ownership of the season-content recap. Content-only, `content/shows/rhobh/seasons/15-the-renewal.md` (+ `canon.md` Season 15 rationale).
- source: browser (critique-pass-159, anon lede/meta/body overlap + authed full confirmation, via Path A2)

### [MED] [anon] /shows/rhoc/season/the-resurfacing — the season's Gretchen-Rossi-return and Katie-Ginella-exit facts are each restated near-verbatim across two to three sections, plus the meta description
- pass: 158 (commit 0de556b9)
- viewport: desktop
- category: voice
- observation: The "Gretchen Rossi returns as a friend of the housewives after twelve years away" fact is stated in near-identical phrasing in the lede, "The shape of the season," and "Where it sits in the canon," with a fourth close echo in the meta description and a fifth partial echo in the eyebrow — the highest placement count for this fact-repetition class found in this show's catalog entry. Separately, "Katie Ginella's run with the show closes out here" appears verbatim, word for word, in both "The shape of the season" and "Where it sits in the canon." Same repetition class already drained across dozens of other shows (dancing-with-the-stars, shark-tank, the-voice, chopped, below-deck-mediterranean, vanderpump-rules, and others); not yet reached this show.
- evidence: Lede: "Gretchen Rossi returns as a friend of the housewives after twelve years away, giving the season its most-asked-for comeback story." Body section 2: "...adds the year's headline draw: Gretchen Rossi returns as a friend of the housewives after twelve years away." Canon.md: "...layers in the year's biggest marketing swing: Gretchen Rossi returns as a friend of the housewives after twelve years away, giving the season a hook..." Both sections also share, verbatim: "Katie Ginella's run with the show closes out here."
- suggested fix: Let the lede own the Gretchen Rossi fact in full; rewrite the markdown body and canon.md's Season 19 rationale to argue a distinct angle (what the friend-of-status limit means for the season's social geometry, or the comparative canon-slot argument) instead of re-stating the same clause. Same treatment for the Katie Ginella fact — state it once (body or canon, not both) and let the other section argue what her exit means for the cast going forward. Content-only, `content/shows/rhoc/seasons/19-the-resurfacing.md` + `content/shows/rhoc/canon.md` Season 19 rationale.
- source: browser (critique-pass-158, anon, via Path A2)

### [MED] [anon] /shows and /themes — both index pages fall back to the site-wide root OG image instead of a page-specific one
- pass: 181 (commit cf805933)
- viewport: desktop
- category: seo
- observation: Detail pages (e.g. `/shows/rhoc/season/the-resurfacing`, `/themes/never-needed-a-villain`) each generate their own `og:image` via a per-route `opengraph-image` route, but the two index/hub pages — `/shows` and `/themes` — both fall through to the site-wide root image, so link previews for either hub page look identical to the homepage's. Severity raised LOW→MED and root cause corrected this pass: `/shows` is **not** missing a dedicated OG image route — `src/app/shows/opengraph-image.tsx` already exists (shipped at the pass-118 "RESOLVED" note below this same finding's prior life, then relocated out of `(default)/` by the pass-141/142 route-group hash fix) and renders correctly when hit directly. The gap is that `src/app/(default)/shows/page.tsx`'s `generateMetadata()` never passes an `image` argument to `buildMetadata()` (confirmed: `grep -n "image:" "src/app/(default)/shows/page.tsx"` returns nothing), so `buildMetadata()`'s unconditional explicit-image fallback (`src/lib/seo.ts:170-172`, `defaultOgImage`) permanently shadows the file-convention route — the same wiring-gap class the pass-69/#448 fix closed for show/season/theme pages, but that fix's scope never included the two index pages. `/themes` (the index, not `/themes/[theme]`) genuinely has no dedicated route at all — confirmed via `find src/app -iname "*opengraph-image*"`, no `src/app/themes/opengraph-image.tsx` exists — so that half of the finding stands as originally filed.
- evidence: `og:image` for `/shows` = `https://tiered.tv/opengraph-image`; `og:image` for `/themes` = `https://tiered.tv/opengraph-image`; `og:image` for `/themes/never-needed-a-villain` = `https://tiered.tv/themes/never-needed-a-villain/opengraph-image`. Live-verified again this pass (pass-181, anon, via Path A2) — unchanged across 23 passes. `src/app/shows/opengraph-image.tsx` exists and renders its own `buildOgImage()` call (eyebrow "tiered.tv · Shows", title "All shows") but is unreachable from the page's `<head>` tags because nothing references it.
- suggested fix: Two separate fixes, one per page. `/shows`: thread `image: '/shows/opengraph-image'` through the `buildMetadata()` call in `src/app/(default)/shows/page.tsx`'s `generateMetadata()`, mirroring the already-shipped pattern in `src/app/shows/[show]/page.tsx:78`. Smallest possible diff — the art already exists, this is pure wiring. `/themes`: still needs a new `opengraph-image.tsx` route under `src/app/themes/` (not `(default)/`, per the pass-141/142 route-group lesson) following the `/shows` route's own `buildOgImage()` pattern, plus the matching `image:` argument threaded through `src/app/(default)/themes/page.tsx`'s `generateMetadata()`. Add a regression test per page pinning `openGraph.images` to the per-route path.
- source: browser (critique-pass-158, anon, via Path A2); re-verified + root-cause-corrected critique-pass-181, anon, via Path A2 (reader sub-agent, cloud)

### [MED] [anon] /shows — the S/A/B tier-section descriptive sentence is marked up as an `<h3>` sibling to every show-name heading in that tier
- pass: 156 (commit ae289b02)
- viewport: desktop
- category: a11y
- observation: Each tier section's descriptive blurb ("The shows where the format invented or perfected itself.") renders as an `<h3 class="tier-name">`, the same heading level used for every individual show name in that tier's grid. A screen-reader user navigating by heading level 3 hits the section blurb as a sibling heading to "Survivor" and "RuPaul's Drag Race," with no structural cue distinguishing "section description" from "grid item."
- evidence: `<h2 class="tier-letter">S</h2><div class="tier-desc"><span class="tier-tag">Format-defining</span><h3 class="tier-name">The shows where the format invented or perfected itself.</h3></div>` followed by sibling-level `<h3>Survivor</h3>`, `<h3>RuPaul's Drag Race</h3>`.
- suggested fix: Demote the tier-description sentence to a non-heading element (e.g. a `<p>` under the `.tier-tag` span) so heading-level navigation distinguishes the section blurb from the show-name grid items it sits beside. Component fix in the `/shows` page template, not per-show content.
- source: browser (critique-pass-156, anon)

### [LOW] [authed] /shows/alone/season/arctic-ii?view=community — the eyebrow's "Aired" doesn't match the PREMIERED field label used elsewhere on the page
- pass: 152 (commit 9b014bce)
- viewport: desktop
- category: comprehension
- observation: This season's `eyebrow` frontmatter reads "Aired summer 2025," while the PREMIERED detail field lower on the page (and every other sampled season page's eyebrow, including jersey-shore and southern-charm) uses "Premiered." A reader scanning the top of the page and the detail card gets two different verbs for the same fact.
- evidence: `eyebrow`: "Aired summer 2025 · Second Arctic run, Canadian subarctic" vs. jersey-shore's `eyebrow`: "Premiered October 2012 · MTV" and southern-charm's `eyebrow`: "Premiered November 2025 · Bravo".
- suggested fix: Standardize on "Premiered" in the `eyebrow` field to match the PREMIERED detail-field label and the convention used on other season pages. Scoped to `content/shows/alone/seasons/12-arctic-ii.md`.
- source: browser (critique-pass-152, authed)
- investigated: 2026-09-23, cloud march tick. Same false-positive class — this is the original report in the pass-152/153/162/164 cluster. Catalog-wide, "Aired" eyebrows (709 files) outnumber "Premiered" (134); the finding's own comparison set (jersey-shore, southern-charm) is the minority convention, not the norm it's checked against. Every other Alone season eyebrow already uses "Aired." Trialed and reverted the "Premiered" edit. No content-check invariant added; leaving open rather than resolved.

### [LOW] [anon] /shows/traitors-uk/season/series-4 — breadcrumb labels the season "SEASON 4" while the rest of the page correctly uses the show's own "Series" vocabulary
- pass: 148 (commit 9ea56bcd)
- viewport: desktop
- category: navigation
- observation: The breadcrumb trail is the one place on the page that doesn't use the UK-format-correct noun.
- evidence: Breadcrumb: "SHOWS / THE TRAITORS (UK) / SEASON 4". Page H1: "Series 4 (2026)". Adjacent-canon links: "Series 1 (2022)", "Series 3 (2025)".
- suggested fix: Render the breadcrumb's season crumb using the show's own season-noun (e.g. "Series" for UK-format shows) instead of a hardcoded "Season" label.
- source: browser (critique-pass-148, anon)

### [LOW] [authed] /shows/traitors-uk/season/series-4?view=community — PREMIERED date (Jan 1, 2026) reads as a placeholder rather than a real UK broadcast date
- pass: 148 (commit 9ea56bcd)
- viewport: desktop
- category: comprehension
- observation: January 1 is an unlikely actual air date for a winter BBC series and undermines confidence in the surrounding factual copy if it's a stand-in rather than the confirmed date. The frontmatter (`content/shows/traitors-uk/seasons/04-series-4.md`) carries `premiere_date: 2026-01-01` literally, so this may be a real data gap rather than a display bug.
- evidence: "PREMIERED / Jan 1, 2026 / BBC One · launched January 2026"
- suggested fix: Confirm the real UK premiere date for Series 4 and backfill it; if genuinely unconfirmed at time of writing, show month-only precision instead of a specific day so the UI doesn't imply false precision.
- source: browser (critique-pass-148, authed)
- investigated (2026-09-19, cloud march tick): scout-verified against three independent sources (Deadline's Dec 2025 BBC premiere-date announcement, Heart, and Wikipedia citing the BBC) — The Traitors UK Series 4 genuinely premiered 1 January 2026 on BBC One. The frontmatter's `premiere_date: 2026-01-01` is factually correct, not a placeholder; it just happens to land on New Year's Day. No content change made — the finding's premise (that the date looks unconfirmed) doesn't hold once checked against real sourcing.

### [LOW] [authed] /shows/dragrace/season/season-18?view=community — the HOST stat caption partially restates the host's name before adding its one new fact
- pass: 146 (commit bbc5263b)
- viewport: desktop
- category: comprehension
- observation: The HOST stat shows "RuPaul Charles" as the primary value, then "RuPaul, with Michelle Visage" as the caption — the caption re-says "RuPaul" before adding the actually-new fact (Michelle Visage). Milder than the queer-eye FILMED echo filed this same pass, but the same underlying pattern of captions partially restating the value above them.
- evidence: "HOST\nRuPaul Charles\nRuPaul, with Michelle Visage"
- suggested fix: Trim `host_caption` in `content/shows/dragrace/seasons/18-season-18.md` to the new information only — "with Michelle Visage" — rather than repeating "RuPaul". Content-only, one field.
- source: browser (critique-pass-146, authed)
- investigated (2026-09-18, cloud march tick): checked catalog-wide before applying the suggested one-file fix — `"RuPaul, with Michelle Visage"` (or a close variant: "with the Visage panel", "with the Visage panel set") is the standing `host_caption` convention across at least 8 other dragrace season files (S8, S10-S17), not an isolated S18 defect. Trimming just S18 would create a fresh inconsistency with its own show's established pattern rather than fix one. Left open rather than one-off patched; a real fix would need to re-voice the convention show-wide, which is a larger, separately-scoped edit than this finding's "one field" framing assumed.
- resolved (2026-10-05, cloud march tick, content-gap redirect): re-voiced `host_caption` show-wide across all 15 affected dragrace season files (01, 02, 03, 04, 07, 08, 10-18), not just S18 — dropped the "RuPaul, " restatement prefix in every case so each caption leads with its actual new fact instead of re-naming the host already shown in the HOST stat's primary value (e.g. S18: "RuPaul, with Michelle Visage" → "Michelle Visage anchors the panel"; S1: "RuPaul, season one at the table" → "Season one at the table"). Picked up via the standing dispatch-starvation workaround: Rule 2 (season-fill) fully starred in `plan/CADENCE.md` this tick, Rule 3 (themed lists) saturated per `plan/LISTS.md`'s same-day zero-ship log. `content:check` clean (68 shows/1058 seasons/68 canons/182 themes/3 legal docs); verify gate green (199 test files/3700 unit tests, build 1525 pages, 4984 e2e in 26.1m). Closes this finding.

### [MED] [anon] /shows — the S/A/B tier-section headings render as bare single-letter `<h2>` elements with no accessible label
- pass: 145 (commit 36ad3e30)
- viewport: desktop
- category: a11y
- observation: Each tier section on `/shows` renders `<h2 class="tier-letter">S</h2>` (and `A`, `B`) beside an `aria-hidden` glyph and a sighted-only descriptive tag/sentence. A screen-reader user scanning the page's heading list — a standard assistive-tech navigation pattern — hears only "heading level 2, S" / "heading level 2, A" / "heading level 2, B" with no indication these mark tier sections, let alone what each tier means.
- evidence: Raw HTML from the live page: `<div class="tier-glyph s" aria-hidden="true">...</div><div class="tier-letter-row"><h2 class="tier-letter">S</h2><div class="tier-desc">...</div></div>` — no `aria-label` on the `h2` or its containing row. Source: `src/components/shows/TierHead.tsx:18`.
- suggested fix: Add an `aria-label` to each tier `h2` (e.g. `aria-label="S tier — format-defining"`) sourced from the existing tier-desc copy, so the accessible name matches what a sighted reader infers from context.
- source: browser (critique-pass-145, anon)

### [LOW] [anon] /shows/love-is-blind?view=canon — the mid-pack ("A" tier) canon section header says "worth watching again next week" though the shelf is static, not weekly-rotating
- pass: 145 (commit 36ad3e30)
- viewport: desktop
- category: comprehension
- observation: The A-tier canon section header reads "The seasons worth watching again next week." — but this shelf is the static rank-6-through-10 list, not a rotating or time-gated section. Only the community vote/rank-shift indicators elsewhere on the page carry a genuine weekly cadence. The "next week" clause reads as copy carried over from vote-cadence language into a section where it isn't literally true.
- evidence: Hardcoded per-tier copy map in `src/components/canon/CanonTierBand.tsx:23` (`A: 'The seasons worth watching again next week.'`), confirmed live on `/shows/love-is-blind?view=canon` beside the static Houston/Minneapolis/Charlotte/Dallas/Denver rank-6-10 entries.
- suggested fix: Drop "next week" from the A-tier header copy (e.g. "The seasons worth watching again.") and reserve weekly-cadence language for the vote/rank-shift copy where it's accurate.
- source: browser (critique-pass-145, anon)

### [LOW] [anon] /themes — the index renders all 181 themed lists' full names, entry counts, and descriptions unpaginated on a single page load, with no lazy-load or virtualization past the three featured lists
- pass: 144 (commit bedc7788)
- viewport: desktop and mobile
- category: performance
- observation: The `/themes` index ships every one of its 181 lists' full one-to-two sentence descriptions inline on first paint, across the "BY TONE / BY STRUCTURE / BY CRAFT / BY ERA / SINGLE-SHOW" categories below the three featured tiles, rather than lazy-loading past the fold or paginating/virtualizing the by-tag sections. The page's own copy states "SHOWING · ALL 181 IN THE INDEX," confirming this is the full catalog rendered at once, not a preview.
- evidence: Rendered body text length for `/themes` measured 57420 chars (desktop) / 57418 chars (mobile) — 10-20x every other page walked this pass (3000-6000 chars). No mechanical error (200 status, no console errors, no overflow), purely a payload-size/perceived-performance concern as the list catalog keeps growing (181 lists now vs. 9 at the pass-93 baseline referenced elsewhere in this file).
- suggested fix: Paginate or virtualize the by-tag category sections below the three featured lists (e.g. show the first N per category with a "show more" affordance), or lazy-load each category's full list on tab/expand click instead of shipping all 181 descriptions in the initial HTML payload.
- source: browser (critique-pass-144, anon)

### [MED] [authed] /shows/naked-and-afraid/season/the-active-season — the 21-day paired-survival format fact repeats near-verbatim across two sections, the same repetition class recurring on a third new show this pass
- pass: 153 (commit dedb99b7)
- viewport: desktop
- category: comprehension
- observation: Same defect class as the two findings above, on a show not yet touched by the ongoing repetition drain — three independent instances surfacing in a single critique pass suggests the pattern is systemic to the season-page "shape of the season" / "where it sits in the canon" template pairing, not isolated per-show content bugs.
- evidence: Section 02: "The 21-day paired-survival premise runs here as it has since 2013 — two strangers, remote wilderness, nothing provided ... For now, it sits here honestly." Section 03: "The 21-day paired-survival format runs here as it has across nineteen seasons — two strangers, remote wilderness, nothing provided ... For now, it holds this slot honestly."
- suggested fix: Rewrite "Where It Sits in the Canon" to argue the slot comparatively against a neighboring season instead of re-deriving the format premise already stated in "Shape of the Season." Content-only, `content/shows/naked-and-afraid/canon.md`. Given three fresh instances this pass alone, the standing season-fill drain row in `plan/AUDIT.md` may want to widen its scope to a template-level content-check invariant rather than continuing to patch discovered instances one at a time.
- source: browser (critique-pass-153, authed)
- resolved (2026-09-23, commit 274e06cc): rewrote the rank-19 rationale in `content/shows/naked-and-afraid/canon.md` to argue the slot comparatively against Season 18 (shared open question of format fatigue, incomplete record vs. a closed and settling one) instead of re-deriving the paired-survival premise the season file already owns. 113 words, within the 80-120 word canon-rationale band.

### [MED] [authed] /shows/big-brother/season/a-summer-of-mystery?view=community — "THE TAKE" opens on a comparison that isn't explained until three sections later
- pass: 153 (commit dedb99b7)
- viewport: desktop
- category: comprehension
- observation: The page's opening thesis references a season the reader hasn't been introduced to yet, so a first-time reader hits an unexplained claim at the very top of the page; the comparison only resolves once they reach the canon-placement section.
- evidence: Section 01 ("The Take"): "Human-run beats system-run." — this only resolves at Section 03: "...just above Houseguests vs. the AI, which hands its twist authority to a system rather than a room."
- suggested fix: Either name "Houseguests vs. the AI" in the take headline itself, or rewrite the headline so it's self-contained without requiring the canon-slot paragraph to decode it. Content-only, `content/shows/big-brother/seasons/27-a-summer-of-mystery.md`.
- source: browser (critique-pass-153, authed)
- resolved (2026-09-30, cloud march tick, content-gap redirect — standing season-fill row stalled, `plan/CADENCE.md` gap table 37/37 starred confirmed-but-unaired except `the-voice` (blocked behind #762); Rule 3 already zero-shipped twice today per `plan/LISTS.md`'s 2026-09-30 note; full programmatic parse of this file's Pending section found 36 open findings, this was the oldest one that was genuinely content-only rather than a component/template fix). Rewrote `take_h2` from "Human-run beats system-run." to "Three twists, still house-run." — states the season's own quality (Block Buster, Mastermind, and the Week 9 vote swap all stay houseguest-administered) without requiring the reader to already know about the neighboring "Houseguests vs. the AI" season the canon-slot paragraph compares it to. Grounded in the season's own `lede` (which already lists the three twists) and `canon.md`'s slot_argument ("all three stay houseguest-run rather than system-run"). Shipped at `content/shows/big-brother/seasons/27-a-summer-of-mystery.md`.

### [LOW] [anon] /shows/traitors/season/ardross-2026 — the eyebrow's "Aired" doesn't match the PREMIERED field label used elsewhere on the page
- pass: 153 (commit dedb99b7)
- viewport: mobile
- category: comprehension
- observation: Same terminology-drift class already fixed on `alone`'s Arctic-run season — a new instance on a different show. The eyebrow reads "Aired winter 2026" while the PREMIERED detail field lower on the page states the same fact with a different verb.
- evidence: Eyebrow: "AIRED WINTER 2026 · THE NEWEST ENTRY, THE FORMAT RUNNING SMOOTHLY" vs. metadata field: "PREMIERED / Jan 8, 2026" on the same rendered page.
- suggested fix: Standardize on "Premiered" in the `eyebrow` frontmatter field to match the PREMIERED detail-field label and the convention used elsewhere in the catalog. Content-only, `content/shows/traitors/seasons/04-ardross-2026.md`.
- source: browser (critique-pass-153, anon)
- investigated: 2026-09-23, cloud march tick. Same false-positive class as the rest of this cluster (passes 152/162/164): "elsewhere in the catalog" is asserted but not true — 709 season files use "Aired" vs. 134 "Premiered," and every other Traitors season eyebrow already uses "Aired." Trialed and reverted the "Premiered" edit. No content-check invariant added; leaving open rather than resolved.

### [MED] [anon+authed] /shows/below-deck-down-under/season/canouan, /shows/below-deck-down-under — the Season 4 Editor's Canon rationale is restated across its own blurb/"why this slot" callout, then copy-pasted verbatim onto the show page's canon card
- pass: 192 (cloud march)
- viewport: desktop
- category: comprehension
- observation: The Season 4 canon entry's core justification (a veteran crew's accumulated experience, plus a structural-first charter crossover) is stated three times within the season page alone (short blurb, "why this slot" callout, and the "where it sits in the canon" rationale paragraph), and then that same rationale paragraph is reused character-for-character on the show page's Editor's Canon card for the same season — so a reader who clicks from the show page into the season page reads the identical paragraph twice with zero new information added.
- evidence: Season-page blurb: "The Caribbean run — veteran crew, a franchise-first charter crossover, the branch's tensest season yet." "Why this slot": "Season four earns the top slot on crew register — decades of combined Below Deck experience joining Captain Jason's deck — and a genuine structural first, a full celebrity charter crossover." Season-page "where it sits in the canon" / show-page canon card (identical on both): "Set against the other three, the case for the top slot is about maturity, not ambition alone. The Whitsundays earned the runner-up spot on origin friction, but a debut cast still finding the format can't out-argue a deck that already knows itself. ... Canouan inherits that scale without the turnover — the chemistry is settled, not settling — and adds a structural first none of the other three have. That combination is why it tops the list."
- suggested fix: Give the show-page canon card its own shorter summary (a sentence or two distinct from the season page's reasoning) and reserve the full "where it sits in the canon" paragraph for the season page only — same fix shape as the recently-resolved below-deck/phuket canon-rationale-density defect, applied here to a different show. Content-only, `content/shows/below-deck-down-under/canon.md`. Spoiler discipline P0 intact.
- source: browser (critique-pass-192, anon + authed)

### [LOW] [authed] /shows/below-deck-down-under — the editorial "How I weigh it" panel drops the host's surname where every other mention on the page uses the full name
- pass: 192 (cloud march)
- viewport: desktop
- category: voice
- observation: The "How I weigh it" panel refers to the host as "Captain Jason," while the "Who ranks it" panel and the hero tagline on the same page both use the full "Captain Jason Chambers" — an inconsistent naming convention within one page.
- evidence: "How I weigh it" panel: "...then how sharply Captain Jason's command had to work in each new context." "Who ranks it" panel (same page): "Captain Jason Chambers a constant throughout." Hero tagline: "Captain Jason Chambers, Australian waters..."
- suggested fix: Use the full name "Captain Jason Chambers" consistently across the WHO/HOW/WHEN editorial panels. Content-only, `content/shows/below-deck-down-under/canon.md`.
- source: browser (critique-pass-192, authed)

### [MED] [anon] / — the homepage's "The rest of the index" dumps ~65 remaining shows as one flat, ungrouped list while /shows buckets the identical catalog into S/A/B tiers with editorial framing

- pass: 199 (commit 227cc126)
- viewport: desktop
- category: comprehension
- observation: Below the three highlighted show cards, the homepage's "THE REST OF THE INDEX" section lists the remaining ~65 shows as one flat sequence (genre tag, name, season count only), with no grouping or editorial context — unlike `/shows`, which organizes the same catalog under "S FORMAT-DEFINING," "A DEEP CANON," and "B CANON STILL FORMING" headers with a one-line rationale for each tier. A first-time visitor hits an undifferentiated wall of show names on the homepage itself, before any tier context exists.
- evidence: Homepage text runs straight from "BROWSE ALL →" into an uninterrupted sequence — "DATING\nThe Bachelorette\n21 SEASONS\n→\nCULINARY COMPETITION\nThe Great British Bake Off\n17 SEASONS\n→\n..." — continuing for dozens of shows with no grouping, while `/shows`'s equivalent list is split under "S FORMAT-DEFINING", "A DEEP CANON", "B CANON STILL FORMING" headers.
- suggested fix: Either trim the homepage's "rest of the index" to a short curated subset with a single clear CTA to `/shows`, or carry over the same S/A/B tier grouping so the full-catalog dump isn't flat text.
- source: walk

### [MED] [anon] /shows/survivor/season/heroes-vs-villains — the mobile "ON THIS PAGE" table of contents collapses to a bare section count, losing the jump-to-section titles desktop shows

- pass: 199 (commit 227cc126)
- viewport: mobile
- category: navigation
- observation: Desktop lists all six section titles under "ON THIS PAGE" (The take, The shape of the season, Where it sits in the canon, What to watch for, Adjacent in the canon, Also appears in). Mobile renders only "ON THIS PAGE / 6 SECTIONS" with no titles in the captured text, losing the jump-to-section affordance on the viewport most likely to need it on a long page.
- evidence: Desktop capture: "ON THIS PAGE\n01\nThe take\n02\nThe shape of the season\n03\nWhere it sits in the canon\n04\nWhat to watch for\n05\nAdjacent in the canon\n06\nAlso appears in". Mobile capture, same page: "ON THIS PAGE\n6 SECTIONS\n01\nTHE TAKE" — titles absent from the summary line.
- suggested fix: Render the same six section labels on mobile, either inline or behind a tappable summary that still exposes the labels to the text content/accessibility tree, rather than collapsing to a bare count.
- source: walk

### [LOW] [anon] /shows/survivor/season/heroes-vs-villains — the "Adjacent in the canon" widget names neighboring seasons by bare title only, with no show or season-number cue

- pass: 199 (commit 227cc126)
- viewport: desktop
- category: comprehension
- observation: The "Adjacent in the canon" widget names the prior/next seasons by bare season title only ("Cagayan", "Borneo") with no "Survivor" qualifier or season number, so a reader scanning quickly could misread them as other shows rather than other Survivor seasons.
- evidence: Rendered text: "05\nADJACENT IN THE CANON\nEither direction.\n← #01 IN CANON\nCagayan\n#03 IN CANON →\nBorneo" — no show name attached to either link label.
- suggested fix: Add a small season-number or show cue to each adjacent-canon card (e.g. "S28 · Cagayan") so the cross-reference reads unambiguously, matching the pattern used elsewhere on the page (breadcrumbs, stat tiles).
- source: walk

## Done
- [x] [HIGH] [anon] /shows/hells-kitchen — the canon methodology copy says "all twenty-four seasons" / "Twenty-four slots" while the page header reads "25 SEASONS IN CANON" (pass: 194 (commit 37bc90d4)) — RESOLVED 2026-11-01 (local session): `meth_who_p` and `meth_when_p` in `content/shows/hells-kitchen/canon.md` now say twenty-five, matching the S25 backfill (bc748b19) that the methodology copy never followed.
- [x] [HIGH] [anon] /shows/rhoc/season/the-homecoming — the eyebrow's "13 seasons away" and the body's "since season thirteen" give the reader two different numbers for the same gap (pass: 193 (commit 72f85b9b)) — RESOLVED 2026-11-01 (local session): eyebrow now reads "returns full-time for the first time since season 13", matching the body; she left full-time after S13 (S14-S19 away), so the old "13 seasons away" figure was simply wrong. `content/shows/rhoc/seasons/20-the-homecoming.md`. Sibling MED (restatement) left for the loop.
- [x] [HIGH] [anon+authed] /shows/below-deck-down-under/season/canouan — the same two headline facts are restated near-verbatim four times across the meta description, hero lede, "the take" capsule, and the body's section-02 opener (pass: 192 (cloud march)) — RESOLVED 2026-11-01 (local session): lede alone now owns the Caribbean move + charter crossover (and says Down Under's first Caribbean season, not the franchise's: the original Below Deck filmed there); `pull` rewritten to one new angle (veteran department heads pressing on each other); body re-led with new information (Katina's second season after the Seychelles, the named department heads). Meta description derives from the lede, so it no longer stacks. `content/shows/below-deck-down-under/seasons/04-canouan.md`. Closes #828. Sibling MED (canon rationale) left for the loop.