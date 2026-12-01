'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const plans = [
  {
    name: 'Single Page',
    price: 'From ৳6,000/page',
    covered: 'One homepage, About, service, or other agreed website page',
    bestFor: 'Individual page projects',
  },
  {
    name: 'Core Site Package',
    price: 'From ৳25,000',
    covered: 'Homepage, About, and up to 3 service pages',
    bestFor: 'New or smaller business websites',
  },
  {
    name: 'Full Site Package',
    price: 'From ৳45,000',
    covered: 'Homepage, About, and up to 8 service pages, including voice guidance',
    bestFor: 'Larger websites with multiple services',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    covered: 'Larger multi-page, multi-brand, specialist, or complex content projects',
    bestFor: 'Enterprise and complex websites',
  },
]

export default function Pricing() {
  const resolvedPackages = plans
  return (
    <UnifiedPricingSection
      title="Website Content Writing Pricing"
      description="Pricing depends on the number of pages, research requirements, messaging strategy, complexity, revision scope, and whether you need individual pages or a complete website content project."
      packages={resolvedPackages}
    />
  )
}
