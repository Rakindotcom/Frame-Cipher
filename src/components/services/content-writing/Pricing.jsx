'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const plans = [
  {
    name: 'Per-Piece',
    price: 'From ৳3,000/piece',
    bestFor: 'One-off or occasional needs',
    covered: 'Standard individual content such as selected blog or product-content projects',
  },
  {
    name: 'Growth',
    price: 'From ৳25,000/month',
    bestFor: 'Businesses building a consistent content pipeline',
    covered: '4 to 6 pieces per month across agreed content types',
  },
  {
    name: 'Full Content Program',
    price: 'From ৳45,000/month',
    bestFor: 'Businesses with ongoing content requirements',
    covered: '8 to 12 pieces per month, mixed content types, strategy support',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    bestFor: 'Larger content operations',
    covered: 'High-volume, multi-market, complex, or specialized requirements',
  },
]

export default function Pricing() {
  const resolvedPackages = plans
  return (
    <UnifiedPricingSection
      title="Content Writing Pricing"
      description="Content writing pricing depends on the format, research depth, content volume, industry complexity, revision requirements, and whether you need one-time or ongoing support."
      packages={resolvedPackages}
    />
  )
}
