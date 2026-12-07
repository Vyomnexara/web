import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IT_NAV_LINKS } from '../../constants/it'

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
  const home = '/'
  const links = IT_NAV_LINKS
  const contact = '/contact'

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
      <Link to={home} className="nav-brand" onClick={close}>
        <img
          src={asset('brand/logo-full-llp-inverse.png')}
          alt="Vyomnexara Consulting LLP"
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
      </ul>
    </nav>
  )
}

export default Navbar
