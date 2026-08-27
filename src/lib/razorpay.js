// Razorpay Checkout is a hosted script; it cannot be bundled. Loaded on demand
// so visitors who never reach payment do not pay for the request.

const SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js'

let loader = null

export function loadCheckout() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay)

  loader ??= new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`)
    const script = existing ?? document.createElement('script')

    script.addEventListener('load', () => {
      if (window.Razorpay) resolve(window.Razorpay)
      else reject(new Error('Razorpay Checkout loaded but did not initialise'))
    })
    script.addEventListener('error', () => {
      // Let a later attempt retry rather than caching the failure forever.
      loader = null
      reject(new Error('Could not load the payment window. Please try again.'))
    })

    if (!existing) {
      script.src = SCRIPT_SRC
      script.async = true
      document.head.appendChild(script)
    }
  })

  return loader
}

/** Brand tokens mirrored from index.css so Checkout does not look borrowed. */
export const CHECKOUT_THEME = { color: '#0b1b3d' }
