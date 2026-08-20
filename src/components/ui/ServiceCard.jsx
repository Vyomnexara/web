import Reveal from './Reveal'
import BulletList from './BulletList'

/* Detailed service card shared by both verticals' Services pages.
   Service: { slug, title, desc, items, icon } */
const ServiceCard = ({ service, index }) => (
  <Reveal
    variant="up"
    delay={(index % 2) * 90}
    id={service.slug}
    style={{
      background: 'var(--white)',
      border: '1px solid var(--border)',
      borderBottom: '3px solid var(--gold)',
      borderRadius: '4px',
      padding: '40px 36px',
      scrollMarginTop: '90px',
    }}
  >
    <div className="flex items-center" style={{ gap: '16px', marginBottom: '18px' }}>
      <div
        className="flex items-center justify-center shrink-0"
        style={{ width: '48px', height: '48px', background: 'var(--navy)', borderRadius: '4px' }}
      >
        <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="var(--gold)" fill="none" style={{ width: '24px', height: '24px' }}>
          {service.icon}
        </svg>
      </div>
      <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2 }}>
        {service.title}
      </div>
    </div>

    <p style={{ fontSize: '13px', lineHeight: 1.8, color: 'var(--charcoal-light)', marginBottom: '22px' }}>
      {service.desc}
    </p>

    <BulletList items={service.items} />
  </Reveal>
)

export default ServiceCard
