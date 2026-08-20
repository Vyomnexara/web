/* Scrolling service-line marquee on the home pages. Mobile only: it rides
   directly under the fixed navbar; on desktop it does not render at all
   (see .ticker-rail in index.css). */
const Ticker = ({ items }) => {
  // Duplicate so the -50% translate loops seamlessly
  const doubled = [...items, ...items]

  return (
    <div
      className="ticker-rail overflow-hidden"
      style={{ background: 'var(--navy)', padding: '14px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="flex ticker-animate" style={{ whiteSpace: 'nowrap' }}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center uppercase"
            style={{ gap: '16px', padding: '0 32px', fontSize: '11px', letterSpacing: '2px', fontWeight: 600, color: 'var(--white)' }}
          >
            <span style={{ width: '5px', height: '5px', background: 'var(--gold)', borderRadius: '50%', flexShrink: 0 }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Ticker
