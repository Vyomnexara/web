import { useEffect, useMemo } from 'react'
import { useIsIT, useVertical } from '../../context/VerticalContext'
import { useConsultationBooking } from '../../hooks/useConsultationBooking'
import { HONEYPOT_FIELD } from '../../lib/api/consultations'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { Field, Input, Textarea, Honeypot, FormNotice, Calendar, ChoiceChips } from '../ui/form'

const IST = 'Asia/Kolkata'

const slotTime = iso =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: IST,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso))

const fullWhen = iso =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: IST,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(iso))

const FIELDS = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
  { id: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 00000 00000', autoComplete: 'tel', optional: true },
  { id: 'company', label: 'Company', type: 'text', placeholder: 'Your organisation', autoComplete: 'organization', optional: true },
]

/* Section frame; when `embedded` (inside the Contact page tabs) the outer
   section, inner wrapper and header are dropped and only the content renders. */
const Frame = ({ embedded, children }) =>
  embedded ? (
    <div>{children}</div>
  ) : (
    <section id="book" className="section" style={{ background: 'var(--navy)' }}>
      <div className="section-inner">{children}</div>
    </section>
  )

const BookConsultation = ({ embedded = false }) => {
  const isIT = useIsIT()
  const vertical = useVertical()

  const {
    from,
    windowDays,
    openDays,
    timezone,
    loading,
    loadError,
    retry,
    selectedDate,
    setSelectedDate,
    slot,
    chooseSlot,
    form,
    setField,
    errors,
    status,
    confirmation,
    submit,
    reset,
    payment,
    paymentError,
    retryPayment,
  } = useConsultationBooking(vertical)

  // Land on the first day that has something free rather than an empty one.
  useEffect(() => {
    if (!selectedDate && openDays.length > 0) {
      setSelectedDate(openDays[0].date)
    }
  }, [openDays, selectedDate, setSelectedDate])

  const activeDay = useMemo(
    () => openDays.find(day => day.date === selectedDate) ?? null,
    [openDays, selectedDate],
  )

  const isSubmitting = status === 'submitting'

  // Fees are per vertical: corporate advisory is paid, IT is free. Shown on
  // the button so the charge is never a surprise at checkout.
  const feePaise = payment?.feeByVertical?.[vertical] ?? 0
  const fee =
    feePaise > 0
      ? new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: payment.currency ?? 'INR',
          maximumFractionDigits: 0,
        }).format(feePaise / 100)
      : null

  const panelStyle = {
    maxWidth: '620px',
    margin: '0 auto',
    textAlign: 'center',
    padding: '48px 32px',
    border: '1px solid rgba(197,160,89,0.3)',
    borderTop: '3px solid var(--gold)',
    borderRadius: '4px',
    background: 'var(--form-surface)',
  }

  const bodyText = {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    lineHeight: 1.7,
    color: 'var(--form-text)',
  }

  if (status === 'paying') {
    return (
      <Frame embedded={embedded}>
        <Reveal>
          <div style={panelStyle}>
            <p className="form-label" style={{ marginBottom: '18px' }}>Payment</p>
            <p style={bodyText}>Opening the payment window…</p>
          </div>
        </Reveal>
      </Frame>
    )
  }

  if (status === 'verifying') {
    return (
      <Frame embedded={embedded}>
        <Reveal>
          <div style={panelStyle}>
            <p className="form-label" style={{ marginBottom: '18px' }}>Almost there</p>
            <p style={bodyText}>
              Your payment went through and we are confirming it now. Your slot is
              held — you will get an email once it settles, usually within a minute.
            </p>
          </div>
        </Reveal>
      </Frame>
    )
  }

  if (status === 'unpaid' && confirmation?.reference) {
    return (
      <Frame embedded={embedded}>
        <Reveal>
          <div style={panelStyle}>
            <p className="form-label" style={{ marginBottom: '18px' }}>
              Payment pending
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(24px, 3.5vw, 32px)',
                fontWeight: 700,
                color: 'var(--form-text)',
                marginBottom: '16px',
              }}
            >
              Your slot is held
            </h2>
            <p style={{ ...bodyText, marginBottom: '10px' }}>
              {fullWhen(confirmation.startsAt)}
            </p>
            <p style={{ ...bodyText, fontSize: '13px' }}>
              Complete payment to confirm it. The hold is released if payment is
              not completed.
            </p>
            {paymentError && (
              <div style={{ marginTop: '18px' }}>
                <FormNotice tone="error">{paymentError}</FormNotice>
              </div>
            )}
            <button
              type="button"
              onClick={retryPayment}
              className="btn-ghost"
              style={{ marginTop: '24px' }}
            >
              Complete payment
            </button>
          </div>
        </Reveal>
      </Frame>
    )
  }

  if (status === 'success' && confirmation?.reference) {
    return (
      <Frame embedded={embedded}>
          <Reveal>
            <div
              style={{
                maxWidth: '620px',
                margin: '0 auto',
                textAlign: 'center',
                padding: '48px 32px',
                border: '1px solid rgba(197,160,89,0.3)',
                borderTop: '3px solid var(--gold)',
                borderRadius: '4px',
                background: 'var(--form-surface)',
              }}
            >
              <p className="form-label" style={{ marginBottom: '18px' }}>Confirmed</p>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(28px, 4vw, 38px)',
                  fontWeight: 700,
                  color: 'var(--form-text)',
                  marginBottom: '16px',
                }}
              >
                Your consultation is booked
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: 'var(--gold)',
                  marginBottom: '10px',
                }}
              >
                {fullWhen(confirmation.startsAt)}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  lineHeight: 1.7,
                  color: 'var(--form-text)',
                }}
              >
                A confirmation email is on its way, with a link to cancel if your
                plans change.
                <br />
                Reference: {confirmation.reference}
              </p>
              <button
                type="button"
                onClick={reset}
                className="btn-ghost"
                style={{ marginTop: '28px' }}
              >
                Book another
              </button>
            </div>
          </Reveal>
      </Frame>
    )
  }

  return (
    <Frame embedded={embedded}>
        {!embedded && (
          <SectionHeader
            eyebrow="Consultation"
            title="Book a Conversation"
            subtitle={
              isIT
                ? 'Pick a time that suits you and we will talk through your build, your team, or the system you need reviewed.'
                : 'Pick a time that suits you and we will talk through your mandate, your compliance position, or the opinion you need.'
            }
            light
          />
        )}

        <div style={{ marginTop: embedded ? 0 : '56px' }}>
          {loading ? (
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--form-text)',
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              Loading available times…
            </p>
          ) : loadError ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <p className="field-error" style={{ fontSize: '13px', marginBottom: '16px' }}>
                {loadError.message}
              </p>
              <button type="button" onClick={() => retry()} className="btn-ghost">
                Try again
              </button>
            </div>
          ) : openDays.length === 0 ? (
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--form-text)',
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              There are no free slots in the next 30 days. Please use the
              contact form below and we will find a time.
            </p>
          ) : (
            <div
              className="grid-2col-start"
              style={{ gap: '48px', alignItems: 'start' }}
            >
              {/* Calendar. minWidth 0 lets the scrolling day row shrink with
                  the column instead of forcing it wider than its 1fr share. */}
              <Reveal variant="left" style={{ minWidth: 0 }}>
                <div className="flex flex-col" style={{ gap: '24px', minWidth: 0 }}>
                  <div>
                    <Calendar
                      from={from}
                      days={windowDays}
                      available={openDays.map(d => d.date)}
                      value={selectedDate}
                      onChange={date => {
                        setSelectedDate(date)
                        chooseSlot(null)
                      }}
                    />
                  </div>

                  <div>
                    <p className="form-label" style={{ marginBottom: '12px' }}>
                      Choose a time · {timezone.replace('_', ' ')}
                    </p>
                    <ChoiceChips
                      label="Choose a time"
                      options={(activeDay?.slots ?? [])
                        .filter(s => s.available)
                        .map(s => ({ value: s.startsAt, label: slotTime(s.startsAt) }))}
                      value={slot?.startsAt ?? null}
                      onChange={startsAt => chooseSlot(activeDay.slots.find(s => s.startsAt === startsAt))}
                    />
                    {errors.slot && (
                      <p className="field-error" style={{ marginTop: '10px' }} role="alert">
                        {errors.slot}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Details */}
              <Reveal variant="right" style={{ minWidth: 0 }}>
                <form onSubmit={submit} noValidate className="flex flex-col" style={{ gap: '18px' }}>
                  {slot && (
                    <div className="form-summary">
                      <p className="form-label" style={{ marginBottom: '4px' }}>Selected</p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--form-text)' }}>
                        {fullWhen(slot.startsAt)}
                      </p>
                    </div>
                  )}

                  {FIELDS.map(({ id, label, type, placeholder, autoComplete, optional }) => (
                    <Field key={id} id={`book-${id}`} label={label} optional={optional} error={errors[id]}>
                      {props => (
                        <Input
                          {...props}
                          name={id}
                          type={type}
                          autoComplete={autoComplete}
                          placeholder={placeholder}
                          value={form[id]}
                          onChange={setField(id)}
                          disabled={isSubmitting}
                        />
                      )}
                    </Field>
                  ))}

                  <Field id="book-topic" label="What would you like to discuss?" error={errors.topic}>
                    {props => (
                      <Input
                        {...props}
                        name="topic"
                        type="text"
                        required
                        placeholder={isIT ? 'e.g. platform rebuild' : 'e.g. annual compliance'}
                        value={form.topic}
                        onChange={setField('topic')}
                        disabled={isSubmitting}
                      />
                    )}
                  </Field>

                  <Field id="book-notes" label="Anything we should know beforehand?" optional>
                    {props => (
                      <Textarea
                        {...props}
                        name="notes"
                        rows={3}
                        value={form.notes}
                        onChange={setField('notes')}
                        disabled={isSubmitting}
                        style={{ minHeight: '90px' }}
                      />
                    )}
                  </Field>

                  <Honeypot
                    id="book-website"
                    name={HONEYPOT_FIELD}
                    value={form[HONEYPOT_FIELD]}
                    onChange={setField(HONEYPOT_FIELD)}
                  />

                  {status === 'error' && confirmation?.error && (
                    <FormNotice tone="error">{confirmation.error}</FormNotice>
                  )}

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSubmitting}
                    style={{ marginTop: '8px', alignSelf: 'flex-start' }}
                  >
                    {isSubmitting
                      ? 'Booking…'
                      : fee
                        ? `Confirm and pay ${fee}`
                        : 'Confirm booking'}
                  </button>

                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      lineHeight: 1.7,
                      color: 'var(--form-text)',
                    }}
                  >
                    Times shown in {timezone.replace('_', ' ')}. You will receive a
                    confirmation email with a link to cancel.
                  </p>
                </form>
              </Reveal>
            </div>
          )}
        </div>
    </Frame>
  )
}

export default BookConsultation
