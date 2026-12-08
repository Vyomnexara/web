import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { usePostList, useTags } from '../hooks/useBlog'

const formatDate = value =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''

const PostCard = ({ post }) => (
  <Link to={`/blog/${post.slug}`} className="news-card">
    <div className="news-card-media">
      {post.coverImage && (
        <img
          src={post.coverImage.replace('/upload/', '/upload/w_720,h_420,c_fill,q_auto,f_auto/')}
          alt=""
          loading="lazy"
        />
      )}
    </div>
    <div className="news-card-body">
      <div className="news-card-meta">
        <span>{formatDate(post.publishedAt)}</span>
        {post.tags?.[0] && <span className="news-card-tag">{post.tags[0]}</span>}
      </div>
      <h3 className="font-display news-card-title">{post.title}</h3>
      {post.excerpt && <p className="news-card-excerpt">{post.excerpt}</p>}
    </div>
  </Link>
)

const Newsroom = () => {
  const [tag, setTag] = useState(null)
  const tags = useTags()
  const { posts, status, error, loadMore, hasMore } = usePostList({ tag: tag ?? undefined })

  return (
    <main>
      <PageHeader eyebrow={null} title="Technology" accent="Newsroom" />

      <section className="newsroom-band" style={{ background: 'var(--off-white)' }}>
        <div className="section-inner">
          {tags.length > 0 && (
            <div className="news-filters" role="group" aria-label="Filter by topic">
              <button
                type="button"
                className={`news-filter${tag === null ? ' is-active' : ''}`}
                onClick={() => setTag(null)}
              >
                All
              </button>
              {tags.map(t => {
                const name = typeof t === 'string' ? t : t.tag
                return (
                  <button
                    key={name}
                    type="button"
                    className={`news-filter${tag === name ? ' is-active' : ''}`}
                    onClick={() => setTag(name)}
                  >
                    {name}
                  </button>
                )
              })}
            </div>
          )}

          {status === 'error' && posts.length === 0 && (
            <p className="news-state">
              {error?.message || 'The newsroom could not be loaded.'} Please try again shortly.
            </p>
          )}

          {status === 'loading' && <p className="news-state">Loading the latest stories…</p>}

          {status !== 'loading' && status !== 'error' && posts.length === 0 && (
            <p className="news-state">No stories here yet.</p>
          )}

          {posts.length > 0 && (
            <div className="news-grid">
              {posts.map(post => (
                <PostCard key={post.publicId} post={post} />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="news-more">
              <button
                type="button"
                className="btn-navy"
                onClick={loadMore}
                disabled={status === 'loadingMore'}
              >
                {status === 'loadingMore' ? 'Loading…' : 'Load more stories'}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Newsroom
