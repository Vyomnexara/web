import { useVertical } from '../context/VerticalContext'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'

const Blog = () => {
  const vertical = useVertical()

  return (
    <main>
      {vertical === 'it'
        ? <PageHeader eyebrow={null} title="Technology" accent="Newsroom" />
        : <PageHeader eyebrow={null} accent="Newsroom" />}

      {/* Newsroom body — placeholder until the first articles are published.
          The post list, tag filter and pagination live in git history and in
          the hooks (useBlog) if they need to come back. */}
      <section className="newsroom-band" style={{ background: 'var(--off-white)' }}>
        <Reveal variant="up" className="newsroom-soon">
          <h2 className="font-display newsroom-soon-title">Coming soon</h2>
        </Reveal>
      </section>
    </main>
  )
}

export default Blog
