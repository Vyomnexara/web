import { COMPANY, FOUNDER, VISION_MISSION, VALUES, WHY_CARDS } from '../../constants'
import Reveal from '../ui/Reveal'
import Tabs from '../ui/Tabs'
import ValuesGrid from '../ui/ValuesGrid'
import VisionMissionGrid from '../ui/VisionMissionGrid'
import NumeralGrid from '../ui/NumeralGrid'

const asset = file => `${import.meta.env.BASE_URL}${file}`

const PARAGRAPHS = [
  'Vyomnexara is a Bengaluru-based body corporate operating across corporate advisory and information technology. Its corporate advisory vertical delivers company secretarial, compliance services to companies, limited liability partnerships, SEZ, GCCs, AEZ, startups and growing enterprises.',
  'The firm is led by a Fellow Member of the Institute of Company Secretaries of India and brings corporate governance, secretarial practice, banking and finance advisory and regulatory support together under one roof. We work with founders, boards, promoters and finance teams to build sound governance foundations, keep statutory compliance current, and support key corporate events across the business lifecycle, from incorporation to fundraising and beyond.',
  'Our approach is practical and process driven. We combine a working understanding of the Companies Act 2013, the LLP Act 2008, FEMA, SEBI and RBI regulations and allied laws with hands on execution, so that compliance stays predictable and management can stay focused on the business.',
]

const AboutUs = () => (
  <Reveal variant="up" style={{ maxWidth: '820px' }}>
    {PARAGRAPHS.map((para, i) => (
      <p key={i} style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)', marginBottom: '20px' }}>
        {para}
      </p>
    ))}
  </Reveal>
)

const VisionMission = () => <VisionMissionGrid items={VISION_MISSION} />

const OurValues = () => <ValuesGrid values={VALUES} />

const Management = () => (
  <Reveal variant="up" className="founder-card">
    {/* Portrait column */}
    <div className="founder-aside">
      <div className="founder-portrait">
      <picture>
        <source srcSet={asset('images/rajkiranbs.webp')} type="image/webp" />
        <img src={asset('images/rajkiranbs.png')} alt={FOUNDER.name} loading="lazy" />
      </picture>
      <div className="founder-portrait-caption">
        <div className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--white)', lineHeight: 1.15 }}>
          {FOUNDER.name}
        </div>
        <div className="uppercase" style={{ fontSize: '10px', letterSpacing: '2px', fontWeight: 500, color: 'var(--white)', marginTop: '6px' }}>
          {FOUNDER.title}
        </div>
      </div>
      </div>
      <a
        href={COMPANY.linkedin}
        target="_blank"
        rel="noreferrer"
        className="founder-linkedin"
        aria-label={`${FOUNDER.name} on LinkedIn (opens in a new tab)`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
        <span>Connect on LinkedIn</span>
      </a>
    </div>

    {/* Profile column */}
    <div className="founder-body">
      {FOUNDER.bio.map((para, i) => (
        <p
          key={i}
          style={{ fontSize: '14px', lineHeight: 1.85, color: 'var(--charcoal)', marginBottom: i < FOUNDER.bio.length - 1 ? '18px' : 0 }}
        >
          {para}
        </p>
      ))}
    </div>
  </Reveal>
)

const TheDifference = () => (
  <div style={{ background: 'var(--navy)', borderRadius: '4px', padding: 'clamp(32px, 4vw, 56px)' }}>
    <NumeralGrid items={WHY_CARDS} light />
  </div>
)

/* Tab ids double as URL hashes — the About dropdown in the navbar links to them. */
const TABS = [
  { id: 'about-us', label: 'About Us', content: <AboutUs /> },
  { id: 'management', label: 'Management', content: <Management /> },
  { id: 'vision-mission', label: 'Vision and Mission', content: <VisionMission /> },
  { id: 'values', label: 'Our Values', content: <OurValues /> },
  { id: 'the-difference', label: 'The Difference', content: <TheDifference /> },
]

const About = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="section-inner">
        <Tabs tabs={TABS} ariaLabel="About the firm" />
      </div>
    </section>
  )
}

export default About
