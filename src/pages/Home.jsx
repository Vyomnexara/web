import Hero, { KEYWORDS } from '../components/sections/Hero'
import Ticker from '../components/ui/Ticker'
import CTABand from '../components/ui/CTABand'

/* The rail runs the same 33 words as the hero cloud, in the same order. */
const RAIL_ITEMS = KEYWORDS.map(k => k.text)

const Home = () => {
  return (
    <main>
      <Ticker items={RAIL_ITEMS} />
      <Hero />
      <CTABand />
    </main>
  )
}

export default Home
