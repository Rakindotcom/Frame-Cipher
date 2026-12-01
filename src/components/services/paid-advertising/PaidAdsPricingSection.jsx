'use client'

import React from 'react'
import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

export const PAID_ADS_PACKAGES = [
  {
    name: 'Dollar Basis',
    price: '৳155',
    period: '/ USD',
    delivery: 'All-Inclusive Rate',
    suitableFor: 'Flexible ad spend with service charge included in the dollar rate',
    features: [
      '৳155 per USD including Framecipher service charge',
      'No separate monthly management retainer',
      'Campaign setup, targeting & ongoing optimization',
      'Conversion tracking & pixel/tag verification',
      'Transparent spend & performance reporting',
    ],
    cta: 'Start on Dollar Basis',
    highlight: false,
  },
  {
    name: 'Starter Monthly',
    price: '৳5,000',
    period: '/ month',
    delivery: '2 Ads Setup & Monitoring',
    suitableFor: 'Businesses running focused campaigns on direct ad spend',
    features: [
      '2 ads setup & monthly monitoring',
      'Audience targeting & bidding optimization',
      'Conversion tracking & event verification',
      'Budget pacing & wasted-spend control',
      'Monthly performance summary report',
    ],
    cta: 'Choose Starter Plan',
    highlight: false,
  },
  {
    name: 'Growth Monthly',
    price: '৳7,000',
    period: '/ month',
    delivery: '5 Ads Setup & Monitoring',
    suitableFor: 'Growing brands scaling multiple ad sets & creative tests',
    features: [
      '5 ads setup & monthly monitoring',
      'Multi-angle creative & audience testing',
      'Conversion tracking & signal verification',
      'Weekly optimization & performance tuning',
      'Bi-weekly performance & ROI reporting',
    ],
    cta: 'Choose Growth Plan',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Scale Monthly',
    price: '৳12,000',
    period: '/ month',
    delivery: '10 Ads Setup & Monitoring',
    suitableFor: 'High-velocity brands running full-funnel acquisition',
    features: [
      '10 ads setup & monthly monitoring',
      'Full-funnel prospecting & retargeting structure',
      'Advanced conversion & attribution tracking',
      'Priority bid, budget & fatigue management',
      'Executive ROI & scaling roadmap reporting',
    ],
    cta: 'Choose Scale Plan',
    highlight: false,
  },
]

export default function PaidAdsPricingSection({
  title = 'Paid Advertising Pricing.',
  description = 'Choose between two transparent pricing models: Dollar Basis at ৳155 per USD (all-inclusive with our service charges), or Monthly Management starting at ৳5,000/month for 2 ads, ৳7,000/month for 5 ads, and ৳12,000/month for 10 ads setup and monitoring.',
}) {
  return (
    <UnifiedPricingSection
      id="pricing"
      title={title}
      description={description}
      packages={PAID_ADS_PACKAGES}
    />
  )
}
