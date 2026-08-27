import { useCallback, useEffect, useRef, useState } from 'react'
import {
  bookConsultation,
  fetchAvailability,
  HONEYPOT_FIELD,
} from '../lib/api/consultations.js'
import {
  createPaymentOrder,
  fetchPaymentConfig,
  verifyPayment,
} from '../lib/api/payments.js'
import { loadCheckout, CHECKOUT_THEME } from '../lib/razorpay.js'
import { ApiError } from '../lib/api/client.js'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  company: '',
  topic: '',
  notes: '',
  [HONEYPOT_FIELD]: '',
}

const DAYS = 30

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

function validate(form, slot) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name'
  if (!isEmail(form.email.trim())) errors.email = 'Enter a valid email address'
  const phone = form.phone.trim()
  if (phone && !/^[+()\-.\s\d]{6,32}$/.test(phone)) {
    errors.phone = 'Enter a valid phone number'
  }
  if (form.topic.trim().length < 2) errors.topic = 'Tell us what you would like to discuss'
  if (!slot) errors.slot = 'Choose a time that suits you'
  return errors
}

/** Today in the business timezone, which is what the API's `from` expects. */
function todayInIST() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function useConsultationBooking(vertical = 'advisory') {
  const [days, setDays] = useState([])
  const [from, setFrom] = useState(() => todayInIST())
  const [timezone, setTimezone] = useState('Asia/Kolkata')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [selectedDate, setSelectedDate] = useState(null)
  const [slot, setSlot] = useState(null)

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [confirmation, setConfirmation] = useState(null)

  const [payment, setPayment] = useState(null)
  const [paymentError, setPaymentError] = useState(null)

  const submitAbort = useRef(null)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      submitAbort.current?.abort()
    }
  }, [])

  const load = useCallback(
    async signal => {
      setLoading(true)
      setLoadError(null)
      // A different calendar invalidates any held slot.
      setSlot(null)
      setSelectedDate(null)
      const start = todayInIST()
      setFrom(start)
      try {
        const data = await fetchAvailability(
          { from: start, days: DAYS, vertical },
          { signal },
        )
        if (signal?.aborted) return
        setDays(data.availability ?? [])
        setTimezone(data.timezone ?? 'Asia/Kolkata')
      } catch (err) {
        if (err.name === 'AbortError') return
        setLoadError(err)
      } finally {
        if (!signal?.aborted) setLoading(false)
      }
    },
    [vertical],
  )

  useEffect(() => {
    const controller = new AbortController()
    fetchPaymentConfig({ signal: controller.signal })
      .then(result => {
        if (mounted.current) setPayment(result)
      })
      .catch(() => {
        // No payment config means booking still works, free of charge.
        if (mounted.current) setPayment({ feeByVertical: {} })
      })
    return () => controller.abort()
  }, [])

  // Fetching the calendar is the effect's whole purpose, and load() sets state
  // once the request resolves rather than during render.
  useEffect(() => {
    const controller = new AbortController()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(controller.signal)
    return () => controller.abort()
  }, [load])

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

  const chooseSlot = useCallback(next => {
    setSlot(next)
    setErrors(current => {
      if (!current.slot) return current
      const next = { ...current }
      delete next.slot
      return next
    })
  }, [])

  /**
   * Opens Checkout for a booking whose slot is already held. The hold expires
   * server-side, so an abandoned payment releases the slot rather than
   * blocking it.
   */
  const startPayment = useCallback(async booking => {
    setPaymentError(null)
    setStatus('paying')

    try {
      const [order, Razorpay] = await Promise.all([
        createPaymentOrder({
          reference: booking.reference,
          token: booking.cancelToken,
        }),
        loadCheckout(),
      ])
      if (!mounted.current) return

      const checkout = new Razorpay({
        key: order.keyId,
        amount: order.amountPaise,
        currency: order.currency,
        order_id: order.orderId,
        name: 'Vyomnexara',
        description: 'Consultation fee',
        prefill: {
          name: order.name ?? '',
          email: order.email ?? '',
          contact: order.phone ?? '',
        },
        notes: { reference: order.reference },
        theme: CHECKOUT_THEME,
        modal: {
          ondismiss: () => {
            if (mounted.current) setStatus('unpaid')
          },
        },
        handler: async response => {
          try {
            await verifyPayment(response)
            if (mounted.current) setStatus('success')
          } catch {
            // The webhook settles it regardless, so this is not a failure.
            if (mounted.current) setStatus('verifying')
          }
        },
      })

      checkout.on('payment.failed', () => {
        if (!mounted.current) return
        setStatus('unpaid')
        setPaymentError('That payment did not go through. Please try again.')
      })

      checkout.open()
    } catch (err) {
      if (!mounted.current) return
      setStatus('unpaid')
      setPaymentError(
        err instanceof ApiError
          ? err.message
          : 'Could not open the payment window. Please try again.',
      )
    }
  }, [])

  const retryPayment = useCallback(() => {
    if (confirmation?.reference) startPayment(confirmation)
  }, [confirmation, startPayment])

  const submit = useCallback(
    async event => {
      event?.preventDefault?.()

      const found = validate(form, slot)
      setErrors(found)
      if (Object.keys(found).length > 0) return

      submitAbort.current?.abort()
      const controller = new AbortController()
      submitAbort.current = controller

      setStatus('submitting')
      try {
        const result = await bookConsultation(
          { ...form, vertical, startsAt: slot.startsAt },
          { signal: controller.signal },
        )
        if (!mounted.current) return
        setConfirmation(result)
        setForm(EMPTY)

        // A held booking is not confirmed until the fee settles.
        if (result.paymentRequired) startPayment(result)
        else setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError' || !mounted.current) return
        setStatus('error')

        // 409 means the slot went while the form was open, so the calendar
        // on screen is stale. Reload it and drop the selection.
        if (err instanceof ApiError && err.status === 409) {
          setSlot(null)
          load()
        }
        if (err instanceof ApiError && err.details) {
          setErrors(err.details)
        }
        setConfirmation({ error: err.message })
      }
    },
    [form, slot, vertical, load, startPayment],
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setConfirmation(null)
    setPaymentError(null)
    setSlot(null)
    setErrors({})
    load()
  }, [load])

  const openDays = days.filter(day => day.slots.some(s => s.available))

  return {
    from,
    windowDays: DAYS,
    days,
    openDays,
    timezone,
    loading,
    loadError,
    retry: load,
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
  }
}
