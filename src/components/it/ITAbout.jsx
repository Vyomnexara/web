import { IT_ABOUT_PARAGRAPHS, IT_VISION_MISSION, IT_VALUES, IT_WHY_CARDS } from '../../constants/it'
import Tabs from '../ui/Tabs'
import Reveal from '../ui/Reveal'
import ValuesGrid from '../ui/ValuesGrid'
import VisionMissionGrid from '../ui/VisionMissionGrid'
import NumeralGrid from '../ui/NumeralGrid'

const AboutUs = () => (
  <Reveal variant="left">
    {IT_ABOUT_PARAGRAPHS.map((para, i) => (
      <p key={i} style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)', marginBottom: '20px' }}>
        {para}
      </p>
    ))}
  </Reveal>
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
