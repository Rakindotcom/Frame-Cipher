'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Strategy Sprint',
    price: '৳25,000',
    for: 'Businesses that need strategic direction',
    scope: 'Content audit, goal alignment, and 3-month roadmap',
    timeline: 'About 1 to 2 weeks',
    cta: 'Request a Strategy Sprint Quote',
  },
  {
    name: 'Full Strategy Build',
    price: '৳45,000',
    for: 'Businesses building a comprehensive content system',
    scope: 'Full audit, audience research, topic architecture, and 6-month plan',
    timeline: 'About 3 to 4 weeks',
    cta: 'Discuss a Full Strategy Build',
  },
  {
    name: 'Ongoing Strategy Partner',
    price: '৳20,000/month',
    for: 'Businesses needing continuous guidance',
    scope: 'Performance reviews and ongoing strategy refinement',
    timeline: 'Ongoing, reviewed each cycle',
    cta: 'Discuss Ongoing Strategy Support',
  },
  {
    name: 'Enterprise / Multi-Brand',
    price: 'Custom Quote',
    for: 'Larger or complex content operations',
    scope: 'Multi-brand or multi-market strategy coordination',
    timeline: 'Scoped to the operation',
    tag: 'Custom scope',
    cta: 'Discuss a Multi-Brand Engagement',
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Content Strategy Pricing"
      description="Content strategy pricing depends on the size of your existing content library, research depth, number of markets, strategic scope, and whether you need a one-time plan or ongoing support."
      packages={resolvedPackages}
    />
  )
}
