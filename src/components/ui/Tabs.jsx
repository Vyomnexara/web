import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * Hash-driven tab strip. Each tab's `id` doubles as the URL hash (/about#values),
 * so nav dropdown links open the matching tab directly and the ScrollManager
 * scrolls the strip into view. The tab buttons carry the ids so they are the
 * scroll targets. Arrow keys move between tabs.
 */
const Tabs = ({ tabs, ariaLabel = 'Sections', light = false }) => {
  const { hash, pathname } = useLocation()
  const navigate = useNavigate()
  const listRef = useRef(null)

  const current = hash.slice(1)
  const active = tabs.find(t => t.id === current) ?? tabs[0]

  const select = id => {
    if (id !== active.id) navigate(`${pathname}#${id}`, { replace: true })
  }

  const onKeyDown = e => {
    const idx = tabs.findIndex(t => t.id === active.id)
    let next = null
    if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length]
    if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length]
    if (e.key === 'Home') next = tabs[0]
    if (e.key === 'End') next = tabs[tabs.length - 1]
    if (!next) return
    e.preventDefault()
    select(next.id)
    listRef.current?.querySelector(`#${next.id}`)?.focus()
  }

  /* A hash that names a tab should land on the strip, not on nothing. */
  useEffect(() => {
    if (current && tabs.some(t => t.id === current)) {
      document.getElementById(current)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [current]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`tabs${light ? ' tabs-light' : ''}`}>
      <div className="tabs-list" role="tablist" aria-label={ariaLabel} ref={listRef} onKeyDown={onKeyDown}>
        {tabs.map(t => {
          const isActive = t.id === active.id
          return (
            <button
              key={t.id}
              id={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${t.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              className={`tab${isActive ? ' active' : ''} nav-anchor`}
              onClick={() => select(t.id)}
            >
              {t.label}
            </button>
          )
        })}
      </div>
      <div
        key={active.id}
        id={`${active.id}-panel`}
        role="tabpanel"
        aria-labelledby={active.id}
        className="tab-panel"
      >
        {active.content}
      </div>
    </div>
  )
}

export default Tabs
