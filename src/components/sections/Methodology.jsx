import { METHODOLOGY } from '../../constants'
import SectionHeader from '../ui/SectionHeader'
import NumeralGrid from '../ui/NumeralGrid'

const Methodology = () => {
  return (
    <section id="methodology" className="section" style={{ background: 'var(--navy)' }}>
      <div className="section-inner">
        <SectionHeader
          title="Our Engagement Methodology"
          light
          titleStyle={{ fontSize: 'clamp(26px, 2.8vw, 38px)' }}
        />
        <div style={{ marginTop: '56px' }}>
          <NumeralGrid items={METHODOLOGY} light />
        </div>
      </div>
    </section>
  )
}

export default Methodology
