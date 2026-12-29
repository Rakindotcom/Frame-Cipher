import Hero from './Hero'
import ServiceEcosystem from './ServiceEcosystem'
import WhatMakesALogoWork from './WhatMakesALogoWork'
import Offerings from './Offerings'
import Deliverables from './Deliverables'
import Process from './Process'
import RedesignVsNew from './RedesignVsNew'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from './CTA'
import DesignPortfolioPreview from '../../../projects/DesignPortfolioPreview'

export default function ContentCreationLogoDesignService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <ServiceEcosystem service={service} />
      <WhatMakesALogoWork service={service} />
      <Offerings service={service} />
      <Deliverables service={service} />
      <Process service={service} />
      <RedesignVsNew service={service} />
      <WhyChoose service={service} />
      <DesignPortfolioPreview
        category="logo"
        limit={4}
        title="Selected Logo Design Work"
        description="Explore selected logo design and visual identity work developed for businesses, product brands, and digital platforms."
        buttonText="View Logo Design Portfolio"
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
  WhatMakesALogoWork,
  Offerings,
  Deliverables,
  Process,
  RedesignVsNew,
  WhyChoose,
  Pricing,
  FAQ,
  CTA,
}
