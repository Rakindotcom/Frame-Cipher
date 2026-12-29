import Hero from './Hero'
import ManagementComparison from './ManagementComparison'
import VideoTypes from './VideoTypes'
import Offerings from './Offerings'
import RetentionStrategy from './RetentionStrategy'
import ProductionMultiplier from './ProductionMultiplier'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'

export default function ContentCreationYoutubeVideosService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <ManagementComparison service={service} />
      <VideoTypes service={service} />
      <Offerings service={service} />
      <RetentionStrategy service={service} />
      <ProductionMultiplier service={service} />
      <Process service={service} />
      <WhyChoose service={service} />
      <VideoPortfolioPreview
        category="long-form"
        limit={4}
        title="Selected YouTube Video Production Work"
        description="Explore Framecipher's long-form YouTube productions, founder interviews, masterclasses, and documentary-style projects built for audience retention."
        buttonText="View Our YouTube Video Portfolio"
        buttonHref="/projects#long-video-work"
      />
      <Pricing service={service} />
      <FAQ service={service} />
      <CTA service={service} />
    </main>
  )
}

export {
  Hero,
  ManagementComparison,
  VideoTypes,
  Offerings,
  RetentionStrategy,
  ProductionMultiplier,
  WhyChoose,
  Process,
  Pricing,
  FAQ,
  CTA,
}
