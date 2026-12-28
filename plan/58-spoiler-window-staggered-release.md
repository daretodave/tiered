# 58 — An optional spoiler-safe date for staggered-release finales

> `content/calendar.yml` keys the finale-detection gate off one
> `finale_date` per entry — the earliest market's air date. For a
> show whose finale posts to different audiences on different
> days, that's the wrong trigger: the gate fires (and the loop
> writes a post-finale ranking-shift note) the moment the first
> market sees the result, even while a later-market reader is
> still spoiler-vulnerable.

## Why

`content/calendar.yml` already tracks `love-island-uk` and
`love-island-us` as separate entries (lines 48-55), each with its
own single `finale_date`. Both shows post episodes nightly and
have a documented pattern of a broadcast/live date diverging from
when a given audience actually sees the episode (same-day-as-live
in one market, next-day or delayed in another, per the field
research signal filed 2026-12-19 and re-evidenced 2026-12-25 in
`plan/CANDIDATES.md`: "spoiler policies keyed only to a home-market
air date break down once weekly drops, full-season drops and
region-locked release windows exist").

`scripts/lib/finale-gate.mjs`'s `dueFinales()` (line 64) is the
only consumer of `finale_date` for gating purposes: it fires once
`finale_date < today`, with no concept of "but a later audience
hasn't seen it yet." Once it fires, `/iterate` writes a
spoiler-safe ranking-shift note into the public record
(`plan/AUDIT.md` → the published piece) keyed to that show+season
— safe for the market the date names, premature for any other
market still inside its own release window.

This is squarely inside spec.md's standing rule "Spoilers are a
P0 incident" (spec.md:252) and the brand promise "no spoilers"
(spec.md:7) — not the deferred "scripted television... needs a
tagged-spoiler system" non-goal (spec.md:47), which is about
ranking scripted shows at all, a different question from dating
an already-tracked unscripted show's finale correctly.

## Design

Add one **optional** field to a calendar entry:
`spoiler_safe_date` (ISO date, same validation as `finale_date`).
When present, it names the latest date any tracked market/release
window sees the finale; the gate uses it instead of `finale_date`
to decide "due." When absent, behavior is byte-for-byte what it
is today — every existing entry (Survivor, The Voice, Heroes vs.
Villains, Top Chef, etc., all single-market linear broadcasts)
keeps firing off `finale_date` alone.

**Decisions made upfront (do not ask):**
- Additive-only: `finale_date` keeps its existing meaning and
  required-ness; `spoiler_safe_date`, when given, must be `>=
  finale_date` (content-check rejects an inverted pair — a
  "safe" date earlier than the air date is a content error, not
  a staggered release).
- No backfill of existing entries in this chunk. Curators add
  `spoiler_safe_date` to `love-island-uk` / `love-island-us` (or
  any future staggered show) in a follow-up content commit once
  the field exists — picking the right date is editorial judgment
  (checking each market's actual release pattern), not mechanical,
  and doesn't block shipping the mechanism.
- `partitionFinales()` in `src/content/calendar.ts` (currently
  unused outside its own test) gets the same `spoiler_safe_date`
  precedence for consistency, since it's the TS-side sibling of
  the same gating rule.

## Contracts

- `calendarEntrySchema` (`src/content/calendar.ts`) gains
  `spoiler_safe_date: isoDate.optional()`.
- `content-check` rejects `spoiler_safe_date < finale_date` when
  both are present.
- `dueFinales()` (`scripts/lib/finale-gate.mjs`) and
  `partitionFinales()` (`src/content/calendar.ts`) compare against
  `spoiler_safe_date ?? finale_date`, never `finale_date` alone,
  when deciding whether a finale is in the past.
- No existing calendar entry changes behavior (none carries the
  new field yet).

## Acceptance

- **A1** A calendar entry may carry an optional
  `spoiler_safe_date` (ISO `YYYY-MM-DD`); an entry without it
  validates and gates exactly as before.
- **A2** `content-check` fails a calendar entry whose
  `spoiler_safe_date` is earlier than its `finale_date`.
- **A3** `dueFinales()` treats a finale as due only once
  `spoiler_safe_date` (when present, else `finale_date`) is
  strictly before today — proven by a test where `finale_date` is
  in the past but `spoiler_safe_date` is still in the future (not
  due) and one where both are in the past (due).
- **A4** `partitionFinales()` applies the same precedence, proven
  by an equivalent unit test.
- **A5** `content/calendar.yml`'s header comment documents the new
  field: what it's for (a show whose finale reaches different
  tracked markets/releases on different dates) and that it's
  optional.

## Open questions

- Whether `love-island-uk` / `love-island-us` (or another tracked
  show) actually needs `spoiler_safe_date` populated today is an
  editorial call outside this chunk's scope — this spec only
  ships the mechanism. Flagging here so `/oversight` can route a
  follow-up content chunk once this lands.

## Chunks

Measure: 5 open · 0 closed · next A6

- [ ] **58.1** Optional `spoiler_safe_date` field: schema, `content-check` validation, both finale-gating consumers (`dueFinales()`, `partitionFinales()`), and the calendar.yml doc comment · M · closes A1, A2, A3, A4, A5 · needs —
