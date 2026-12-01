'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    icon: 'local',
    tag: 'Domestic Market',
    title: 'YouTube Management in Bangladesh',
    paragraphs: [
      'Our Bangladesh-focused strategies account for local audience habits, Dhaka commercial culture, language nuances, and domestic buying behavior across Dhaka, Chattogram, Sylhet, Gazipur, Narayanganj, Rajshahi, Khulna, and other commercial hubs across Bangladesh.',
      'We understand how Bangladeshi audiences discover video content on YouTube, mobile viewing patterns, and regional search behavior.',
    ],
    points: [
      'Market-specific audience research',
      'Search intent & keyword research',
      'Localized content planning & cultural alignment',
    ],
  },
  {
    icon: 'global',
    tag: 'Global Delivery',
    title: 'International YouTube Management',
    paragraphs: [
      'We manage YouTube channels targeting international audiences across mature English-speaking and GCC markets, including the United States, United Kingdom, Australia, Canada, United Arab Emirates, and other locations worldwide.',
      'Every channel strategy is calibrated for regional viewer expectations, search demand, and conversion goals.',
    ],
    points: [
      'Cultural & linguistic alignment',
      'Strategic channel positioning',
      'Conversion funnel integration',
    ],
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="YouTube Management Service Areas."
      description="Framecipher provides YouTube management for businesses in Bangladesh and international markets."
      areas={areas}
    />
  )
}
