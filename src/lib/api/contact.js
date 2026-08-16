import { request } from './client.js'

export const HONEYPOT_FIELD = 'website'

export function submitEnquiry(form, { signal } = {}) {
  return request('/api/contact', {
    method: 'POST',
    signal,
    body: {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone?.trim() || undefined,
      company: form.company?.trim() || undefined,
      subject: form.services?.length ? form.services.join(', ') : undefined,
      message: form.message.trim(),
      vertical: form.vertical === 'it' ? 'it' : 'advisory',
      sourcePage: typeof window !== 'undefined' ? window.location.pathname : undefined,
      [HONEYPOT_FIELD]: form[HONEYPOT_FIELD] ?? '',
    },
  })
}
