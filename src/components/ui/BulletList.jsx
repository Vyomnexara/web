/* Gold-dot bullet list shared by service cards, engagement models and the
   technology stack, so every list renders the same dot, size and rhythm. */
const BulletList = ({ items }) => (
  <ul className="flex flex-col" style={{ gap: '8px', listStyle: 'none' }}>
    {items.map(item => (
      <li key={item} style={{ fontSize: '13px', color: 'var(--charcoal)', paddingLeft: '16px', position: 'relative', lineHeight: 1.6 }}>
        <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold)' }} />
        {item}
      </li>
    ))}
  </ul>
)

export default BulletList
