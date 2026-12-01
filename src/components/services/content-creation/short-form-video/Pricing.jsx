'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Starter Batch',
    price: '৳15,000',
    tag: 'Single Batch',
    description: 'Businesses testing short-form with a small batch of high-impact videos.',
    suitableFor: 'Businesses testing short-form with a small batch',
    features: [
      'Batch of 3 to 5 short-form videos',
      'Concept planning and hook development',
      'Single focused filming session',
      'Fast-paced mobile editing and sound design',
      'Dynamic branded captions and subtitles',
      'Platform exports for Reels, TikTok, or Shorts'
    ]
  },
  {
    name: 'Growth',
    price: '৳30,000/month',
    tag: 'Monthly Flow',
    isPopular: true,
    description: 'Businesses building a consistent monthly content flow.',
    suitableFor: 'Businesses building a consistent monthly content flow',
    features: [
      'Monthly batch of 8 to 12 short-form videos',
      'Comprehensive monthly content calendar',
      'Founder, product, or educational video mixes',
      'A/B hook variations for paid social campaigns',
      'Branded caption styles and animated graphics',
      'Priority turnaround and scheduled delivery'
    ]
  },
  {
    name: 'High-Volume',
    price: '৳55,000/month',
    tag: 'Scale Output',
    description: 'Brands requiring larger monthly content output.',
    suitableFor: 'Brands requiring larger monthly content output',
    features: [
      'Monthly batch of 15 to 20+ short-form videos',
      'Multiple filming sessions and location changes',
      'Advanced motion graphics, sound design & transitions',
      'Multiple ad creative variations per hook',
      'Dedicated editor & creative director',
      'Full asset archive and performance iteration'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    tag: 'Multi-Brand',
    description: 'Large-scale or multi-brand content production.',
    suitableFor: 'Large-scale or multi-brand content production',
    features: [
      'Custom volume and multi-market production',
      'Studio and on-location crew coordination',
      'Professional talent casting and styling',
      'Cross-platform distribution packaging',
      'Expedited SLA and dedicated production team'
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Short-Form Video Production Pricing in Bangladesh"
      description="Short-form video pricing depends on the number of videos, filming requirements, creative development, production setup, editing complexity, and final deliverables. For recurring content, batch production is structured around a monthly content requirement rather than pricing every video separately."
      packages={resolvedPackages}
    />
  )
}
