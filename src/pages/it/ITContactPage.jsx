import PageHeader from '../../components/ui/PageHeader'
import BookConsultation from '../../components/sections/BookConsultation'
import Contact from '../../components/sections/Contact'
import Tabs from '../../components/ui/Tabs'

/* Tab ids double as URL hashes: /it/contact#enquiry */
const TABS = [
  { id: 'consultation', label: 'Consultation', content: <BookConsultation embedded /> },
  { id: 'enquiry', label: 'Enquiry', content: <Contact embedded view="form" /> },
  { id: 'contact-details', label: 'Contact', content: <Contact embedded view="details" /> },
]

const ITContactPage = () => {
  return (
    <main>
      <PageHeader
        image="it-contact.jpg"
        title="Engage"
        accent="Us"
        intro="Book a consultation or tell us about your project. We respond within one working day."
      />
      <section className="section form-light" style={{ background: 'var(--white)' }}>
        <div className="section-inner">
          <Tabs ariaLabel="Contact the practice" tabs={TABS} />
        </div>
      </section>
    </main>
  )
}

export default ITContactPage
