import { INDUSTRIES } from '../../constants'
import NumeralGrid from '../ui/NumeralGrid'

const Industries = () => {
  return (
    <section id="industries" className="section" style={{ background: 'var(--white)' }}>
      <div className="section-inner">
        <NumeralGrid items={INDUSTRIES.map(ind => ({ title: ind.name, desc: ind.items.join(' · ') }))} />
      </div>
    </section>
  )
}

export default Industries
