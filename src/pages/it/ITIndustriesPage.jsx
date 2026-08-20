import PageHeader from '../../components/ui/PageHeader'
import ITIndustries from '../../components/it/ITIndustries'
import CTABand from '../../components/ui/CTABand'

const ITIndustriesPage = () => {
  return (
    <main>
      <PageHeader
        image="it-industries.jpg"
        eyebrow={null}
        title="Industries We"
        accent="Serve"
      />
      <ITIndustries />
      <CTABand />
    </main>
  )
}

export default ITIndustriesPage
