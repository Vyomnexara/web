import PageHeader from '../components/ui/PageHeader'
import About from '../components/sections/About'
import CTABand from '../components/ui/CTABand'

const AboutPage = () => {
  return (
    <main>
      <PageHeader
        image="about.jpg"
        eyebrow={null}
        title="Who We"
        accent="Are"
      />
      <About />
      <CTABand />
    </main>
  )
}

export default AboutPage
