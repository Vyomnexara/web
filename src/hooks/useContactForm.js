import { useCallback, useEffect, useRef, useState } from 'react'
import { submitEnquiry, HONEYPOT_FIELD } from '../lib/api/contact.js'
import { ApiError } from '../lib/api/client.js'

const EMPTY = {
  name: '',
  phone: '',
  company: '',
  email: '',
  services: [],
  message: '',
  [HONEYPOT_FIELD]: '',
}

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name'
  if (!isEmail(form.email.trim())) errors.email = 'Enter a valid email address'
  if (form.message.trim().length < 10) {
    errors.message = 'Please describe your requirement in a little more detail'
  }
  const phone = form.phone.trim()
  if (phone && !/^[+()\-.\s\d]{6,32}$/.test(phone)) {
    errors.phone = 'Enter a valid phone number'
  }
  return errors
}

export function useContactForm(defaultVertical = 'advisory') {
  const [form, setForm] = useState(EMPTY)
  const [vertical, setVertical] = useState(defaultVertical)
  const touchedRef = useRef(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState(null)

  const abortRef = useRef(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      abortRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    if (!touchedRef.current) setVertical(defaultVertical)
  }, [defaultVertical])

  const chooseVertical = useCallback(next => {
    touchedRef.current = true
    setVertical(next)
    setForm(current =>
      current.services.length ? { ...current, services: [] } : current,
    )
  }, [])

  const setField = useCallback(
    field => event => {
      const { value } = event.target
      setForm(current => ({ ...current, [field]: value }))
      setErrors(current => {
        if (!current[field]) return current
        const next = { ...current }
        delete next[field]
        return next
      })
    },
    [],
  )

  const setServices = useCallback(next => {
    setForm(current => ({ ...current, services: next }))
    setErrors(current => {
      if (!current.services) return current
      const rest = { ...current }
      delete rest.services
      return rest
    })
  }, [])

  const reset = useCallback(() => {
    setForm(EMPTY)
    setErrors({})
    setStatus('idle')
    setFeedback(null)
    touchedRef.current = false
    setVertical(defaultVertical)
  }, [defaultVertical])

  const submit = useCallback(
    async event => {
      event?.preventDefault?.()
      if (status === 'submitting') return

      const found = validate(form)
      setErrors(found)
      if (Object.keys(found).length > 0) {
        setStatus('error')
        setFeedback({
          type: 'error',
          text: 'Please correct the highlighted fields before sending.',
        })
        return
      }

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      setStatus('submitting')
      setFeedback(null)

      try {
        const result = await submitEnquiry(
          { ...form, vertical },
          { signal: controller.signal },
        )
        if (!mountedRef.current) return

        setStatus('success')
        setFeedback({
          type: 'success',
          text:
            result?.message ??
            'Thank you — we have received your enquiry and will be in touch.',
          reference: result?.reference,
        })
        setForm(EMPTY)
      } catch (err) {
        if (!mountedRef.current || controller.signal.aborted) return

        setStatus('error')

        if (err instanceof ApiError && err.details) {
          setErrors(err.details)
          setFeedback({
            type: 'error',
            text: 'Please correct the highlighted fields before sending.',
          })
          return
        }

        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Something went wrong sending your enquiry. Please try again.',
          retryable: err instanceof ApiError ? err.isTransient : true,
        })
      }
    },
    [form, status, vertical],
  )

  return {
    form,
    errors,
    status,
    feedback,
    vertical,
    chooseVertical,
    setField,
    setServices,
    submit,
    reset,
    isSubmitting: status === 'submitting',
  }
}
