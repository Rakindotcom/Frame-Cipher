import Hero from './Hero'
import Offerings from './Offerings'
import VideoTypes from './VideoTypes'
import ConnectedWorkflow from './ConnectedWorkflow'
import ProductionMultiplier from './ProductionMultiplier'
import BusinessGoals from './BusinessGoals'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'

export default function ContentCreationVideoProductionService({ service }) {
  const currentService = service || {
    pageType: 'Sub Service',
    pillarParent: 'Content Creation Services in Bangladesh',
    pillarSlug: 'content-creation',
    slug: 'content-creation/video-production',
    sheetTitle: 'Video Production Service in Bangladesh',
  }

  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={currentService} />
      <VideoPortfolioPreview
        category="all"
        limit={4}
        title="Selected Video Production Work"
        description="Explore selected Framecipher projects across corporate, brand, product, promotional, and social video production."
        buttonText="View Our Video Portfolio"
        buttonHref="/projects#long-video-work"
      />
      <Offerings />
      <VideoTypes />
      <ConnectedWorkflow />
      <ProductionMultiplier />
      <BusinessGoals />
      <WhyChoose />
      <Process />
      <Pricing />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export {
  Hero,
  Offerings,
  VideoTypes,
  ConnectedWorkflow,
  ProductionMultiplier,
  BusinessGoals,
  WhyChoose,
  Process,
  Pricing,
  FAQ,
  CTA,
}
