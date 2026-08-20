import PageHeader from '../../components/ui/PageHeader'
import ITAbout from '../../components/it/ITAbout'
import ITMethodology from '../../components/it/ITMethodology'
import CTABand from '../../components/ui/CTABand'

const ITAboutPage = () => {
  return (
    <main>
      <PageHeader
        image="it-about.jpg"
        eyebrow={null}
        title="Who We"
        accent="Are"
      />
      <ITAbout />
      <ITMethodology />
      <CTABand />
    </main>
  )
}

export default ITAboutPage
