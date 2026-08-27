import { request } from './client.js'

/** Whether a fee is due, and what Checkout needs to render it. */
export function fetchPaymentConfig({ signal } = {}) {
  return request('/api/payments/config', { signal })
}

/**
 * Opens an order against a held booking. The cancel token proves ownership,
 * so a reference alone cannot be used to pay for someone else's slot.
 */
export function createPaymentOrder({ reference, token }, { signal } = {}) {
  return request('/api/payments/order', {
    method: 'POST',
    signal,
    body: { reference, token },
  })
}

/**
 * Reports Checkout's callback. A hint only -- the Razorpay webhook is what
 * actually settles the booking.
 */
export function verifyPayment(response, { signal } = {}) {
  return request('/api/payments/verify', {
    method: 'POST',
    signal,
    body: {
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
    },
  })
}
