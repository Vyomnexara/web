import { Link } from 'react-router-dom'
import { IT_HERO } from '../../constants/it'

/* Service keywords that drift in the hero background, each zooming in and
   out on its own cycle — same treatment as the Corporate Advisory hero.
   They live in the bands above and below the content (y 6–26% and 76–96%)
   so they never cross it. x/y in %, size in px. */
export const KEYWORDS = [
  /* Top band — 12 terms, y 6–26% */
  { text: 'Software Development', x: 12, y: 8, size: 26, dur: 12, delay: 0 },
  { text: 'APIs', x: 30, y: 20, size: 24, dur: 10, delay: -6 },
  { text: 'Cloud', x: 42, y: 8, size: 26, dur: 11, delay: -3 },
  { text: 'Data Engineering', x: 56, y: 20, size: 22, dur: 13, delay: -8 },
  { text: 'Web Applications', x: 74, y: 8, size: 26, dur: 14, delay: -4 },
  { text: 'SaaS', x: 90, y: 20, size: 24, dur: 10, delay: -1 },
  { text: 'Dashboards', x: 22, y: 26, size: 18, dur: 13, delay: -9 },
  { text: 'UI/UX', x: 6, y: 20, size: 20, dur: 11, delay: -5 },
  { text: 'DevOps', x: 64, y: 6, size: 18, dur: 12, delay: -10 },
  { text: 'AI & ML', x: 92, y: 6, size: 20, dur: 10, delay: -7 },
  { text: 'Process Automation', x: 46, y: 26, size: 18, dur: 13, delay: -11 },
  { text: 'Integrations', x: 80, y: 26, size: 20, dur: 12, delay: -7 },
  /* Bottom band — 12 terms, y 76–96% */
  { text: 'Mobile Applications', x: 18, y: 80, size: 26, dur: 15, delay: -2 },
  { text: 'ERP', x: 34, y: 92, size: 24, dur: 11, delay: -6 },
  { text: 'Databases', x: 46, y: 80, size: 26, dur: 14, delay: -8 },
  { text: 'Analytics', x: 60, y: 92, size: 22, dur: 12, delay: -4 },
  { text: 'IT Consulting', x: 76, y: 80, size: 26, dur: 14, delay: -5 },
  { text: 'E-Commerce', x: 90, y: 92, size: 24, dur: 12, delay: -3 },
  { text: 'Cloud Migration', x: 8, y: 92, size: 18, dur: 11, delay: -9 },
  { text: 'Websites', x: 30, y: 76, size: 20, dur: 13, delay: -12 },
  { text: 'CRM', x: 64, y: 76, size: 18, dur: 10, delay: -1 },
  { text: 'Managed Support', x: 92, y: 76, size: 20, dur: 13, delay: -6 },
  { text: 'Security', x: 22, y: 96, size: 18, dur: 11, delay: -4 },
  { text: 'Dedicated Teams', x: 50, y: 96, size: 18, dur: 15, delay: -10 },
]

const ITHero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Keyword cloud — service terms zooming in and out behind the content */}
      <div className="hero-keywords font-display" aria-hidden="true">
        {KEYWORDS.map(k => (
          <span
            key={k.text}
            style={{
              left: `${k.x}%`,
              top: `${k.y}%`,
              fontSize: `${k.size}px`,
              animationDuration: `${k.dur}s`,
              animationDelay: `${k.delay}s`,
            }}
          >
            {k.text}
          </span>
        ))}
      </div>

      {/* Radial glow top-right */}
      <div className="hero-glow" aria-hidden="true" />
      {/* Giant V watermark */}
      <div className="hero-v font-display select-none" aria-hidden="true">V</div>

      <div className="mx-auto w-full grid-2col relative z-10" style={{ maxWidth: '1200px' }}>
        {/* ── Left column ── */}
        <div className="hero-left">
          <h1
            className="hero-in font-display hero-headline"
            style={{ '--hero-delay': '120ms' }}
          >
            Envision. Execute.{' '}
            <em style={{ fontStyle: 'normal', color: 'var(--gold)' }}>Excel.</em>
          </h1>

          <div
            className="hero-in uppercase"
            style={{ '--hero-delay': '180ms', fontSize: '11px', letterSpacing: '3px', fontWeight: 600, color: 'var(--white)', marginBottom: '20px' }}
          >
            {IT_HERO.subtitle}
          </div>

          <p
            className="hero-in"
            style={{ '--hero-delay': '240ms', fontSize: '15px', lineHeight: 1.8, color: 'var(--white)', marginBottom: '36px', maxWidth: '520px' }}
          >
            {IT_HERO.intro}
          </p>

          <div className="hero-in flex gap-4 flex-wrap" style={{ '--hero-delay': '360ms' }}>
            <Link to="/it/services" className="btn-primary">Explore Services</Link>
            <Link to="/it/contact" className="btn-ghost">Start Conversation</Link>
          </div>
        </div>

        {/* ── Right column: capability pillars ── */}
        {/* Stat ledger — same treatment as the Corporate Advisory hero */}
        <div
          className="hero-in"
          style={{ '--hero-delay': '480ms', borderTop: '1px solid var(--border)' }}
        >
          {IT_HERO.stats.map((stat, i) => (
            <div
              key={i}
              className="hero-stat-row"
              style={{ '--hero-delay': `${520 + i * 90}ms` }}
            >
              <div className="hero-stat-number font-display">{stat.number}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ITHero
