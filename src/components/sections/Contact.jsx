import {
  ADVISORY_SERVICE_OPTIONS,
  COMPANY,
  IT_SERVICE_OPTIONS,
} from '../../constants'
import { useIsIT, useVertical } from '../../context/VerticalContext'
import { useContactForm } from '../../hooks/useContactForm'
import { HONEYPOT_FIELD } from '../../lib/api/contact'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { Field, Input, Textarea, SegmentedControl, Honeypot, FormNotice, MultiSelect } from '../ui/form'

const linkStyle = { color: 'inherit', textDecoration: 'none' }

const CONTACT_DETAILS = [
  {
    label: 'Registered Office',
    value: COMPANY.address,
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </>
    ),
  },
  {
    label: 'Phone',
    value: <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} style={linkStyle}>{COMPANY.phone}</a>,
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />,
  },
  {
    label: 'Email',
    value: (
      <>
        <a href={`mailto:${COMPANY.email}`} style={linkStyle}>{COMPANY.email}</a>
        <br />
        <a href={`mailto:${COMPANY.emailPartner}`} style={linkStyle}>{COMPANY.emailPartner}</a>
      </>
    ),
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />,
  },
  {
    label: 'Website',
    value: <a href={`https://${COMPANY.website}`} style={linkStyle}>{COMPANY.website}</a>,
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />,
  },
]

const FIELDS = [
  { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name' },
  { id: 'company', label: 'Company / Organisation', type: 'text', placeholder: 'Company name' },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
  { id: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210', optional: true },
]

const AUTOCOMPLETE = {
  name: 'name',
  company: 'organization',
  email: 'email',
  phone: 'tel',
}

const VERTICAL_OPTIONS = [
  { key: 'advisory', label: 'Corporate Advisory' },
  { key: 'it', label: 'Information Technology' },
]

/* Section frame; when `embedded` (inside the Contact page tabs) the outer
   section, inner wrapper and header are dropped and only the content renders. */
const Frame = ({ embedded, children }) =>
  embedded ? (
    <div>{children}</div>
  ) : (
    <section id="contact" className="section" style={{ background: 'var(--navy)' }}>
      <div className="section-inner">{children}</div>
    </section>
  )

/* `view`: 'both' (form + details side by side), 'form' or 'details' alone. */
const Contact = ({ embedded = false, view = 'both' }) => {
  const isIT = useIsIT()
  const vertical = useVertical()
  const {
    form,
    errors,
    feedback,
    vertical: selectedVertical,
    chooseVertical,
    setField,
    setServices,
    submit,
    isSubmitting,
  } = useContactForm(vertical)

  const serviceOptions =
    selectedVertical === 'it' ? IT_SERVICE_OPTIONS : ADVISORY_SERVICE_OPTIONS

  return (
    <Frame embedded={embedded}>
        {!embedded && (
          <SectionHeader
            eyebrow="Get in Touch"
            title="Engage Vyomnexara"
            subtitle={
              isIT
                ? 'Whether you need a new build, a dedicated team, an audit of an existing system, or ongoing managed support, reach out and we will revert within one business day.'
                : 'Whether you need ongoing retainer support, a Virtual Company Secretary, a project mandate, or a one-time advisory opinion, reach out and we will revert within one business day.'
            }
            light
          />
        )}

        <div
          className={view === 'form' ? undefined : 'grid-2col-start'}
          style={{ marginTop: embedded ? 0 : '56px', maxWidth: view === 'form' ? '760px' : undefined }}
        >
          {/* Form */}
          {view !== 'details' && (
          <Reveal variant="left">
            <form onSubmit={submit} noValidate className="flex flex-col" style={{ gap: '18px' }}>
              <Field id="contact-vertical" label="Enquiry For">
                <SegmentedControl
                  label="Enquiry for"
                  options={VERTICAL_OPTIONS.map(({ key, label }) => ({ value: key, label }))}
                  value={selectedVertical}
                  onChange={chooseVertical}
                  disabled={isSubmitting}
                />
              </Field>

              {FIELDS.map(({ id, label, type, placeholder, optional }) => (
                <Field key={id} id={`contact-${id}`} label={label} optional={optional} error={errors[id]}>
                  {props => (
                    <Input
                      {...props}
                      name={id}
                      type={type}
                      autoComplete={AUTOCOMPLETE[id]}
                      placeholder={placeholder}
                      value={form[id]}
                      onChange={setField(id)}
                      disabled={isSubmitting}
                    />
                  )}
                </Field>
              ))}

              <Field id="contact-services" label="Services Required">
                <MultiSelect
                  options={serviceOptions}
                  value={form.services}
                  onChange={setServices}
                  disabled={isSubmitting}
                  placeholder="Select one or more services…"
                />
              </Field>

              <Field id="contact-message" label="Message" error={errors.message}>
                {props => (
                  <Textarea
                    {...props}
                    name="message"
                    placeholder="Brief description of your requirement..."
                    value={form.message}
                    onChange={setField('message')}
                    disabled={isSubmitting}
                  />
                )}
              </Field>

              <Honeypot
                id="contact-website"
                name={HONEYPOT_FIELD}
                value={form[HONEYPOT_FIELD]}
                onChange={setField(HONEYPOT_FIELD)}
              />

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', opacity: isSubmitting ? 0.65 : 1 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending…' : 'Send Enquiry'}
              </button>

              {feedback && (
                <FormNotice tone={feedback.type === 'success' ? 'success' : 'error'}>
                  {feedback.text}
                  {feedback.type === 'error' && feedback.retryable && (
                    <>
                      {' '}
                      Or email us directly at{' '}
                      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                    </>
                  )}
                </FormNotice>
              )}
            </form>
          </Reveal>
          )}

          {/* Details */}
          {view !== 'form' && (
          <Reveal variant="right" className="contact-details">
            {CONTACT_DETAILS.map(({ label, value, icon }) => (
              <div key={label} className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="var(--gold)" fill="none" style={{ width: '20px', height: '20px' }}>
                    {icon}
                  </svg>
                </div>
                <div>
                  <div className="contact-detail-label">{label}</div>
                  <div className="contact-detail-value">{value}</div>
                </div>
              </div>
            ))}
          </Reveal>
          )}

          {/* Map — shown with the details */}
          {view === 'details' && (
            <Reveal variant="up" delay={120} className="contact-map">
              <iframe
                title="Vyomnexara office on Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="contact-map-link"
              >
                Open in Google Maps &rarr;
              </a>
            </Reveal>
          )}
        </div>
    </Frame>
  )
}

export default Contact
