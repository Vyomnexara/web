import { useEffect, useMemo } from 'react'
import { useIsIT, useVertical } from '../../context/VerticalContext'
import { useConsultationBooking } from '../../hooks/useConsultationBooking'
import { HONEYPOT_FIELD } from '../../lib/api/consultations'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

const labelStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.55)',
}

const inputBase = {
  width: '100%',
  padding: '13px 14px',
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '14px',
  color: '#fff',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(197,160,89,0.25)',
  borderRadius: '2px',
  outline: 'none',
  transition: 'border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
}

const errorTextStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '11px',
  color: 'rgb(235,140,140)',
}

const honeypotStyle = {
  position: 'absolute',
  left: '-9999px',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
}

const dayButtonStyle = (active, open) => ({
  minWidth: '84px',
  padding: '12px 10px',
  fontFamily: "'Montserrat', sans-serif",
  borderRadius: '2px',
  border: `1px solid ${active ? 'var(--gold)' : 'rgba(197,160,89,0.22)'}`,
  background: active ? 'var(--gold)' : 'rgba(255,255,255,0.04)',
  color: active ? 'var(--navy)' : open ? '#fff' : 'rgba(255,255,255,0.3)',
  cursor: open ? 'pointer' : 'not-allowed',
  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  textAlign: 'center',
  flex: '0 0 auto',
})

const slotButtonStyle = active => ({
  padding: '10px 14px',
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '13px',
  letterSpacing: '0.5px',
  borderRadius: '2px',
  border: `1px solid ${active ? 'var(--gold)' : 'rgba(197,160,89,0.22)'}`,
  background: active ? 'var(--gold)' : 'rgba(255,255,255,0.04)',
  color: active ? 'var(--navy)' : '#fff',
  cursor: 'pointer',
  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
})

const IST = 'Asia/Kolkata'

const weekday = date =>
  new Intl.DateTimeFormat('en-IN', { timeZone: IST, weekday: 'short' }).format(
    new Date(`${date}T06:00:00Z`),
  )

const dayOfMonth = date =>
  new Intl.DateTimeFormat('en-IN', { timeZone: IST, day: 'numeric' }).format(
    new Date(`${date}T06:00:00Z`),
  )

const monthShort = date =>
  new Intl.DateTimeFormat('en-IN', { timeZone: IST, month: 'short' }).format(
    new Date(`${date}T06:00:00Z`),
  )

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
  { id: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '+91 00000 00000', autoComplete: 'tel' },
  { id: 'company', label: 'Company (optional)', type: 'text', placeholder: 'Your organisation', autoComplete: 'organization' },
]

const BookConsultation = () => {
  const isIT = useIsIT()
  const vertical = useVertical()

  const {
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
  const borderFor = field =>
    errors[field] ? 'rgba(220,90,90,0.6)' : 'rgba(197,160,89,0.25)'

  if (status === 'success' && confirmation?.reference) {
    return (
      <section id="book" className="section" style={{ background: 'var(--navy)' }}>
        <div className="section-inner">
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
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <p style={{ ...labelStyle, marginBottom: '18px' }}>Confirmed</p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(28px, 4vw, 38px)',
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '16px',
                }}
              >
                Your consultation is booked
              </h2>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '15px',
                  color: 'var(--gold)',
                  marginBottom: '10px',
                }}
              >
                {fullWhen(confirmation.startsAt)}
              </p>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '13px',
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.6)',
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
                className="btn btn-ghost"
                style={{ marginTop: '28px' }}
              >
                Book another
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    )
  }

  return (
    <section id="book" className="section" style={{ background: 'var(--navy)' }}>
      <div className="section-inner">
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

        <div style={{ marginTop: '56px' }}>
          {loading ? (
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '13px',
                color: 'rgba(255,255,255,0.55)',
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              Loading available times…
            </p>
          ) : loadError ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <p style={{ ...errorTextStyle, fontSize: '13px', marginBottom: '16px' }}>
                {loadError.message}
              </p>
              <button type="button" onClick={() => retry()} className="btn btn-ghost">
                Try again
              </button>
            </div>
          ) : openDays.length === 0 ? (
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '13px',
                color: 'rgba(255,255,255,0.55)',
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              There are no free slots in the next three weeks. Please use the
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
                    <p style={{ ...labelStyle, marginBottom: '12px' }}>Choose a day</p>
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        overflowX: 'auto',
                        paddingBottom: '8px',
                      }}
                      role="radiogroup"
                      aria-label="Choose a day"
                    >
                      {openDays.map(day => {
                        const active = day.date === selectedDate
                        return (
                          <button
                            key={day.date}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setSelectedDate(day.date)
                              chooseSlot(null)
                            }}
                            style={dayButtonStyle(active, true)}
                          >
                            <span
                              style={{
                                display: 'block',
                                fontSize: '10px',
                                letterSpacing: '1.5px',
                                textTransform: 'uppercase',
                                opacity: 0.75,
                              }}
                            >
                              {weekday(day.date)}
                            </span>
                            <span
                              style={{
                                display: 'block',
                                fontSize: '20px',
                                fontWeight: 600,
                                lineHeight: 1.3,
                              }}
                            >
                              {dayOfMonth(day.date)}
                            </span>
                            <span
                              style={{
                                display: 'block',
                                fontSize: '10px',
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                opacity: 0.75,
                              }}
                            >
                              {monthShort(day.date)}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <p style={{ ...labelStyle, marginBottom: '12px' }}>
                      Choose a time · {timezone.replace('_', ' ')}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      }}
                      role="radiogroup"
                      aria-label="Choose a time"
                    >
                      {(activeDay?.slots ?? [])
                        .filter(s => s.available)
                        .map(s => (
                          <button
                            key={s.startsAt}
                            type="button"
                            role="radio"
                            aria-checked={slot?.startsAt === s.startsAt}
                            onClick={() => chooseSlot(s)}
                            style={slotButtonStyle(slot?.startsAt === s.startsAt)}
                          >
                            {slotTime(s.startsAt)}
                          </button>
                        ))}
                    </div>
                    {errors.slot && (
                      <p style={{ ...errorTextStyle, marginTop: '10px' }} role="alert">
                        {errors.slot}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Details */}
              <Reveal variant="right" style={{ minWidth: 0 }}>
                <form onSubmit={submit} noValidate className="flex flex-col" style={{ gap: '16px' }}>
                  {slot && (
                    <div
                      style={{
                        padding: '14px 16px',
                        border: '1px solid rgba(197,160,89,0.3)',
                        borderLeft: '3px solid var(--gold)',
                        borderRadius: '2px',
                        background: 'rgba(197,160,89,0.06)',
                      }}
                    >
                      <p style={{ ...labelStyle, marginBottom: '4px' }}>Selected</p>
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: '14px',
                          color: '#fff',
                        }}
                      >
                        {fullWhen(slot.startsAt)}
                      </p>
                    </div>
                  )}

                  {FIELDS.map(({ id, label, type, placeholder, autoComplete }) => (
                    <div key={id} className="flex flex-col" style={{ gap: '6px' }}>
                      <label style={labelStyle} htmlFor={`book-${id}`}>
                        {label}
                      </label>
                      <input
                        id={`book-${id}`}
                        name={id}
                        type={type}
                        autoComplete={autoComplete}
                        placeholder={placeholder}
                        value={form[id]}
                        onChange={setField(id)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors[id])}
                        aria-describedby={errors[id] ? `book-${id}-error` : undefined}
                        style={{ ...inputBase, borderColor: borderFor(id) }}
                      />
                      {errors[id] && (
                        <p id={`book-${id}-error`} style={errorTextStyle} role="alert">
                          {errors[id]}
                        </p>
                      )}
                    </div>
                  ))}

                  <div className="flex flex-col" style={{ gap: '6px' }}>
                    <label style={labelStyle} htmlFor="book-topic">
                      What would you like to discuss? (optional)
                    </label>
                    <input
                      id="book-topic"
                      name="topic"
                      type="text"
                      placeholder={isIT ? 'e.g. platform rebuild' : 'e.g. annual compliance'}
                      value={form.topic}
                      onChange={setField('topic')}
                      disabled={isSubmitting}
                      style={{ ...inputBase, borderColor: borderFor('topic') }}
                    />
                  </div>

                  <div className="flex flex-col" style={{ gap: '6px' }}>
                    <label style={labelStyle} htmlFor="book-notes">
                      Anything we should know beforehand? (optional)
                    </label>
                    <textarea
                      id="book-notes"
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={setField('notes')}
                      disabled={isSubmitting}
                      style={{ ...inputBase, resize: 'vertical' }}
                    />
                  </div>

                  <div style={honeypotStyle} aria-hidden="true">
                    <label htmlFor="book-website">Website</label>
                    <input
                      id="book-website"
                      name={HONEYPOT_FIELD}
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form[HONEYPOT_FIELD]}
                      onChange={setField(HONEYPOT_FIELD)}
                    />
                  </div>

                  {status === 'error' && confirmation?.error && (
                    <p style={{ ...errorTextStyle, fontSize: '13px' }} role="alert">
                      {confirmation.error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                    style={{ marginTop: '8px', alignSelf: 'flex-start' }}
                  >
                    {isSubmitting ? 'Booking…' : 'Confirm booking'}
                  </button>

                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '11px',
                      lineHeight: 1.7,
                      color: 'rgba(255,255,255,0.4)',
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
      </div>
    </section>
  )
}

export default BookConsultation
