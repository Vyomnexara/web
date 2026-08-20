import { useCallback, useEffect, useRef, useState } from 'react'
import { getPost, listPosts, listTags } from '../lib/api/blog.js'

const PAGE_SIZE = 12

/**
 * Paginated post list for the current vertical.
 *
 * Pagination appends rather than replaces, so "Load more" keeps everything
 * already on screen. Changing vertical or tag resets to page one — handled by
 * keying the request rather than clearing state in an effect, so there is no
 * intermediate render showing the previous filter's posts.
 */
export function usePostList({ vertical, tag } = {}) {
  /* Page is held per filter key: a filter change resets it implicitly instead
     of needing a separate reset effect. */
  const filterKey = `${vertical ?? ''}|${tag ?? ''}`
  const [page, setPage] = useState({ key: filterKey, offset: 0 })
  const offset = page.key === filterKey ? page.offset : 0

  const [result, setResult] = useState({
    key: filterKey,
    posts: [],
    total: 0,
    status: 'loading',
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
    const controller = new AbortController()

    listPosts({ vertical, tag, limit: PAGE_SIZE, offset }, { signal: controller.signal })
      .then(data => {
        if (!mountedRef.current || controller.signal.aborted) return
        setResult(prev => ({
          key: filterKey,
          /* Append only within the same filter; a stale response from a
             previous filter is discarded by the key check. */
          posts: offset === 0 || prev.key !== filterKey ? data.posts : [...prev.posts, ...data.posts],
          total: data.total,
          status: 'ready',
          error: null,
        }))
      })
      .catch(err => {
        if (!mountedRef.current || controller.signal.aborted) return
        setResult(prev => ({ ...prev, key: filterKey, status: 'error', error: err }))
      })

    return () => controller.abort()
  }, [vertical, tag, offset, filterKey])

  const loadMore = useCallback(() => {
    setPage(current => ({
      key: filterKey,
      offset: (current.key === filterKey ? current.offset : 0) + PAGE_SIZE,
    }))
  }, [filterKey])

  /* While a new filter is in flight the previous filter's results are not ours
     to show, so report an empty loading list instead. */
  const fresh = result.key === filterKey
  const posts = fresh ? result.posts : []
  const status = !fresh ? 'loading' : offset > 0 && result.posts.length <= offset ? 'loadingMore' : result.status

  return {
    posts,
    total: fresh ? result.total : 0,
    status,
    error: fresh ? result.error : null,
    loadMore,
    hasMore: fresh && posts.length < result.total,
  }
}

/** A single post by slug. `status` is 'notFound' when the API 404s. */
export function usePost(slug) {
  const [state, setState] = useState({ slug, post: null, status: 'loading', error: null })

  useEffect(() => {
    if (!slug) return undefined

    const controller = new AbortController()

    getPost(slug, { signal: controller.signal })
      .then(data => {
        if (controller.signal.aborted) return
        setState({ slug, post: data.post, status: 'ready', error: null })
      })
      .catch(err => {
        if (controller.signal.aborted) return
        setState({
          slug,
          post: null,
          status: err?.status === 404 ? 'notFound' : 'error',
          error: err,
        })
      })

    return () => controller.abort()
  }, [slug])

  /* A slug change must not surface the previous post for a render. */
  const current = state.slug === slug
  return {
    post: current ? state.post : null,
    status: current ? state.status : 'loading',
    error: current ? state.error : null,
  }
}

/** Tag list for the filter bar. Failures are non-fatal — the bar just hides. */
export function useTags() {
  const [tags, setTags] = useState([])

  useEffect(() => {
    const controller = new AbortController()

    listTags({ signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) setTags(data.tags ?? [])
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return tags
}
