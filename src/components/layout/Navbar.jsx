import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../constants'
import { IT_NAV_LINKS } from '../../constants/it'
import { useIsIT, useChooser } from '../../context/VerticalContext'

/* Public assets must be resolved against the Vite base — the site is served
   from a repo subpath on GitHub Pages, so a bare "/…" 404s in production. */
const asset = file => `${import.meta.env.BASE_URL}${file}`

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  /* Gates pointer events on the mobile panel until its slide-in has finished —
     see .nav-links.nav-ready in index.css. */
  const [menuReady, setMenuReady] = useState(false)
  const { pathname } = useLocation()
  const { openChooser } = useChooser()
  const isIT = useIsIT()
  const home = isIT ? '/it' : '/'
  const links = isIT ? IT_NAV_LINKS : NAV_LINKS
  const contact = isIT ? '/it/contact' : '/contact'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Arm the panel only after the 350ms slide completes; disarm immediately on
     close so a stale tap cannot reach it on the way out. */
  useEffect(() => {
    if (!menuOpen) {
      setMenuReady(false)
      return
    }
    const t = setTimeout(() => setMenuReady(true), 380)
    return () => clearTimeout(t)
  }, [menuOpen])

  const close = () => setMenuOpen(false)
  /* A link is lit on its own route and on nested routes (the blog stays lit
     on a post page). Home only matches exactly, else it would light everywhere. */
  const isActive = href =>
    href === home ? pathname === home : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav
      className="site-nav"
      style={{
        background: scrolled ? 'rgba(11,27,61,1)' : 'rgba(11,27,61,0.97)',
        height: scrolled ? '72px' : '84px',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.25)' : 'none',
      }}
    >
      {/* Brand — opens the vertical chooser. Kept as a Link so middle-click and
          "open in new tab" still reach the vertical's home page; only the plain
          left-click is intercepted. */}
      <Link
        to={home}
        className="nav-brand"
        aria-haspopup="dialog"
        onClick={e => {
          close()
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          e.preventDefault()
          openChooser()
        }}
      >
        <img
          src={asset(isIT ? 'brand/logo-full-it-inverse.png' : 'brand/logo-full-advisory-inverse.png')}
          alt={isIT ? 'Vyomnexara Information Technology' : 'Vyomnexara Corporate Advisory'}
          className="nav-brand-logo"
        />
      </Link>

      {/* Hamburger toggle (mobile only — shown/hidden purely via CSS) */}
      <button
        className={`nav-toggle${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>

      {/* Nav links — desktop row / mobile drop panel, controlled by CSS only */}
      <ul
        className={`nav-links${menuOpen ? ' open' : ''}${menuReady ? ' nav-ready' : ''}`}
        style={{ '--nav-top': scrolled ? '72px' : '84px' }}
      >
        {links.map(link => (
          <li key={link.href}>
            <Link
              to={link.href}
              onClick={close}
              className="nav-link"
              style={{ color: isActive(link.href) ? 'var(--gold)' : '#ffffff' }}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to={contact}
            onClick={close}
            className="nav-link"
            style={{ color: isActive(contact) ? 'var(--gold)' : '#ffffff' }}
          >
            Contact
          </Link>
        </li>
        <li>
          <Link
            to={isIT ? '/' : '/it'}
            onClick={close}
            className="nav-switch"
            title={isIT ? 'Switch to Corporate Advisory' : 'Switch to Information Technology'}
          >
            <span className="nav-switch-text">
              <span className="nav-switch-kicker">Switch to</span>
              <span className="nav-switch-label">
                {isIT ? 'Corporate Advisory' : 'Information Technology'}
              </span>
              {/* Shown only in the tight 901–1010px band — see index.css */}
              <span className="nav-switch-short">{isIT ? 'Advisory' : 'IT'}</span>
            </span>
            <svg className="nav-switch-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h13l-3-3" />
              <path d="M20 16H7l3 3" />
            </svg>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
