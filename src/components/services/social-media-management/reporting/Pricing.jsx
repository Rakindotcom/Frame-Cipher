'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const plans = [
  {
    name: 'Standalone Reporting',
    price: '৳8,000/month',
    bestFor: 'Businesses managing social media in-house',
    included: [
      'Cross-platform report',
      'KPI tracking',
      'Content performance',
      'Growth analysis',
      'Recommendations',
    ],
  },
  {
    name: 'Advanced Analytics',
    price: '৳15,000/month',
    bestFor: 'Businesses needing more detailed analysis',
    included: [
      'Deeper performance analysis',
      'Custom KPIs',
      'Competitive context',
      'Campaign analysis',
      'Quarterly deep-dives',
    ],
  },
  {
    name: 'Bundled Reporting',
    price: 'Included',
    bestFor: 'Businesses using ongoing management',
    included: [
      'Reporting integrated with selected Framecipher social media management services',
    ],
  },
  {
    name: 'Enterprise / Multi-Brand',
    price: 'Custom Quote',
    bestFor: 'Large or complex organizations',
    included: [
      'Multi-account',
      'Multi-market',
      'Custom KPI framework',
      'Consolidated reporting',
    ],
  },
]

export default function Pricing() {
  const resolvedPackages = plans
  return (
    <UnifiedPricingSection
      title="Monthly Reporting & Analytics Pricing"
      description="Monthly reporting pricing depends on the number of platforms, reporting depth, tracking requirements, competitive analysis, and whether reporting is delivered standalone or alongside broader social media management."
      packages={resolvedPackages}
    />
  )
}
