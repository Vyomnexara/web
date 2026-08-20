import { COMPANY } from '../constants'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import CTABand from '../components/ui/CTABand'

const WHAT_WE_LOOK_FOR = [
  {
    title: 'Company Secretaries',
    desc: 'Qualified and semi-qualified CS professionals with exposure to Companies Act, FEMA and SEBI compliance.',
  },
  {
    title: 'Legal and Compliance Associates',
    desc: 'Law graduates and compliance specialists comfortable with contracts, filings and regulatory liaison.',
  },
]

const CareersPage = () => {
  const mailto = `mailto:${COMPANY.emailCareers}?subject=${encodeURIComponent('Career enquiry — Vyomnexara')}`
  return (
    <main>
      <PageHeader
        image="careers.jpg"
        eyebrow={null}
        title="Careers at"
        accent="Vyomnexara"
      />

      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="section-inner">
          <div className="grid-2col-start">
            <Reveal variant="left">
              <p style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)', marginBottom: '18px' }}>
                Vyomnexara is a young, partner-led firm working with founders, boards and finance teams across
                startups, joint ventures and listed companies. The work is hands on and varied — incorporations,
                fundraises, secretarial audits, cross-border filings and board governance — with direct exposure to
                clients and to the Managing Partner.
              </p>
              <p style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)' }}>
                We do not always have an open listing, but we are always interested in meeting good people. If the
                work described here sounds like you, send us your CV and a short note on what you would like to do.
              </p>
              <a href={mailto} className="btn-navy" style={{ marginTop: '28px' }}>
                Send your CV
              </a>
              <div style={{ fontSize: '13px', color: 'var(--charcoal-light)', marginTop: '12px' }}>
                {COMPANY.emailCareers}
              </div>
            </Reveal>

            <div className="flex flex-col" style={{ gap: '16px' }}>
              {WHAT_WE_LOOK_FOR.map((role, i) => (
                <Reveal
                  key={role.title}
                  variant="right"
                  delay={i * 90}
                  style={{
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderLeft: '3px solid var(--gold)',
                    borderRadius: '4px',
                    padding: '24px 28px',
                  }}
                >
                  <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>
                    {role.title}
                  </div>
                  <p style={{ fontSize: '13px', lineHeight: 1.75, color: 'var(--charcoal-light)' }}>{role.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  )
}

export default CareersPage
