# plan/

The plan tree is the loop's working memory across context loss.

```
plan/
├── README.md                       this file
├── bearings.md                     stack, voice, standing decisions, hard rules
├── steps/
│   └── plan/README.md            at-a-glance status + per-phase scope
├── phases/
│   ├── phase_1_bootstrap.md        first-shipped phase, detailed
│   ├── phase_6_show_home.md        canonical sibling for show families
│   ├── phase_9_season_page.md      canonical sibling for season pages
│   └── phase_<N>_<topic>.md        per-phase brief
├── AUDIT.md                        open audit findings — /iterate's queue
├── CRITIQUE.md                     external-observer findings — /iterate's second queue
└── CANDIDATES.md             /expand outputs awaiting /oversight promotion
```

Read order on session start:
1. `spec.md` (repo root) — what tiered.tv is
2. `agents.md` (repo root) — standing rules
3. `plan/bearings.md` — stack + decisions
4. `plan/README.md` — what's pending
5. The relevant phase brief in `plan/README.md`
6. The relevant skill file in `skills/`

## Lanes

**Asap** (built before the table, in this order, once their
needs are done):

- 55.1 (#900) · still Held (see below) — the push-permission
  wall, not queue position, blocks this chunk, so lifting it
  here does not unblock it; SLA tracking surfaces it anyway.
- 60.1 (#908) — issue-born via `/triage`: `claim_anon_session`
  duplicate-row race (#908); no blocker, builds next once 55.1
  or 59 frees the lane.

**Held** (waits on a person's word; never picked until the
line goes; each line is a lock that times out:
`- **<NN.k>** · <reason> · since: <date> · until: <date or
condition> · max_age: 14d`, an optional `· fallback: release`):

- **55.1** · built and gated in-session (`.github/workflows/e2e-full.yml`) a second time — identical diff to the 2026-12-04 attempt — but the cloud loop's GitHub App token still refuses to push any change under `.github/workflows/` ("refusing to allow a GitHub App to create or update workflow `.github/workflows/e2e-full.yml` without `workflows` permission"); the 2026-12-19 lock-sweep release just gave it one more try, which hit the same wall. Scope widened 2026-12-28 to also close issue #900 (a leftover-container port race in the same step, fixed by the same wrapper) — same blocker, no new one · since: 2026-12-25 · until: owner lands manually or grants the permission · max_age: 14d · fallback: release
- 59 · auto-promoted, veto until 2026-12-31 (#906) · max_age: 1d · fallback: release

## Specs

| # | Initiative | Spec | Status | Progress |
|---|---|---|---|---|
| 55 | CI robustness | [55-e2e-full-supabase-retry.md](55-e2e-full-supabase-retry.md) | In progress | 0/1 chunks |
| 59 | Vote UX | [59-vote-pair-blind-until-cast.md](59-vote-pair-blind-until-cast.md) | Not chunked yet | 0/7 |
| 60 | Data integrity | [60-claim-anon-session-race.md](60-claim-anon-session-race.md) | In progress | 0/1 chunks |
