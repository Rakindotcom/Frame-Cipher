'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Per-Project',
    price: '৳15,000+',
    cadence: 'One-Time Project',
    description: 'A defined video, photography, design, or creative production project.',
    bestFor: 'One-time production needs',
    features: [
      'Single video, photoshoot, or design project',
      'Defined creative brief and scope',
      'High-definition editing and color work',
      'Platform-ready exports included',
      'Structured revision round included'
    ]
  },
  {
    name: 'Growth',
    price: '৳40,000/month',
    cadence: 'Monthly Retainer',
    description: 'Recurring short-form video, graphics, and related creative production.',
    bestFor: 'Businesses building a regular content pipeline',
    features: [
      'Batch short-form vertical videos (Reels/Shorts)',
      'Branded social media graphics & carousels',
      'Monthly production schedule & editorial cadence',
      'Consistent visual brand identity alignment',
      'Platform-ready dimensions & caption integration'
    ]
  },
  {
    name: 'Full Production',
    price: '৳75,000/month',
    cadence: 'Comprehensive Monthly',
    isPopular: true,
    description: 'Multi-format video, photography, design, and ongoing creative production.',
    bestFor: 'Businesses with broader monthly production needs',
    features: [
      'Multi-format video production (Short & Long form)',
      'Commercial photography & product shoots',
      'Motion graphics, kinetic typography & animations',
      'Graphic design for campaigns, ads & print',
      'Priority turnaround & dedicated creative director'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    cadence: 'Tailored Retainer',
    description: 'Larger campaigns, launches, multi-location, or multi-market production.',
    bestFor: 'Larger organizations and complex campaigns',
    features: [
      'Comprehensive multi-market campaign production',
      'Multi-location studio & crew coordination',
      'Extensive talent, styling & prop management',
      'Complete reusable visual asset library',
      'Custom SLAs and expedited production workflows'
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Content Creation Pricing"
      description="Content creation pricing varies because production requirements vary. A simple graphic and a multi-location video production do not require the same amount of creative, production, equipment, editing, or coordination. Our starting pricing provides a reference point. Your final proposal confirms the actual scope, deliverables, timeline, revisions, and production requirements."
      packages={resolvedPackages}
    />
  )
}
