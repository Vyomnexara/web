import PageHeader from '../../components/ui/PageHeader'
import ITAbout from '../../components/it/ITAbout'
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
      <CTABand />
    </main>
  )
}

export default ITAboutPage
