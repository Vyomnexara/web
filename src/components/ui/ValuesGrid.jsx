import Reveal from './Reveal'

/* Letter-circle values grid shared by the About tabs of both verticals.
   Values: { letter, title, desc } */
const ValuesGrid = ({ values }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px 48px' }}>
    {values.map((value, i) => (
      <Reveal key={value.title} variant="up" delay={i * 80} className="flex items-start" style={{ gap: '18px' }}>
        <div
          className="font-display flex items-center justify-center shrink-0"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'var(--navy)',
            border: '2px solid var(--gold)',
            fontSize: '20px',
            fontWeight: 700,
            color: 'var(--gold)',
          }}
        >
          {value.letter}
        </div>
        <div>
          <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>
            {value.title}
          </div>
          <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--charcoal-light)' }}>{value.desc}</p>
        </div>
      </Reveal>
    ))}
  </div>
)

export default ValuesGrid
