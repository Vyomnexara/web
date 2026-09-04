import { request } from './client.js'

/* Regulatory updates scraped nightly from the source registry (RBI, SEBI,
   MCA, the exchanges and so on). Unlike blog posts these are links out to the
   issuing authority, not pages on this site. */
export function listNews({ source, category, limit = 200 } = {}, { signal } = {}) {
  const params = new URLSearchParams()
  if (source) params.set('source', source)
  if (category) params.set('category', category)
  params.set('limit', String(limit))

  return request(`/api/news?${params}`, { signal })
}

/** The source registry plus each source's last scrape run. */
export function listSources({ signal } = {}) {
  return request('/api/sources', { signal })
}
