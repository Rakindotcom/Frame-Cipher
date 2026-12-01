'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const plans = [
  {
    name: 'Per-Article',
    price: 'From ৳3,500/article',
    covered: 'Individual SEO article within the agreed scope, including keyword/topic research',
    bestFor: 'Occasional content needs',
  },
  {
    name: 'Growth',
    price: 'From ৳20,000/month',
    covered: '4 to 5 agreed articles per month, with research and SEO structure',
    bestFor: 'Consistent blog publishing',
  },
  {
    name: 'Comprehensive',
    price: 'From ৳35,000/month',
    covered: '8 to 10 agreed articles per month, plus selected content refresh support',
    bestFor: 'Active content programs',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    covered: 'High-volume, multi-market, specialist, or technically complex content',
    bestFor: 'Larger content operations',
  },
]

export default function Pricing() {
  const resolvedPackages = plans
  return (
    <UnifiedPricingSection
      title="SEO & Blog Writing Pricing"
      description="Pricing depends on research depth, topic complexity, article requirements, content volume, revision scope, and whether you need individual articles or ongoing support."
      packages={resolvedPackages}
    />
  )
}
