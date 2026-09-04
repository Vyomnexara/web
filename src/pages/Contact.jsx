import PageHeader from '../components/ui/PageHeader'
import BookConsultation from '../components/sections/BookConsultation'
import Contact from '../components/sections/Contact'
import Tabs from '../components/ui/Tabs'

/* Tab ids double as URL hashes: /contact#enquiry */
const TABS = [
  { id: 'consultation', label: 'Consultation', content: <BookConsultation embedded /> },
  { id: 'enquiry', label: 'Enquiry', content: <Contact embedded view="form" /> },
  { id: 'contact-details', label: 'Contact', content: <Contact embedded view="details" /> },
]

/* One contact page for the whole firm. The page deliberately does not read the
   vertical: it sits outside /it, so the visitor names the practice through the
   enquiry form's "Enquiry For" selector rather than the route deciding. */
const ContactPage = () => (
  <main>
    <PageHeader
      image="contact.jpg"
      eyebrow={null}
      title="Engage"
      accent="Us"
      intro="Book a consultation or tell us about your requirement — corporate advisory or information technology. We respond within one working day."
    />
    <section className="section form-light" style={{ background: 'var(--white)' }}>
      <div className="section-inner">
        <Tabs ariaLabel="Contact Vyomnexara" tabs={TABS} />
      </div>
    </section>
  </main>
)

export default ContactPage
