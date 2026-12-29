import Hero from './Hero'
import Offerings from './Offerings'
import MarketingStages from './MarketingStages'
import ProductionLibrary from './ProductionLibrary'
import ContentVsStrategy from './ContentVsStrategy'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import VideoPortfolioPreview from '../../projects/VideoPortfolioPreview'
import DesignPortfolioPreview from '../../projects/DesignPortfolioPreview'
import ServiceSubServices from '../ServiceSubServices'

export default function ContentCreationService({ service }) {
  const currentService = service || {
    pageType: 'Pillar Service',
    slug: 'content-creation',
    sheetTitle: 'Content Creation Services in Bangladesh',
  }

  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={currentService} />
      <VideoPortfolioPreview
        category="all"
        title="Content Creation Video Portfolio"
        description="Commercial video, social reels, and brand content produced end-to-end by our in-house team."
        buttonText="Explore Video Work"
        buttonHref="/projects#long-video-work"
      />
      <DesignPortfolioPreview
        limit={4}
        title="Brand Design & Campaign Creatives"
        description="Social graphics, campaign posters, packaging, and visual identity work produced in-house."
        buttonText="Explore Full Creative Archive"
        buttonHref="/projects#branding-work"
      />
      <ServiceSubServices service={currentService} />
      <Offerings />
      <MarketingStages />
      <ProductionLibrary />
      <ContentVsStrategy />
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
  MarketingStages,
  ProductionLibrary,
  ContentVsStrategy,
  WhyChoose,
  Process,
  Pricing,
  FAQ,
  CTA
}
