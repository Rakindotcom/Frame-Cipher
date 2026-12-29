'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Per-Project',
    price: '৳15,000+',
    cadence: 'One-time',
    description: 'A defined video, photography, design, or creative production project.',
    bestFor: 'One-time production needs',
    features: [
      'Defined video, photography, or design project',
      'Creative brief and scope alignment',
      'Editing, color work, and platform-ready exports',
      'Structured review and agreed revision round',
    ],
  },
  {
    name: 'Growth',
    price: '৳40,000/month',
    cadence: 'Monthly',
    description: 'Recurring short-form video, graphics, and related creative production.',
    bestFor: 'Businesses building a regular content pipeline',
    features: [
      'Recurring short-form vertical videos (Reels, Shorts & TikTok)',
      'Branded social media graphics & campaign visuals',
      'Scheduled monthly production cadence',
      'Consistent brand direction & platform formats',
    ],
  },
  {
    name: 'Full Production',
    price: '৳75,000/month',
    cadence: 'Monthly',
    isPopular: true,
    description: 'Multi-format video, photography, design, and ongoing creative production.',
    bestFor: 'Businesses with broader monthly production needs',
    features: [
      'Multi-format video production (short & long form)',
      'Commercial photography & product shoots',
      'Motion graphics & campaign design assets',
      'Dedicated creative coordination & priority turnaround',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    cadence: 'Custom scope',
    description: 'Larger campaigns, launches, multi-location, or multi-market production.',
    bestFor: 'Larger organizations and complex campaigns',
    features: [
      'Multi-location or multi-market campaign production',
      'Extended crew, talent, styling & equipment coordination',
      'Complete reusable brand visual library',
      'Custom timelines, licensing & delivery workflows',
    ],
  },
]


export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Content Creation Pricing"
      description="Content creation pricing varies because production requirements vary. A simple graphic and a multi-location video production do not require the same amount of creative, production, equipment, editing, or coordination. Our starting pricing provides a reference point. Your final proposal confirms the actual scope, deliverables, timeline, revisions, and production requirements."
      packages={packages}
    />
  )
}
