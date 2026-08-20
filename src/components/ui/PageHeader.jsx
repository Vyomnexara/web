import { useIsIT } from '../../context/VerticalContext'

const asset = file => `${import.meta.env.BASE_URL}${file}`

/**
 * Navy title band at the top of every inner page.
 *  - eyebrow defaults to the active vertical's name; pass null to omit it
 *  - `title` is the page name; `accent` is rendered as the gold word
 *  - `image` (filename under public/images/pages/) sits behind a navy wash so
 *    the photo reads as atmosphere and the type stays on-brand and legible
 */
const PageHeader = ({ eyebrow, title, accent, intro, image }) => {
  const isIT = useIsIT()
  return (
    <section className="page-header relative overflow-hidden" style={{ background: 'var(--navy)' }}>
      {image && (
        <>
          <picture>
            <source srcSet={asset(`images/pages/${image.replace(/\.jpg$/, '.webp')}`)} type="image/webp" />
            <img
              src={asset(`images/pages/${image}`)}
              alt=""
              aria-hidden="true"
              className="page-header-img"
            />
          </picture>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,27,61,0.96) 0%, rgba(11,27,61,0.88) 45%, rgba(11,27,61,0.42) 100%)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(180deg, rgba(11,27,61,0.7) 0%, transparent 40%, rgba(11,27,61,0.85) 100%)' }}
          />
        </>
      )}
      <div className="relative" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {eyebrow !== null && (
          <div
            className="uppercase"
            style={{ fontSize: '13px', letterSpacing: '3px', fontWeight: 600, color: 'var(--gold)', marginBottom: '20px' }}
          >
            {eyebrow ?? (isIT ? 'Information Technology' : 'Corporate Advisory')}
          </div>
        )}
        <h1
          className="font-display"
          style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', fontWeight: 700, lineHeight: 1.15, color: 'var(--white)', marginBottom: intro ? '20px' : 0 }}
        >
          {title}{accent && <>{' '}<em style={{ fontStyle: 'normal', color: 'var(--gold)' }}>{accent}</em></>}
        </h1>
        {intro && (
          <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--white)', maxWidth: '640px' }}>
            {intro}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHeader
