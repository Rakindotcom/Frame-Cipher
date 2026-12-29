import Hero from './Hero'
import ServiceEcosystem from './ServiceEcosystem'
import WhoNeedsBranding from './WhoNeedsBranding'
import Offerings from './Offerings'
import RealWorldApplications from './RealWorldApplications'
import Deliverables from './Deliverables'
import Process from './Process'
import BrandComparisonTable from './BrandComparisonTable'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import DesignPortfolioPreview from '../../../projects/DesignPortfolioPreview'

export default function ContentCreationBrandingService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <ServiceEcosystem service={service} />
      <WhoNeedsBranding service={service} />
      <Offerings service={service} />
      <RealWorldApplications service={service} />
      <Deliverables service={service} />
      <Process service={service} />
      <BrandComparisonTable service={service} />
      <WhyChoose service={service} />
      <DesignPortfolioPreview
        category="logo"
        limit={4}
        title="Selected Branding Work"
        description="See how Framecipher approaches brand strategy, visual identity, guidelines, and practical brand applications across different business requirements."
        buttonText="View Branding Portfolio"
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
  ServiceEcosystem,
  WhoNeedsBranding,
  Offerings,
  RealWorldApplications,
  Deliverables,
  Process,
  BrandComparisonTable,
  WhyChoose,
  Pricing,
  FAQ,
  CTA,
}
