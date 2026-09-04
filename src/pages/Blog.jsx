import { useMemo, useState } from 'react'
import { useVertical } from '../context/VerticalContext'
import { useNews, useNewsCategories } from '../hooks/useNews'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'

/* Scraped titles carry the source's own HTML entities (₹ as &#8377; and so
   on). The value is rendered as text, never as markup, so decoding it through
   a detached textarea is safe. */
const decodeEntities = value => {
  if (!value || !value.includes('&')) return value ?? ''
  const el = document.createElement('textarea')
  el.innerHTML = value
  return el.value
}

const formatDate = value => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/* Articles arrive newest-first; grouping preserves that order so the day
   headings read down the page in the same sequence. */
const groupByDate = articles => {
  const groups = []
  const index = new Map()

  for (const article of articles) {
    const key = article.publishedAt ?? 'undated'
    let group = index.get(key)
    if (!group) {
      group = { key, label: article.publishedAt ? formatDate(article.publishedAt) : 'Recently published', items: [] }
      index.set(key, group)
      groups.push(group)
    }
    group.items.push(article)
  }

  return groups
}

const PAGE_SIZE = 25

const Newsroom = () => {
  const vertical = useVertical()

  /* The scraped feed is corporate-regulatory (RBI, SEBI, the exchanges, the
     tribunals), so it belongs to advisory. IT has no feed of its own yet and
     shows a placeholder rather than borrowing advisory's. */
  const isAdvisory = vertical !== 'it'

  const categories = useNewsCategories({ enabled: isAdvisory })
  const [category, setCategory] = useState(null)
  const { articles, status } = useNews({ category, enabled: isAdvisory })

  /* Paging is reset by the same handler that changes the filter, so no
     effect is needed to keep the two in step. Clamping below also covers the
     case where a filter returns fewer pages than the one before it. */
  const [page, setPage] = useState(0)

  const pageCount = Math.max(1, Math.ceil(articles.length / PAGE_SIZE))
  const current = Math.min(page, pageCount - 1)
  const start = current * PAGE_SIZE

  /* The whole window arrives in one response, so paging is a slice rather
     than a refetch — page flips are instant and cost no request. */
  const pageItems = useMemo(
    () => articles.slice(start, start + PAGE_SIZE),
    [articles, start],
  )
  const groups = useMemo(() => groupByDate(pageItems), [pageItems])

  /* A new filter always starts at page one — otherwise switching away and
     back would restore a page index that belonged to the old result set. */
  const selectCategory = name => {
    setCategory(name)
    setPage(0)
  }

  const goTo = next => {
    setPage(next)
    /* Paging keeps the filter bar in view rather than stranding the reader
       mid-list at the previous scroll depth. */
    document.querySelector('.newsroom-band')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      {vertical === 'it'
        ? <PageHeader eyebrow={null} title="Technology" accent="Newsroom" />
        : <PageHeader eyebrow={null} accent="Newsroom" />}

      <section className="newsroom-band" style={{ background: 'var(--off-white)' }}>
        <div className="section-inner">
          {!isAdvisory ? (
            <Reveal variant="up" className="newsroom-soon">
              <div className="newsroom-soon-mark" />
              <h2 className="font-display newsroom-soon-title">Coming soon</h2>
              <p className="newsroom-soon-text">
                Technology and telecom updates are on their way. In the meantime, the
                corporate advisory newsroom carries the regulatory feed.
              </p>
            </Reveal>
          ) : (
          <>
          <p className="newsroom-intro">
            Regulatory updates gathered daily from the official sources — RBI, SEBI,
            the exchanges and the tribunals. Every headline links straight to the issuing
            authority.
          </p>

          {categories.length > 0 && (
            <div className="newsroom-tags">
              <button
                type="button"
                className={`newsroom-tag${category === null ? ' is-active' : ''}`}
                onClick={() => selectCategory(null)}
              >
                All
              </button>
              {categories.map(name => (
                <button
                  key={name}
                  type="button"
                  className={`newsroom-tag${category === name ? ' is-active' : ''}`}
                  onClick={() => selectCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}

          {status === 'loading' && (
            <div className="newsroom-loading" role="status" aria-live="polite">
              <span className="newsroom-spinner" aria-hidden="true" />
              <span>Loading updates…</span>
            </div>
          )}

          {status === 'error' && (
            <p className="newsroom-notice">
              Could not load updates. Please refresh to try again.
            </p>
          )}

          {status === 'ready' && articles.length === 0 && (
            <Reveal variant="up" className="newsroom-soon">
              <h2 className="font-display newsroom-soon-title">Nothing yet</h2>
              <p className="newsroom-soon-text">
                {category
                  ? 'No updates under this category in the current window.'
                  : 'The next update round has not published anything yet. Please check back shortly.'}
              </p>
            </Reveal>
          )}

          {groups.map((group, gi) => (
            <Reveal key={group.key} variant="up" delay={Math.min(gi, 6) * 60} className="newsroom-day">
              <h2 className="newsroom-day-label">{group.label}</h2>

              <ul className="newsroom-list">
                {group.items.map(article => (
                  <li key={article.url} className="newsroom-item">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="newsroom-item-link"
                    >
                      <span className="newsroom-item-source">
                        {article.sourceName}
                        {article.feed && <span className="newsroom-item-feed">{article.feed}</span>}
                      </span>
                      <span className="newsroom-item-title">{decodeEntities(article.title)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          {status === 'ready' && pageCount > 1 && (
            <nav className="newsroom-pager" aria-label="Newsroom pages">
              <button
                type="button"
                className="newsroom-page-btn"
                onClick={() => goTo(current - 1)}
                disabled={current === 0}
              >
                ← Previous
              </button>

              <span className="newsroom-page-status">
                Page {current + 1} of {pageCount}
              </span>

              <button
                type="button"
                className="newsroom-page-btn"
                onClick={() => goTo(current + 1)}
                disabled={current >= pageCount - 1}
              >
                Next →
              </button>
            </nav>
          )}
          </>
          )}
        </div>
      </section>
    </main>
  )
}

export default Newsroom
