import { IT_METHODOLOGY } from '../../constants/it'
import SectionHeader from '../ui/SectionHeader'
import NumeralGrid from '../ui/NumeralGrid'

const ITMethodology = () => {
  return (
    <section id="methodology" className="section" style={{ background: 'var(--navy)' }}>
      <div className="section-inner">
        <SectionHeader
          eyebrow="How We Deliver"
          title="Our Delivery Methodology"
          light
          titleStyle={{ fontSize: 'clamp(26px, 2.8vw, 38px)' }}
        />
        <div style={{ marginTop: '56px' }}>
          <NumeralGrid items={IT_METHODOLOGY} light />
        </div>
      </div>
    </section>
  )
}

export default ITMethodology
