import Hero from './Hero'
import ServiceEcosystem from './ServiceEcosystem'
import Offerings from './Offerings'
import SystemVsOneOff from './SystemVsOneOff'
import ProductionStandards from './ProductionStandards'
import Process from './Process'
import Deliverables from './Deliverables'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import DesignPortfolioPreview from '../../../projects/DesignPortfolioPreview'

export default function ContentCreationGraphicDesignService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <ServiceEcosystem service={service} />
      <Offerings service={service} />
      <SystemVsOneOff service={service} />
      <ProductionStandards service={service} />
      <Process service={service} />
      <Deliverables service={service} />
      <WhyChoose service={service} />
      <DesignPortfolioPreview
        category="print-packaging"
        limit={4}
        title="Selected Graphic Design Work"
        description="Explore selected graphic design projects across business presentations, company profiles, brochures, packaging, print collateral, marketing materials, and corporate communication."
        buttonText="View Graphic Design Portfolio"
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
  Offerings,
  SystemVsOneOff,
  ProductionStandards,
  Process,
  Deliverables,
  WhyChoose,
  Pricing,
  FAQ,
  CTA,
}
