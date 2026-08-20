import { IT_INDUSTRIES } from '../../constants/it'
import SectionHeader from '../ui/SectionHeader'
import NumeralGrid from '../ui/NumeralGrid'

const ITIndustries = () => {
  return (
    <section id="industries" className="section" style={{ background: 'var(--white)' }}>
      <div className="section-inner">
        <SectionHeader eyebrow="Where We Work" title="Industries We Serve" />
        <div style={{ marginTop: '56px' }}>
          <NumeralGrid items={IT_INDUSTRIES.map(ind => ({ title: ind.name, desc: ind.items.join(' · ') }))} />
        </div>
      </div>
    </section>
  )
}

export default ITIndustries
