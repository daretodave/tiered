import { sourceBannerCopy, type CommunityRankSource } from '@/lib/community/rank'
import type { CommunityRankRow } from '@/lib/community/ranking'
import { MOVER_VOTE_FLOOR, trendSentiment } from '@/lib/community/live'
import { RankShiftPill } from '@/components/composition/RankShiftPill'

type CommunityRankListProps = {
  entries: CommunityRankRow[]
  showSlug: string
  source: CommunityRankSource
}

function padRank(rank: number): string {
  return String(rank).padStart(2, '0')
}

// A row carries decisive vote data only when at least one weighted
// vote produced an approval share. Below that we render the honest
// em-dash placeholders (always-working rule — the canon-mirror order
// still shows, just without invented counters).
function hasVoteData(entry: CommunityRankRow): boolean {
  return entry.voteCount > 0 && entry.approval != null
}

// Spec 57.1: a row within 2 percentage points of the row directly
// above it (both carrying real vote data) reads as a coin-flip, not
// a decided order. 2pp sits inside the sampling noise typical of a
// week's worth of votes on a mid-size season — tight enough that a
// true blowout never gets flagged, loose enough to catch the 51/49
// case the spec calls out. Compared on the already-rounded whole-
// percent values each row displays (not the raw 0..1 fraction) —
// that's what the reader actually sees on screen, and it sidesteps
// float noise at the boundary (0.51 - 0.49 !== 0.02 in JS).
const NEAR_TIE_THRESHOLD_PCT = 2

function pctOf(entry: CommunityRankRow): number {
  return entry.approval == null ? 0 : Math.round(entry.approval * 100)
}

// A row is a near-tie only against the row immediately above it in
// rank order, only when both rows have real vote data, and never
// for the first row (nothing sits above it to compare against).
function isNearTie(
  entry: CommunityRankRow,
  previous: CommunityRankRow | null,
): boolean {
  if (previous == null) return false
  if (!hasVoteData(entry) || !hasVoteData(previous)) return false
  return Math.abs(pctOf(entry) - pctOf(previous)) <= NEAR_TIE_THRESHOLD_PCT
}

export function CommunityRankList({
  entries,
  showSlug,
  source,
}: CommunityRankListProps) {
  const live = source === 'votes'
  return (
    <div
      id="community-rank-list"
      className="cp-community-list"
      data-testid="community-rank-list"
      data-source={source}
    >
      <div className="cp-community-list-head">
        <h2>The full ranking.</h2>
        <span className="meta">
          {live ? 'Updated Thursdays · approval %' : sourceBannerCopy(source)}
        </span>
      </div>
      <div className="cp-cl-cols" data-testid="community-rank-cols">
        <span>Rank</span>
        <span>Season</span>
        <span className="col-bar">
          Approval
          {!live ? <span className="col-bar-note"> (canon order)</span> : null}
        </span>
        {/* The % column carries its own canon qualifier at every
            breakpoint where it is visible (#809). On desktop the
            "(canon order)" note sits under Approval, one column over,
            so a bare "%" beside it read as a stray fragment; on mobile
            the Approval column is hidden. "(canon)" stacks under the
            % itself so the value column explains its own 0%s. */}
        <span className="col-pct col-r">
          <span className="col-pct-mobile-label">Appr. </span>%
          {!live ? <span className="col-pct-note">(canon)</span> : null}
        </span>
        <span
          className="col-trend col-r"
          title="Populates after the first weekly update — until then every row shows an em-dash, not a stalled counter."
          aria-label="7 day trend. Populates after the first weekly update — until then every row shows an em-dash, not a stalled counter."
        >
          7d
        </span>
        <span className="col-r">Votes</span>
      </div>
      <div className="cp-cl-rows" data-testid="community-rank-rows">
        {entries.map((entry, index) => {
          const voted = hasVoteData(entry)
          const previous = index > 0 ? (entries[index - 1] ?? null) : null
          const nearTie = isNearTie(entry, previous)
          // A season with zero decisive votes has a defined approval
          // (0%) and vote count (0) — the same honest-zero convention
          // VotePair uses ("0 votes so far"). Only the trend column has
          // no zero-vote analog (no baseline delta is computable), so
          // it alone keeps the em-dash placeholder (critique pass-117/118).
          const pct = pctOf(entry)
          return (
            <a
              key={entry.season.number}
              className="cp-cl-row"
              href={`/shows/${showSlug}/season/${entry.season.slug}`}
              data-testid="community-rank-row"
              data-rank={entry.rank}
            >
              <div className="cp-clr-rank">{padRank(entry.rank)}</div>
              <div className="cp-clr-title">
                {entry.season.title}
                <span className="sub">{entry.tag}</span>
              </div>
              <div className="cp-clr-bar" data-empty={voted ? 'false' : 'true'}>
                <div className="cp-clr-bar-track">
                  {voted ? (
                    <div
                      className="cp-clr-bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  ) : null}
                </div>
              </div>
              <div
                className={
                  voted ? 'cp-clr-pct' : 'cp-clr-pct cp-cl-cell--empty'
                }
              >
                {pct}%
                {nearTie ? (
                  <span className="cp-clr-neartie">near tie</span>
                ) : null}
              </div>
              {entry.trend != null &&
              entry.trend !== 0 &&
              entry.voteCount >= MOVER_VOTE_FLOOR ? (
                <RankShiftPill
                  className="cp-clr-trend-pill"
                  delta={entry.trend}
                  sentiment={trendSentiment(entry.trend)}
                />
              ) : (
                <div
                  className="cp-clr-trend cp-cl-cell--empty"
                  aria-hidden="true"
                >
                  —
                </div>
              )}
              <div
                className={
                  voted ? 'cp-clr-votes' : 'cp-clr-votes cp-cl-cell--empty'
                }
              >
                {entry.voteCount.toLocaleString()}
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
