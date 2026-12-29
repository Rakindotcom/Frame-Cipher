'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Graphic',
    price: '৳1,000/graphic',
    tag: 'Standalone',
    description: 'One platform-formatted feed or Story graphic built for mobile readability.',
    suitableFor: 'Occasional or standalone design needs',
    features: [
      'Platform-specific formatting (Feed or Story)',
      'Crop and safe-zone review',
      'Brand consistency check',
      'One round of revisions included',
    ],
  },
  {
    name: 'Carousel Package',
    price: '৳4,000/carousel',
    tag: 'Up to 8 Slides',
    description: 'Full sequenced carousel up to 8 slides with opening hook, progression, and closing CTA.',
    suitableFor: 'Educational, promotional, or storytelling content',
    features: [
      'Up to 8 connected carousel slides',
      'Opening hook & closing CTA design',
      'Platform-specific formatting & safe-zone check',
      'One round of revisions included',
    ],
  },
  {
    name: 'Template System',
    price: '৳12,000',
    tag: '3–5 Templates',
    description: '3–5 reusable editable templates for recurring posts, Stories, or carousels.',
    suitableFor: 'Teams that want to manage recurring graphics internally',
    features: [
      '3–5 brand-aligned reusable editable templates',
      'Built for recurring formats (tips, offers, quotes)',
      'Basic usage guidance for internal teams',
      'One round of revisions included',
    ],
  },
  {
    name: 'Monthly Graphics Retainer',
    price: '৳20,000/month',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Ongoing social graphic production at an agreed monthly volume and publishing cadence.',
    suitableFor: 'Businesses needing regular social graphic support',
    features: [
      'Agreed monthly batch of feed, Story & carousel graphics',
      'Multi-platform aspect-ratio adaptations',
      'Crop, safe-zone & brand consistency review',
      'Organized monthly delivery & revision rounds',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Social Media Graphics Pricing in Bangladesh"
      description="Pricing depends on graphic volume, format, content complexity, platform adaptations, template requirements, and production frequency. Starting references are confirmed against your exact monthly or project scope."
      packages={packages}
    />
  )
}
