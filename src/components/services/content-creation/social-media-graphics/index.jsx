import Hero from './Hero'
import ServiceComparison from './ServiceComparison'
import Offerings from './Offerings'
import SafeZonesAndCarousels from './SafeZonesAndCarousels'
import Deliverables from './Deliverables'
import Process from './Process'
import TargetAudience from './TargetAudience'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import DesignPortfolioPreview from '../../../projects/DesignPortfolioPreview'

export default function ContentCreationSocialMediaGraphicsService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <ServiceComparison service={service} />
      <Offerings service={service} />
      <SafeZonesAndCarousels service={service} />
      <Deliverables service={service} />
      <Process service={service} />
      <TargetAudience service={service} />
      <WhyChoose service={service} />
      <DesignPortfolioPreview
        category="social"
        limit={4}
        title="Selected Social Media Graphics Work"
        description="See selected social media graphics created by Framecipher across feed posts, Stories, sequenced carousels, and campaign formats."
        buttonText="View Social Media Graphics Portfolio"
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
  ServiceComparison,
  Offerings,
  SafeZonesAndCarousels,
  Deliverables,
  Process,
  TargetAudience,
  WhyChoose,
  Pricing,
  FAQ,
  CTA,
}
