import Reveal from './Reveal'

/* "Gold numeral + title + text" open grid — the Engagement Methodology
   pattern, shared by both methodologies, both Industries sections and the
   About "The Difference" tabs. `light` renders white text for navy
   backgrounds. Items: { num?, title, desc } — num falls back to 01, 02… */
const NumeralGrid = ({ items, light = false }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px 56px' }}>
    {items.map((item, i) => (
      <Reveal key={item.title} variant="up" delay={i * 80} className="flex items-start" style={{ gap: '20px' }}>
        <div className="font-display shrink-0" style={{ fontSize: '40px', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>
          {item.num ?? String(i + 1).padStart(2, '0')}
        </div>
        <div>
          <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: light ? 'var(--white)' : 'var(--navy)', marginBottom: '8px' }}>
            {item.title}
          </div>
          <p style={{ fontSize: '13px', lineHeight: 1.7, color: light ? 'var(--white)' : 'var(--charcoal)' }}>
            {item.desc}
          </p>
        </div>
      </Reveal>
    ))}
  </div>
)

export default NumeralGrid
