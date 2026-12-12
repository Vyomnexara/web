import { lazy, Suspense, useEffect, useState } from 'react'

const SilenDotLaunch = lazy(() => import('./SilenDotLaunch'))

const LAUNCH_AT = Date.parse('2026-12-14T10:10:00+05:30')
const MAX_TIMER_MS = 2147483647

const SilenDotLaunchGate = () => {
  const [launched, setLaunched] = useState(() => import.meta.env.DEV || Date.now() >= LAUNCH_AT)

  useEffect(() => {
    if (launched) return undefined
    let id
    const wait = () => {
      const left = LAUNCH_AT - Date.now()
      if (left <= 0) {
        setLaunched(true)
        return
      }
      id = setTimeout(wait, Math.min(left, MAX_TIMER_MS))
    }
    id = setTimeout(wait, Math.min(LAUNCH_AT - Date.now(), MAX_TIMER_MS))
    const recheck = () => {
      if (document.visibilityState === 'visible' && Date.now() >= LAUNCH_AT) setLaunched(true)
    }
    document.addEventListener('visibilitychange', recheck)
    return () => {
      clearTimeout(id)
      document.removeEventListener('visibilitychange', recheck)
    }
  }, [launched])

  if (!launched) return null

  return (
    <Suspense fallback={null}>
      <SilenDotLaunch />
    </Suspense>
  )
}

export default SilenDotLaunchGate
