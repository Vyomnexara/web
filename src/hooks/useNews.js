import { useEffect, useRef, useState } from 'react'
import { listNews, listSources } from '../lib/api/news.js'

/**
 * Regulatory updates for the newsroom.
 *
 * The API returns the whole window in one response (no pagination), so a
 * category change is a fresh request rather than an append. Results are keyed
 * by filter so a slow response for a previous category cannot overwrite the
 * current one.
 */
export function useNews({ category, limit = 200, enabled = true } = {}) {
  const filterKey = category ?? ''
  const [result, setResult] = useState({
    key: filterKey,
    articles: [],
    status: enabled ? 'loading' : 'ready',
    error: null,
  })

  const mountedRef = useRef(true)
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    /* A disabled caller wants no feed at all — skip the request rather than
       fetching and discarding, so the API is never called needlessly. */
    if (!enabled) return undefined

    const controller = new AbortController()

    listNews({ category, limit }, { signal: controller.signal })
      .then(data => {
        if (!mountedRef.current || controller.signal.aborted) return
        setResult({
          key: filterKey,
          articles: data.articles ?? [],
          status: 'ready',
          error: null,
        })
      })
      .catch(err => {
        if (!mountedRef.current || controller.signal.aborted) return
        setResult({ key: filterKey, articles: [], status: 'error', error: err })
      })

    return () => controller.abort()
  }, [category, limit, filterKey, enabled])

  /* While a new filter is in flight the previous filter's articles are not
     ours to show, so report an empty loading list instead. */
  const fresh = result.key === filterKey
  return {
    articles: fresh ? result.articles : [],
    status: fresh ? result.status : 'loading',
    error: fresh ? result.error : null,
  }
}

/** Category list for the filter bar. Failures are non-fatal — the bar hides. */
export function useNewsCategories({ enabled = true } = {}) {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    if (!enabled) return undefined

    const controller = new AbortController()

    listSources({ signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) setCategories(data.categories ?? [])
      })
      .catch(() => {})

    return () => controller.abort()
  }, [enabled])

  return categories
}
