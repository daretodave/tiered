-- ABOUT:
--   Chunk 56.1 of plan/56-confidence-weighted-community-rank.md.
--   Additive replacement of `public.compute_weighted_rank(text)`
--   (originally defined in 20260513000015_community_ranking.sql)
--   — same signature, same returned columns
--   (season_number, score, approval, vote_count, rank) — only the
--   ORDER BY / rank computation changes. `CREATE OR REPLACE
--   FUNCTION` with an unchanged signature preserves the existing
--   REVOKE/GRANT ACLs automatically, so this migration does not
--   re-issue them.
--
--   Problem: raw cumulative score ranks a 2-vote season against a
--   2,000-vote season on equal footing. A newly-aired season with
--   a couple of early ballots can net a tiny score that either
--   buries it near the bottom of a show with mostly-positive
--   seasons, or (the inverse) vaults it to the top of a show with
--   mostly-negative seasons — neither reading is a trustworthy
--   signal at that sample size.
--
--   Fix: Bayesian "add-m" shrinkage, the same family of fix as
--   this codebase's VOTE_THRESHOLD (ranking.ts) and
--   MOVER_VOTE_FLOOR (live.ts), applied continuously to the rank
--   order instead of as a hard admit/reject cutoff. Each season's
--   own per-vote rate is blended with its show's own mean
--   per-vote rate (computed from the same query, scoped to the
--   seasons of this show that already carry votes — not a
--   cross-show global), weighted by how many votes that season
--   has against a fixed pseudo-vote-count constant `m = 10`:
--
--     rate       = score / vote_count
--     show_rate  = SUM(score) OVER () / SUM(vote_count) OVER ()
--     confidence = vote_count / (vote_count + m) * rate
--                  + m / (vote_count + m) * show_rate
--
--   At vote_count = 0 (a season that only ever saw a retracted,
--   value=0 vote — still a `rows` row per the unchanged
--   aggregating CTE, same as today) the first term's weight is
--   exactly 0, so `rate` being undefined there is harmless;
--   `rate`/`show_rate` are still null-guarded defensively. At
--   large vote_count, confidence ≈ rate: a well-established,
--   heavily-voted season's position barely moves. At small
--   vote_count, confidence is pulled toward the show's own mean:
--   a 2-vote season with one early downvote no longer outranks or
--   underranks seasons with much larger sample sizes on no real
--   signal.
--
--   `score`, `approval`, and `vote_count` are untouched — the
--   aggregating CTE that produces them is copied verbatim from
--   20260513000015. Only `rank` (and therefore row order) changes,
--   from `order by score desc, vote_count desc, season_number asc`
--   to `order by confidence desc, vote_count desc, season_number
--   asc` — same tie-break shape, new primary sort key.
--
--   `recompute_rankings()` (unchanged, same migration as before)
--   calls this function directly and persists whatever `rank` it
--   returns, so the weekly snapshot picks up the confidence-
--   adjusted order automatically with no second formula to keep
--   in sync.

create or replace function public.compute_weighted_rank(p_show text)
returns table (
  season_number int,
  score         numeric,
  approval      numeric,
  vote_count    int,
  rank          int
)
language sql
stable
security definer
set search_path = public
as $$
  with rows as (
    select
      split_part(v.target_id, ':', 2)::int            as season_number,
      sum(v.value::numeric * v.weight)                 as score,
      sum(v.weight) filter (where v.value = 1)
        / nullif(sum(v.weight) filter (where v.value <> 0), 0) as approval,
      count(distinct v.session_id)
        filter (where v.value <> 0)                    as vote_count
    from public.votes v
    where v.target_type = 'season'
      and v.target_id like p_show || ':%'
      -- canonical two-segment form only: '<show>:<n>', n all digits,
      -- no third ':' segment (excludes e2e suffix targets).
      and split_part(v.target_id, ':', 2) ~ '^[0-9]+$'
      and split_part(v.target_id, ':', 3) = ''
    group by 1
  ),
  -- scored: score/approval/vote_count byte-identical to today;
  -- rate/show_rate are the two ingredients the confidence blend
  -- needs. m = 10, the fixed pseudo-vote-count constant (twice
  -- MOVER_VOTE_FLOOR's 5 — this shrinks a continuous rank position
  -- rather than gating a binary admit/reject, so it can afford to
  -- pull harder before a season's own votes dominate).
  scored as (
    select
      r.season_number,
      coalesce(r.score, 0)            as score,
      r.approval,
      coalesce(r.vote_count, 0)::int  as vote_count,
      coalesce(r.score, 0) / nullif(coalesce(r.vote_count, 0), 0) as rate,
      sum(coalesce(r.score, 0)) over ()
        / nullif(sum(coalesce(r.vote_count, 0)) over (), 0)       as show_rate
    from rows r
  ),
  confidence as (
    select
      s.season_number,
      s.score,
      s.approval,
      s.vote_count,
      (s.vote_count::numeric / (s.vote_count + 10)) * coalesce(s.rate, 0)
        + (10::numeric / (s.vote_count + 10)) * coalesce(s.show_rate, 0) as confidence
    from scored s
  )
  select
    c.season_number,
    c.score,
    c.approval,
    c.vote_count,
    (row_number() over (
      order by c.confidence desc,
               c.vote_count desc,
               c.season_number asc
    ))::int                         as rank
  from confidence c
  order by rank;
$$;
