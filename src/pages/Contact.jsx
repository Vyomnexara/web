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

const ContactPage = () => {
  return (
    <main>
      <PageHeader
        image="contact.jpg"
        eyebrow={null}
        title="Engage"
        accent="Us"
      />
      <section className="section form-light" style={{ background: 'var(--white)' }}>
        <div className="section-inner">
          <Tabs ariaLabel="Contact the firm" tabs={TABS} />
        </div>
      </section>
    </main>
  )
}

export default ContactPage
