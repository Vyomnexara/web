import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cancelConsultation } from '../lib/api/consultations'

const labelStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.55)',
}

const bodyStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '14px',
  lineHeight: 1.8,
  color: 'rgba(255,255,255,0.65)',
}

const CancelConsultation = () => {
  const [params] = useSearchParams()
  const token = params.get('token')

  const [status, setStatus] = useState(token ? 'idle' : 'missing')
  const [message, setMessage] = useState(null)
  const abortRef = useRef(null)

  useEffect(() => () => abortRef.current?.abort(), [])

  const confirm = useCallback(async () => {
    if (!token) return
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setStatus('working')
    try {
      const result = await cancelConsultation(token, { signal: controller.signal })
      setStatus('done')
      setMessage(result.message)
    } catch (err) {
      if (err.name === 'AbortError') return
      setStatus('error')
      setMessage(err.message)
    }
  }, [token])

  const heading =
    status === 'done'
      ? 'Consultation cancelled'
      : status === 'missing'
        ? 'This link is incomplete'
        : 'Cancel your consultation'

  return (
    <section className="section" style={{ background: 'var(--navy)', minHeight: '70vh' }}>
      <div className="section-inner">
        <div
          style={{
            maxWidth: '580px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '48px 32px',
            border: '1px solid rgba(197,160,89,0.3)',
            borderTop: '3px solid var(--gold)',
            borderRadius: '4px',
            background: 'rgba(255,255,255,0.03)',
          }}
        >
          <p style={{ ...labelStyle, marginBottom: '18px' }}>Consultation</p>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(28px, 4vw, 38px)',
              fontWeight: 700,
              color: '#fff',
              marginBottom: '18px',
            }}
          >
            {heading}
          </h1>

          {status === 'missing' && (
            <p style={bodyStyle}>
              This cancellation link is missing its token. Please use the link
              exactly as it appears in your confirmation email, or reply to that
              email and we will cancel it for you.
            </p>
          )}

          {(status === 'idle' || status === 'working') && (
            <>
              <p style={bodyStyle}>
                Cancelling releases the slot so someone else can book it. This
                cannot be undone, but you are welcome to book another time.
              </p>
              <button
                type="button"
                onClick={confirm}
                disabled={status === 'working'}
                className="btn btn-primary"
                style={{ marginTop: '28px' }}
              >
                {status === 'working' ? 'Cancelling…' : 'Cancel my consultation'}
              </button>
            </>
          )}

          {status === 'done' && (
            <>
              <p style={bodyStyle}>{message}</p>
              <a href="/#book" className="btn btn-ghost" style={{ marginTop: '28px' }}>
                Book another time
              </a>
            </>
          )}

          {status === 'error' && (
            <>
              <p style={{ ...bodyStyle, color: 'rgb(235,140,140)' }}>{message}</p>
              <button
                type="button"
                onClick={confirm}
                className="btn btn-ghost"
                style={{ marginTop: '28px' }}
              >
                Try again
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default CancelConsultation
