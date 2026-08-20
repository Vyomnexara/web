import PageHeader from '../../components/ui/PageHeader'
import ITTechStack from '../../components/it/ITTechStack'
import CTABand from '../../components/ui/CTABand'

const ITTechnologyPage = () => {
  return (
    <main>
      <PageHeader
        image="it-technology.jpg"
        eyebrow={null}
        title={<><em style={{ fontStyle: 'normal', color: 'var(--gold)' }}>Technology</em> Stack and Capabilities</>}
      />
      <ITTechStack />
      <CTABand />
    </main>
  )
}

export default ITTechnologyPage
