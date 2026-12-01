'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Case Study',
    price: '৳12,000',
    for: 'One customer success story',
    scope: 'Research, interview, long-form case study, revisions and approval coordination',
    timeline: 'About 2 to 3 weeks',
    cta: 'Request a Case Study Quote',
  },
  {
    name: 'Case Study + Formats',
    price: '৳18,000',
    for: 'Sales and marketing teams',
    scope: 'Full case study plus short-form and additional marketing adaptations',
    timeline: 'About 2 to 3 weeks',
    cta: 'Discuss Multi-Format Delivery',
  },
  {
    name: 'Case Study Library',
    price: '৳45,000',
    for: 'Businesses building a proof library',
    scope: '3 to 5 case studies with story prioritization and coordinated research',
    timeline: 'Custom schedule',
    cta: 'Request a Library Quote',
  },
  {
    name: 'Ongoing Case Study Program',
    price: 'Custom Quote',
    for: 'Businesses producing case studies regularly',
    scope: 'Continuous customer-story research, writing and adaptation',
    timeline: 'Ongoing scope',
    tag: 'Custom scope',
    cta: 'Discuss an Ongoing Program',
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Case Study Writing Pricing"
      description="Case study pricing depends on the amount of research, interview requirements, complexity of the project, number of stakeholders, formats required, and whether you need one case study or an ongoing program."
      packages={resolvedPackages}
    />
  )
}
