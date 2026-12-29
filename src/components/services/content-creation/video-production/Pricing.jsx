'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Simple Video',
    price: '৳25,000',
    tag: 'Starting From',
    description: 'Interviews, simple promotional videos, and basic social content.',
    suitableFor: 'Interviews, simple promotional videos & basic social content',
    features: [
      'Single-location filming setup',
      'Cinema camera & clean audio capture',
      'Lighting setup for interviews or promos',
      'Editing, pacing & audio leveling',
      'Platform export in 16:9 or 9:16',
    ],
  },
  {
    name: 'Standard Production',
    price: '৳50,000',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Structured business, product, or promotional videos.',
    suitableFor: 'Business overviews, product videos & campaign promos',
    features: [
      'Concept development & script structure',
      'Multi-camera setup with controlled studio/location lighting',
      'Product shots & workplace B-roll capture',
      'Color grading, audio balancing & lower thirds',
      'Horizontal 16:9 master + vertical 9:16 social cut',
    ],
  },
  {
    name: 'Brand Film / Campaign',
    price: '৳100,000',
    tag: 'Flagship',
    description: 'Larger creative productions and campaign-focused content.',
    suitableFor: 'Brand films, TVC/OVC & multi-location campaign videos',
    features: [
      'Full creative direction, storyboard & narrative script',
      'Multi-location or studio crew with cinema optics',
      'Talent coordination, styling & lighting design',
      'Motion graphics, titles & custom sound design',
      'Multi-platform master & promotional cut-downs',
    ],
  },
  {
    name: 'Ongoing Production',
    price: 'Custom',
    tag: 'Recurring',
    description: 'Recurring content and campaign requirements.',
    suitableFor: 'Businesses building a regular video pipeline',
    features: [
      'Scheduled recurring monthly shoot days',
      'Batch production of short-form and long-form video',
      'Dedicated editing cadence & review workflow',
      'Reusable brand visual library',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Video Production Pricing in Bangladesh"
      description="Video production pricing depends on the scope. A simple interview video and a multi-location brand film both fall under video production, but require very different levels of planning, filming, crew, equipment, and post-production. Final pricing is confirmed after we review the production scope."
      packages={packages}
    />
  )
}
