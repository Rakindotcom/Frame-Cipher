import Hero from './Hero'
import Offerings from './Offerings'
import VideoTypes from './VideoTypes'
import ProductionMultiplier from './ProductionMultiplier'
import WhyDifferent from './WhyDifferent'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'

export default function ContentCreationShortFormVideoService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <VideoPortfolioPreview
        category="short"
        limit={4}
        title="Selected Short-Form Video Work"
        description="Explore vertical Reels, TikTok promos, and YouTube Shorts produced for mobile retention, clear messaging, and conversion."
        buttonText="Explore Short-Form Portfolio"
        buttonHref="/projects#short-video-work"
      />
      <Offerings service={service} />
      <VideoTypes service={service} />
      <ProductionMultiplier service={service} />
      <WhyDifferent service={service} />
      <WhyChoose service={service} />
      <Process service={service} />
      <Pricing service={service} />
      <FAQ service={service} />
      <CTA service={service} />
    </main>
  )
}

export {
  Hero,
  Offerings,
  VideoTypes,
  ProductionMultiplier,
  WhyDifferent,
  WhyChoose,
  Process,
  Pricing,
  FAQ,
  CTA,
}
