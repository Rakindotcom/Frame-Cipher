import Hero from './Hero'
import Principles from './Principles'
import Offerings from './Offerings'
import PlatformBreakdown from './PlatformBreakdown'
import TargetAudience from './TargetAudience'
import Deliverables from './Deliverables'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import DesignPortfolioPreview from '../../../projects/DesignPortfolioPreview'

export default function ContentCreationProductPhotographyService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <Principles service={service} />
      <Offerings service={service} />
      <PlatformBreakdown service={service} />
      <TargetAudience service={service} />
      <Deliverables service={service} />
      <Process service={service} />
      <WhyChoose service={service} />
      <DesignPortfolioPreview
        category="packaging"
        limit={4}
        title="Selected Product Photography Work"
        description="Explore verified product visuals, packaging, and ecommerce creative work produced by Framecipher."
        buttonText="View Our Product Photography Work"
        buttonHref="/projects#branding-work"
      />
      <Pricing service={service} />
      <FAQ service={service} />
      <CTA service={service} />
    </main>
  )
}

export {
  Hero,
  Principles,
  Offerings,
  PlatformBreakdown,
  TargetAudience,
  Deliverables,
  Process,
  WhyChoose,
  Pricing,
  FAQ,
  CTA,
}
