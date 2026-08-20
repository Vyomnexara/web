import { IT_ABOUT_PARAGRAPHS, IT_VISION_MISSION, IT_HERO, IT_VALUES, IT_WHY_CARDS } from '../../constants/it'
import Tabs from '../ui/Tabs'
import Reveal from '../ui/Reveal'
import ValuesGrid from '../ui/ValuesGrid'
import VisionMissionGrid from '../ui/VisionMissionGrid'
import NumeralGrid from '../ui/NumeralGrid'

const AboutUs = () => (
  <div className="grid-2col-start">
    <Reveal variant="left">
      {IT_ABOUT_PARAGRAPHS.map((para, i) => (
        <p key={i} style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)', marginBottom: '20px' }}>
          {para}
        </p>
      ))}
    </Reveal>

    {/* Capability pillars */}
    <Reveal
      variant="right"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', alignContent: 'start' }}
    >
      {IT_HERO.stats.map(pillar => (
        <div
          key={pillar.number}
          style={{ background: 'var(--navy)', border: '1px solid var(--border)', borderRadius: '4px', padding: '28px 24px' }}
        >
          <div className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--gold)', marginBottom: '8px' }}>
            {pillar.number}
          </div>
          <p style={{ fontSize: '12px', lineHeight: 1.7, color: 'var(--white)' }}>{pillar.label}</p>
        </div>
      ))}
    </Reveal>
  </div>
)

const VisionMission = () => <VisionMissionGrid items={IT_VISION_MISSION} />

const OurValues = () => <ValuesGrid values={IT_VALUES} />

const TheDifference = () => (
  <div style={{ background: 'var(--navy)', borderRadius: '4px', padding: 'clamp(32px, 4vw, 56px)' }}>
    <NumeralGrid items={IT_WHY_CARDS} light />
  </div>
)

/* Tab ids double as URL hashes — the About dropdown in the navbar links to them. */
const TABS = [
  { id: 'about-us', label: 'About Us', content: <AboutUs /> },
  { id: 'vision-mission', label: 'Vision and Mission', content: <VisionMission /> },
  { id: 'values', label: 'Our Values', content: <OurValues /> },
  { id: 'the-difference', label: 'The Difference', content: <TheDifference /> },
]

const ITAbout = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="section-inner">
        <Tabs tabs={TABS} ariaLabel="About the practice" />
      </div>
    </section>
  )
}

export default ITAbout
