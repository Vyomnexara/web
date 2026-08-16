import { request } from './client.js'

export const HONEYPOT_FIELD = 'website'

export function fetchAvailability({ from, days = 14, vertical } = {}, { signal } = {}) {
  const params = new URLSearchParams()
  if (from) params.set('from', from)
  if (days) params.set('days', String(days))
  if (vertical) params.set('vertical', vertical)

  const query = params.toString()
  return request(`/api/consultations/availability${query ? `?${query}` : ''}`, {
    signal,
  })
}

export function bookConsultation(form, { signal } = {}) {
  return request('/api/consultations', {
    method: 'POST',
    signal,
    body: {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone?.trim() || undefined,
      company: form.company?.trim() || undefined,
      topic: form.topic?.trim() || undefined,
      notes: form.notes?.trim() || undefined,
      vertical: form.vertical === 'it' ? 'it' : 'advisory',
      startsAt: form.startsAt,
      [HONEYPOT_FIELD]: form[HONEYPOT_FIELD] ?? '',
    },
  })
}

export function cancelConsultation(token, { signal } = {}) {
  return request('/api/consultations/cancel', {
    method: 'POST',
    signal,
    body: { token },
  })
}
