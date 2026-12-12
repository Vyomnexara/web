import ITHero, { KEYWORDS } from '../components/it/ITHero'
import Ticker from '../components/ui/Ticker'
import CTABand from '../components/ui/CTABand'
import SilenDotLaunchGate from '../components/sections/SilenDotLaunchGate'
import { IT_TICKER_ITEMS } from '../constants/it'

/* The rail carries the service lines plus every hero keyword — on mobile the
   keyword cloud is hidden, so the rail is where those terms live. */
const RAIL_ITEMS = [...new Set([...IT_TICKER_ITEMS, ...KEYWORDS.map(k => k.text)])]

const Home = () => {
  return (
    <main>
      <Ticker items={RAIL_ITEMS} />
      <SilenDotLaunchGate />
      <ITHero />
      <CTABand />
    </main>
  )
}

export default Home
