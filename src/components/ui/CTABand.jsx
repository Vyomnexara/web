import { Link } from 'react-router-dom'
import Reveal from './Reveal'

/* Gold call-to-action band shared by every page. With no children it renders
   the standard message and contact route; pass children (and optionally `to`)
   to override the message per page. */
const CTABand = ({ to, children }) => {
  const message = children ?? (
    <>Ready to build something <em style={{ fontStyle: 'normal' }}>reliable, secure</em> and future ready?</>
  )

  return (
    <div style={{ background: 'var(--gold)', padding: '36px 5%' }}>
      <Reveal variant="up" className="cta-inner" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          className="font-display"
          style={{ fontSize: 'clamp(24px, 2.6vw, 36px)', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2, maxWidth: '580px' }}
        >
          {message}
        </div>
        <Link to={to ?? '/contact'} className="btn-navy">Start Conversation</Link>
      </Reveal>
    </div>
  )
}

export default CTABand
