import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { usePost } from '../hooks/useBlog'
import { useBlogBase } from '../constants/blog'
import Reveal from '../components/ui/Reveal'

const formatDate = value => {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/* Markdown maps onto the site's type scale rather than browser defaults.
   react-markdown escapes raw HTML by default, so post bodies cannot inject
   markup — no rehype-raw here on purpose. */
const components = {
  h1: props => <h2 className="font-display" style={headingStyle(32)} {...props} />,
  h2: props => <h2 className="font-display" style={headingStyle(28)} {...props} />,
  h3: props => <h3 className="font-display" style={headingStyle(22)} {...props} />,
  p: props => (
    <p style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--charcoal)', marginBottom: '20px' }} {...props} />
  ),
  ul: props => <ul style={{ margin: '0 0 22px', paddingLeft: '22px', display: 'flex', flexDirection: 'column', gap: '9px' }} {...props} />,
  ol: props => <ol style={{ margin: '0 0 22px', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '9px' }} {...props} />,
  li: props => <li style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--charcoal)' }} {...props} />,
  a: props => (
    <a
      style={{ color: 'var(--navy)', textDecoration: 'underline', textDecorationColor: 'var(--gold)', textUnderlineOffset: '3px' }}
      target={props.href?.startsWith('http') ? '_blank' : undefined}
      rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    />
  ),
  blockquote: props => (
    <blockquote
      style={{
        borderLeft: '3px solid var(--gold)',
        padding: '4px 0 4px 22px',
        margin: '0 0 22px',
        color: 'var(--charcoal-light)',
      }}
      {...props}
    />
  ),
  code: ({ inline, ...props }) =>
    inline ? (
      <code style={{ background: 'var(--off-white)', border: '1px solid var(--border)', padding: '2px 6px', borderRadius: '2px', fontSize: '13px' }} {...props} />
    ) : (
      <code style={{ display: 'block', fontSize: '13px', lineHeight: 1.7 }} {...props} />
    ),
  pre: props => (
    <pre
      style={{
        background: 'var(--navy)',
        color: 'var(--off-white)',
        padding: '20px 22px',
        borderRadius: '4px',
        overflowX: 'auto',
        margin: '0 0 22px',
      }}
      {...props}
    />
  ),
  img: props => (
    <img style={{ width: '100%', height: 'auto', borderRadius: '4px', margin: '6px 0 22px' }} loading="lazy" {...props} />
  ),
  table: props => (
    <div style={{ overflowX: 'auto', margin: '0 0 22px' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }} {...props} />
    </div>
  ),
  th: props => (
    <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '2px solid var(--navy)', color: 'var(--navy)', fontSize: '12px', letterSpacing: '0.5px', textTransform: 'uppercase' }} {...props} />
  ),
  td: props => <td style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', color: 'var(--charcoal)' }} {...props} />,
  hr: () => <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '32px 0' }} />,
}

function headingStyle(size) {
  return {
    fontSize: `${size}px`,
    fontWeight: 700,
    color: 'var(--navy)',
    lineHeight: 1.3,
    margin: '34px 0 14px',
  }
}

const BlogPost = () => {
  const { slug } = useParams()
  const base = useBlogBase()
  const { post, status } = usePost(slug)

  /* Title and description are set here rather than in a head-manager: this is
     a single-page app, so the tab title must be updated per route. */
  useEffect(() => {
    if (!post) return undefined
    const previous = document.title
    document.title = `${post.seoTitle || post.title} · Vyomnexara`
    return () => {
      document.title = previous
    }
  }, [post])

  if (status === 'loading') {
    return <Shell><p style={noticeStyle}>Loading…</p></Shell>
  }

  if (status === 'notFound') {
    return (
      <Shell>
        <h1 className="font-display" style={{ fontSize: '32px', color: 'var(--navy)', marginBottom: '14px' }}>
          Post not found
        </h1>
        <p style={noticeStyle}>
          This post may have been moved or unpublished.{' '}
          <Link to={base} style={{ color: 'var(--navy)' }}>Back to all posts</Link>
        </p>
      </Shell>
    )
  }

  if (status === 'error' || !post) {
    return (
      <Shell>
        <p style={noticeStyle}>
          Could not load this post. Please refresh to try again.{' '}
          <Link to={base} style={{ color: 'var(--navy)' }}>Back to all posts</Link>
        </p>
      </Shell>
    )
  }

  return (
    <main>
      <section style={{ background: 'var(--navy)', padding: '140px 5% 60px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <Reveal variant="up">
            <Link
              to={base}
              style={{
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                textDecoration: 'none',
              }}
            >
              ← All posts
            </Link>
          </Reveal>

          <Reveal
            variant="up"
            delay={80}
            as="h1"
            className="font-display"
            style={{ fontSize: 'clamp(30px, 4.4vw, 46px)', fontWeight: 700, color: 'var(--white)', lineHeight: 1.2, margin: '20px 0 18px' }}
          >
            {post.title}
          </Reveal>

          <Reveal variant="up" delay={140} style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
            {post.publishedAt && (
              <span style={metaStyle}>{formatDate(post.publishedAt)}</span>
            )}
            {post.authorName && <span style={metaStyle}>{post.authorName}</span>}
            {post.tags?.length > 0 && <span style={metaStyle}>{post.tags.join(' · ')}</span>}
          </Reveal>
        </div>
      </section>

      <article style={{ background: 'var(--white)', padding: '60px 5% 100px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt=""
              style={{ width: '100%', height: 'auto', borderRadius: '4px', marginBottom: '38px' }}
            />
          )}

          {post.excerpt && (
            <p
              style={{
                fontSize: '17px',
                lineHeight: 1.8,
                color: 'var(--charcoal-light)',
                paddingLeft: '20px',
                borderLeft: '3px solid var(--gold)',
                marginBottom: '34px',
              }}
            >
              {post.excerpt}
            </p>
          )}

          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {post.body}
          </ReactMarkdown>

          <div style={{ marginTop: '56px', paddingTop: '28px', borderTop: '1px solid var(--border)' }}>
            <Link
              to={base}
              style={{
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--navy)',
                fontWeight: 600,
                textDecoration: 'none',
                borderBottom: '1px solid var(--gold)',
                paddingBottom: '2px',
              }}
            >
              ← All posts
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}

const metaStyle = {
  fontSize: '11px',
  letterSpacing: '1.6px',
  textTransform: 'uppercase',
  color: '#ffffff',
}

const noticeStyle = { fontSize: '15px', lineHeight: 1.8, color: 'var(--charcoal-light)' }

const Shell = ({ children }) => (
  <main style={{ background: 'var(--off-white)', padding: '160px 5% 120px', minHeight: '60vh' }}>
    <div style={{ maxWidth: '760px', margin: '0 auto' }}>{children}</div>
  </main>
)

export default BlogPost
