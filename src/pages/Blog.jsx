import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'

/* No technology feed exists yet, so the Newsroom holds a placeholder. */
const Newsroom = () => (
  <main>
    <PageHeader eyebrow={null} title="Technology" accent="Newsroom" />

    <section className="newsroom-band" style={{ background: 'var(--off-white)' }}>
      <div className="section-inner">
        <Reveal variant="up" className="newsroom-soon">
          <div className="newsroom-soon-mark" />
          <h2 className="font-display newsroom-soon-title">Coming soon</h2>
          <p className="newsroom-soon-text">
            Technology and telecom updates are on their way.
          </p>
        </Reveal>
      </div>
    </section>
  </main>
)

export default Newsroom
