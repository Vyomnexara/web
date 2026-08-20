import { useMemo, useState } from 'react'

const TZ = 'Asia/Kolkata'
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/* All date maths here is on plain YYYY-MM-DD strings interpreted at UTC noon,
   so month boundaries and weekdays never drift with the viewer's timezone. */
const toDate = ymd => new Date(`${ymd}T12:00:00Z`)
const toYmd = d => d.toISOString().slice(0, 10)
const addDays = (ymd, n) => {
  const d = toDate(ymd)
  d.setUTCDate(d.getUTCDate() + n)
  return toYmd(d)
}
const monthTitle = ymd =>
  new Intl.DateTimeFormat('en-IN', { timeZone: TZ, month: 'long', year: 'numeric' }).format(toDate(ymd))

/**
 * Month-grid date picker for a rolling window of `days` starting at `from`.
 *  - `available`: Set/array of YYYY-MM-DD strings that can be chosen
 *  - `value` / `onChange`: selected YYYY-MM-DD
 * Shows one month at a time with previous/next controls, bounded to the
 * months the window touches. Days outside the window, or not in `available`,
 * are shown but disabled.
 */
const Calendar = ({ from, days = 30, available = [], value, onChange, label = 'Choose a day' }) => {
  const open = useMemo(() => new Set(available), [available])
  const last = addDays(from, days - 1)

  const months = useMemo(() => {
    const out = []
    let cursor = `${from.slice(0, 7)}-01`
    while (cursor <= last) {
      const first = toDate(cursor)
      const y = first.getUTCFullYear()
      const m = first.getUTCMonth()
      const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
      const lead = (first.getUTCDay() + 6) % 7 // Monday-first offset
      const cells = []
      for (let i = 0; i < lead; i++) cells.push(null)
      for (let d = 1; d <= daysInMonth; d++) {
        const ymd = toYmd(new Date(Date.UTC(y, m, d)))
        cells.push(ymd)
      }
      out.push({ key: cursor, title: monthTitle(cursor), cells })
      cursor = toYmd(new Date(Date.UTC(y, m + 1, 1)))
    }
    return out
  }, [from, last])

  /* Visible month: jumps to the selected date's month whenever the selection
     changes; otherwise stays wherever the user navigated. Done during render
     (not in an effect) to avoid a cascading re-render. */
  const [nav, setNav] = useState({ forValue: value, index: 0 })
  let index = nav.index
  if (nav.forValue !== value) {
    const i = value ? months.findIndex(m => m.key === `${value.slice(0, 7)}-01`) : -1
    index = i >= 0 ? i : nav.index
    setNav({ forValue: value, index })
  }
  const setIndex = fn => setNav(n => ({ ...n, index: typeof fn === 'function' ? fn(n.index) : fn }))
  const month = months[Math.min(index, months.length - 1)]
  const canPrev = index > 0
  const canNext = index < months.length - 1

  return (
    <div className="calendar" role="group" aria-label={label}>
      <div className="calendar-month">
        <div className="calendar-head">
          <button
            type="button"
            className="calendar-nav"
            onClick={() => setIndex(i => Math.max(0, i - 1))}
            disabled={!canPrev}
            aria-label="Previous month"
          >
            &lsaquo;
          </button>
          <div className="calendar-title" aria-live="polite">{month.title}</div>
          <button
            type="button"
            className="calendar-nav"
            onClick={() => setIndex(i => Math.min(months.length - 1, i + 1))}
            disabled={!canNext}
            aria-label="Next month"
          >
            &rsaquo;
          </button>
        </div>
        <div className="calendar-grid" role="radiogroup" aria-label={`${label}, ${month.title}`}>
            {WEEKDAYS.map(w => (
              <div key={w} className="calendar-weekday" aria-hidden="true">{w}</div>
            ))}
            {month.cells.map((ymd, i) => {
              if (!ymd) return <div key={`pad-${i}`} className="calendar-pad" aria-hidden="true" />
              const inWindow = ymd >= from && ymd <= last
              const enabled = inWindow && open.has(ymd)
              const active = ymd === value
              const isToday = ymd === from
              return (
                <button
                  key={ymd}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={ymd}
                  disabled={!enabled}
                  onClick={() => onChange(ymd)}
                  className={`calendar-day${active ? ' active' : ''}${isToday ? ' today' : ''}${inWindow ? '' : ' outside'}`}
                >
                  {Number(ymd.slice(8, 10))}
                </button>
              )
            })}
        </div>
      </div>
    </div>
  )
}

export default Calendar
