import { request } from './client.js'

/* Published posts only — drafts live behind the admin API.
   `vertical` filters to 'advisory' | 'it'; omit it for the combined feed. */
export function listPosts({ vertical, tag, limit = 12, offset = 0 } = {}, { signal } = {}) {
  const params = new URLSearchParams()
  if (vertical) params.set('vertical', vertical)
  if (tag) params.set('tag', tag)
  params.set('limit', String(limit))
  params.set('offset', String(offset))

  return request(`/api/blog?${params}`, { signal })
}

export function getPost(slug, { signal } = {}) {
  return request(`/api/blog/${encodeURIComponent(slug)}`, { signal })
}

export function listTags({ signal } = {}) {
  return request('/api/blog-tags', { signal })
}
