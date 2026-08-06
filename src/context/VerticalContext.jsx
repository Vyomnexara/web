import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'

/* Which business vertical the current route belongs to.
   Derived from the URL so deep links (/it/services) resolve correctly
   without needing the chooser overlay to have been dismissed. */
const VerticalContext = createContext('advisory')

/* Controls the chooser overlay. Kept separate from the vertical value above so
   consumers of useVertical()/useIsIT() are unaffected by chooser state changes. */
const ChooserContext = createContext({ chooserRequest: 0, openChooser: () => {} })

export const VerticalProvider = ({ children }) => {
  const { pathname } = useLocation()
  const vertical = pathname.startsWith('/it') ? 'it' : 'advisory'

  /* Opens on a fresh landing at "/", and again whenever the brand mark is
     clicked. Counter rather than boolean: re-clicking the mark must re-trigger
     the overlay even if it was already dismissed at the same route. */
  const [requests, setRequests] = useState(0)
  const openChooser = useCallback(() => setRequests(n => n + 1), [])

  const chooser = useMemo(
    () => ({ chooserRequest: requests, openChooser }),
    [requests, openChooser],
  )

  return (
    <VerticalContext.Provider value={vertical}>
      <ChooserContext.Provider value={chooser}>{children}</ChooserContext.Provider>
    </VerticalContext.Provider>
  )
}

export const useChooser = () => useContext(ChooserContext)

export const useVertical = () => useContext(VerticalContext)

export const useIsIT = () => useContext(VerticalContext) === 'it'

/* Prefixes a hash-route to the active vertical's home ("/#about" vs "/it#about"). */
export const useHomePath = () => (useIsIT() ? '/it' : '/')
