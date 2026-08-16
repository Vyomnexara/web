const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(message, { status, code, details } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details ?? null
  }

  get isTransient() {
    return this.status === 0 || this.status >= 500
  }
}

const TIMEOUT_MS = 15000

export async function request(path, { method = 'GET', body, signal } = {}) {
  const url = `${BASE_URL}${path}`

  const timeout = new AbortController()
  const timer = setTimeout(() => timeout.abort(), TIMEOUT_MS)
  const signals = signal ? AbortSignal.any([signal, timeout.signal]) : timeout.signal

  const options = { method, signal: signals }
  if (body !== undefined) {
    options.headers = { 'content-type': 'application/json' }
    options.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(url, options)
  } catch (err) {
    if (signal?.aborted) throw err
    const timedOut = timeout.signal.aborted
    throw new ApiError(
      timedOut
        ? 'The request took too long. Please check your connection and try again.'
        : 'Could not reach the server. Please try again in a moment.',
      { status: 0 },
    )
  } finally {
    clearTimeout(timer)
  }

  const text = await response.text()
  let payload = null
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      throw new ApiError('The server returned an unexpected response.', {
        status: response.status,
      })
    }
  }

  if (!response.ok) {
    const error = payload?.error ?? {}
    throw new ApiError(error.message ?? `Request failed (${response.status})`, {
      status: response.status,
      code: error.code,
      details: error.details,
    })
  }

  return payload
}
