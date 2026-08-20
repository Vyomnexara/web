import { IT_SERVICES, IT_ENGAGEMENT_MODELS } from '../../constants/it'
import PageHeader from '../../components/ui/PageHeader'
import Reveal from '../../components/ui/Reveal'
import ServiceCard from '../../components/ui/ServiceCard'
import BulletList from '../../components/ui/BulletList'
import CTABand from '../../components/ui/CTABand'
import ITMethodology from '../../components/it/ITMethodology'

const ITServicesPage = () => {
  return (
    <main>
      <PageHeader
        image="it-services.jpg"
        eyebrow={null}
        title="Our"
        accent="Services"
      />

      {/* Detailed service cards */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="section-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: '24px' }}>
            {IT_SERVICES.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="section" style={{ background: 'var(--white)', paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="section-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '24px' }}>
            {IT_ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal
                key={model.title}
                variant="up"
                delay={i * 90}
                style={{ background: 'var(--white)', border: '1px solid var(--border)', borderTop: '3px solid var(--gold)', borderRadius: '4px', padding: '32px 36px' }}
              >
                <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--navy)', marginBottom: '14px' }}>
                  {model.title}
                </div>
                <BulletList items={model.items} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery methodology — follows the engagement models */}
      <ITMethodology />

      {/* CTA */}
      <CTABand to="/it/contact">
        Not sure which service fits? <em style={{ fontStyle: 'normal' }}>Talk to us.</em>
      </CTABand>
    </main>
  )
}

export default ITServicesPage
