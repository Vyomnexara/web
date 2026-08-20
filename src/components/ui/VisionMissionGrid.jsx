import Reveal from './Reveal'

/* Vision / Mission feature cards shared by the About tabs of both verticals.
   Items: { heading, text } */
const VisionMissionGrid = ({ items }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
    {items.map((item, i) => (
      <Reveal
        key={item.heading}
        variant="up"
        delay={i * 120}
        style={{
          background: 'var(--white)',
          border: '1px solid var(--border)',
          borderTop: '3px solid var(--gold)',
          borderRadius: '4px',
          padding: '32px 36px',
        }}
      >
        <div className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--gold)', marginBottom: '12px' }}>
          {item.heading}
        </div>
        <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--charcoal)' }}>{item.text}</p>
      </Reveal>
    ))}
  </div>
)

export default VisionMissionGrid
