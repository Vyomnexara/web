import PageHeader from '../components/ui/PageHeader'
import Industries from '../components/sections/Industries'
import CTABand from '../components/ui/CTABand'

const IndustriesPage = () => {
  return (
    <main>
      <PageHeader
        image="industries.jpg"
        eyebrow={null}
        title="Industries We"
        accent="Serve"
      />
      <Industries />
      <CTABand />
    </main>
  )
}

export default IndustriesPage
