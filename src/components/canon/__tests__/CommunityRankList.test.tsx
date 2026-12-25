import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CommunityRankList } from '../CommunityRankList'
import type { CommunityRankRow } from '@/lib/community/ranking'
import type { Season } from '@/content'

function season(number: number, title: string): Season {
  return {
    show: 'survivor',
    number,
    slug: `season-${number}`,
    title,
    body_md: 'body',
  } as unknown as Season
}

function row(
  rank: number,
  n: number,
  title: string,
  over: Partial<CommunityRankRow> = {},
): CommunityRankRow {
  return {
    rank,
    season: season(n, title),
    tag: '2010',
    score: 0,
    approval: null,
    voteCount: 0,
    trend: null,
    ...over,
  }
}

describe('<CommunityRankList>', () => {
  it('renders header + rows', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains'), row(2, 1, 'Borneo')]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    expect(screen.getByTestId('community-rank-list')).toHaveAttribute(
      'data-source',
      'canon',
    )
    expect(screen.getByTestId('community-rank-cols')).toBeInTheDocument()
    expect(screen.getAllByTestId('community-rank-row')).toHaveLength(2)
    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('Heroes vs. Villains')).toBeInTheDocument()
  })

  it('renders honest-zero approval/votes (not em-dashes) when no vote data, and dims the empty bar (regression guard for critique pass-117/118)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    // No decisive votes yet, so the bar itself stays empty/dimmed...
    expect(container.querySelector('.cp-clr-bar-fill')).toBeNull()
    expect(
      container.querySelector('.cp-clr-bar[data-empty="true"]'),
    ).not.toBeNull()
    // ...but approval% and vote count render the same honest "0" the
    // season page's own vote block uses ("0 votes so far"), not a
    // dash that reads as missing/broken data. Only the trend column
    // (no zero-vote analog) keeps the em-dash placeholder.
    expect(screen.getByText('0%')).toBeInTheDocument()
    expect(container.querySelector('.cp-clr-votes')).toHaveTextContent('0')
    expect(
      container.querySelector('.cp-clr-trend.cp-cl-cell--empty'),
    ).not.toBeNull()
    expect(container.querySelectorAll('.cp-cl-cell--empty')).toHaveLength(3)
  })

  it('renders real approval %, votes and a RankShiftPill off the trend', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', {
        approval: 0.934,
        voteCount: 12104,
        trend: 3,
      }),
    ]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    expect(screen.getByTestId('community-rank-list')).toHaveAttribute(
      'data-source',
      'votes',
    )
    // approval rounds to a whole-percent and drives the bar width
    expect(screen.getByText('93%')).toBeInTheDocument()
    const fill = container.querySelector(
      '.cp-clr-bar-fill',
    ) as HTMLElement | null
    expect(fill?.style.width).toBe('93%')
    expect(screen.getByText('12,104')).toBeInTheDocument()
    const pill = screen.getByTestId('rank-shift-pill')
    expect(pill).toHaveAttribute('data-delta', '3')
    expect(pill).toHaveAttribute('data-sentiment', 'warm-up')
  })

  it('shows an em-dash trend cell when a voted row has no baseline delta', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', {
        approval: 0.9,
        voteCount: 50,
        trend: null,
      }),
    ]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    expect(screen.queryByTestId('rank-shift-pill')).toBeNull()
    expect(container.querySelector('.cp-clr-trend.cp-cl-cell--empty')).not.toBeNull()
  })

  it('suppresses the trend pill below the vote floor even when trend is non-zero (regression guard for pass-73 HIGH)', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', {
        approval: null,
        voteCount: 0,
        trend: -38,
      }),
    ]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    expect(screen.queryByTestId('rank-shift-pill')).toBeNull()
    expect(
      container.querySelector('.cp-clr-trend.cp-cl-cell--empty'),
    ).not.toBeNull()
  })

  it('the 7d column header explains the em-dash placeholder inline (regression guard for critique pass-124)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    const header = screen.getByText('7d')
    expect(header).toHaveAttribute(
      'title',
      expect.stringContaining('Populates after the first weekly update'),
    )
    expect(header).toHaveAttribute(
      'aria-label',
      expect.stringContaining('Populates after the first weekly update'),
    )
  })

  it('live-source meta names the cadence in editorial voice, not engineering (regression guard for #256)', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', {
        approval: 0.9,
        voteCount: 50,
        trend: 2,
      }),
    ]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    const list = screen.getByTestId('community-rank-list')
    expect(list).toHaveTextContent(/Updated Thursdays · approval %/)
    expect(list).not.toHaveTextContent(/recompute/i)
  })

  it('canon-source meta does not claim zero votes exist when per-row vote counts are nonzero (regression guard for critique pass-73 MED)', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', { approval: 0.7, voteCount: 5 }),
    ]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    const list = screen.getByTestId('community-rank-list')
    expect(list).not.toHaveTextContent(/No community votes yet/i)
    expect(list).toHaveTextContent(/Mirrors the Editor's Canon/i)
  })

  it('seasons-source meta names the air-order fallback distinctly from the canon-mirror fallback', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="seasons" />,
    )
    const list = screen.getByTestId('community-rank-list')
    expect(list).toHaveTextContent(/air order/i)
  })

  it('flags the Approval header as canon-order when the list is not yet live-vote-driven (regression guard for critique pass-141)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    const header = screen.getByText('Approval')
    expect(header).toHaveTextContent('(canon order)')
  })

  it('does not flag the Approval header once the list is live-vote-driven', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', { approval: 0.9, voteCount: 50 }),
    ]
    render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    const header = screen.getByText('Approval')
    expect(header).not.toHaveTextContent('(canon order)')
  })

  it('the mobile-visible % column header carries its own label so it is not orphaned when the desktop "Approval" header hides at the 640px breakpoint (regression guard for critique pass-138)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    const pctHeader = container.querySelector('.col-pct')
    expect(pctHeader).not.toBeNull()
    expect(
      pctHeader?.querySelector('.col-pct-mobile-label'),
    ).toHaveTextContent('Appr.')
  })

  it('the mobile % column header also carries the canon-order qualifier when the list is not yet live-vote-driven, so 0%-everywhere rows are not unexplained on mobile (regression guard for critique pass-159 HIGH)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    const pctHeader = container.querySelector('.col-pct')
    expect(
      pctHeader?.querySelector('.col-pct-note'),
    ).toHaveTextContent('(canon)')
  })

  it('does not show the mobile canon-order qualifier once the list is live-vote-driven', () => {
    const entries = [
      row(1, 20, 'Heroes vs. Villains', { approval: 0.9, voteCount: 50 }),
    ]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
    )
    const pctHeader = container.querySelector('.col-pct')
    expect(pctHeader?.querySelector('.col-pct-note')).toBeNull()
  })

  it('ties the canon qualifier to the % column at desktop too, not only inside the mobile-only label (regression guard for #809, pass-157/158)', () => {
    const entries = [row(1, 20, 'Heroes vs. Villains')]
    const { container } = render(
      <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
    )
    const pctHeader = container.querySelector('.col-pct') as HTMLElement
    const note = pctHeader.querySelector('.col-pct-note')
    expect(note).toHaveTextContent('(canon)')
    // The note must not live inside .col-pct-mobile-label, which is
    // display:none above 640px — that is what left desktop reading
    // "Approval (canon order)" beside a bare, unexplained "%".
    expect(note?.closest('.col-pct-mobile-label')).toBeNull()
    expect(pctHeader).toHaveTextContent('%')

    // And the stylesheet shows the note at base (desktop) width rather
    // than gating it behind the 640px media query.
    const css = readFileSync(
      join(__dirname, '..', '..', '..', 'styles', 'canon.css'),
      'utf-8',
    )
    const base = css.slice(0, css.indexOf('@media'))
    expect(base).toMatch(/\.col-pct-note\s*{[^}]*display:\s*block/)
  })

  // Spec 57.1 (A1/A2): near-tie label on adjacent rows with real
  // vote data, within the 2-percentage-point threshold.
  describe('near-tie label', () => {
    it('marks the lower-ranked row of a narrow pair as a near-tie, not the row above it (A1)', () => {
      const entries = [
        row(1, 20, 'Heroes vs. Villains', { approval: 0.51, voteCount: 400 }),
        row(2, 1, 'Borneo', { approval: 0.49, voteCount: 380 }),
      ]
      const { container } = render(
        <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
      )
      const rows = screen.getAllByTestId('community-rank-row')
      expect(rows[0]?.querySelector('.cp-clr-neartie')).toBeNull()
      expect(rows[1]?.querySelector('.cp-clr-neartie')).not.toBeNull()
      expect(rows[1]?.querySelector('.cp-clr-neartie')).toHaveTextContent(
        'near tie',
      )
      expect(container.querySelectorAll('.cp-clr-neartie')).toHaveLength(1)
    })

    it('does not flag a pair with a wide approval gap (A2)', () => {
      const entries = [
        row(1, 20, 'Heroes vs. Villains', { approval: 0.9, voteCount: 400 }),
        row(2, 1, 'Borneo', { approval: 0.4, voteCount: 380 }),
      ]
      const { container } = render(
        <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
      )
      expect(container.querySelector('.cp-clr-neartie')).toBeNull()
    })

    it('never flags a canon-order row without real vote data, even when numerically close to its neighbor (A2)', () => {
      const entries = [
        row(1, 20, 'Heroes vs. Villains', { approval: 0.51, voteCount: 0 }),
        row(2, 1, 'Borneo', { approval: 0.49, voteCount: 0 }),
      ]
      const { container } = render(
        <CommunityRankList entries={entries} showSlug="survivor" source="canon" />,
      )
      expect(container.querySelector('.cp-clr-neartie')).toBeNull()
    })

    it('never flags the first row, since there is no row above it to compare against (A2)', () => {
      const entries = [
        row(1, 20, 'Heroes vs. Villains', { approval: 0.5, voteCount: 400 }),
      ]
      const { container } = render(
        <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
      )
      expect(container.querySelector('.cp-clr-neartie')).toBeNull()
    })

    it('does not flag a pair where only the lower row has real vote data (A2)', () => {
      const entries = [
        row(1, 20, 'Heroes vs. Villains', { approval: null, voteCount: 0 }),
        row(2, 1, 'Borneo', { approval: 0.0, voteCount: 380 }),
      ]
      const { container } = render(
        <CommunityRankList entries={entries} showSlug="survivor" source="votes" />,
      )
      expect(container.querySelector('.cp-clr-neartie')).toBeNull()
    })
  })
})
