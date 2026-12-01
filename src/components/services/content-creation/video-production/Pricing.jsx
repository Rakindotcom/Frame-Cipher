'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Simple Video',
    price: '৳25,000',
    tag: 'Entry Level',
    description: 'Interviews, simple promotional videos, and basic social content.',
    suitableFor: 'Interviews, simple promotional videos & basic social content',
    features: [
      'Single-location filming setup',
      'Professional cinema camera & wireless audio kit',
      'Basic lighting package for talking heads',
      'Video editing, pacing & audio leveling',
      'Platform export in 16:9 or 9:16',
      '1 structured revision round'
    ]
  },
  {
    name: 'Standard Production',
    price: '৳50,000',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Structured business, product, or promotional videos.',
    suitableFor: 'Business overviews, product videos & campaign promos',
    features: [
      'Concept development & script treatment outline',
      'Multi-camera setup with 3-point studio lighting',
      'Product macro shots & workplace b-roll capture',
      'Cinematic color grading & audio sweetening',
      'Licensed background music & lower thirds',
      'Horizontal 16:9 master + vertical 9:16 social cut'
    ]
  },
  {
    name: 'Brand Film / Campaign',
    price: '৳100,000',
    tag: 'Flagship Cinematic',
    description: 'Larger creative productions and campaign-focused content.',
    suitableFor: 'Brand films, TVC/OVC & multi-location campaign videos',
    features: [
      'Full creative direction, storyboard & narrative script',
      'Multi-location or studio crew with cinema optics',
      'Talent direction, styling & specialized lighting',
      'Motion graphics, title animations & custom sound design',
      'Comprehensive multi-platform asset library',
      'Dedicated creative director & priority turnaround'
    ]
  },
  {
    name: 'Ongoing Production',
    price: 'Custom Quote',
    tag: 'Monthly Retainer',
    description: 'Recurring content and campaign requirements.',
    suitableFor: 'Businesses building a regular, predictable video pipeline',
    features: [
      'Scheduled recurring monthly shoot days',
      'Batch production of short-form and long-form video',
      'Dedicated editing cadence and fast turnaround',
      'Reusable brand asset library maintenance',
      'Consistent visual style and brand voice alignment'
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Video Production Pricing in Bangladesh"
      description="Video production pricing depends on the scope. A simple interview video and a multi-location brand film both fall under video production, but require very different levels of planning, filming, crew, equipment, and post-production. Final pricing is confirmed after we review the production scope."
      packages={resolvedPackages}
    />
  )
}
