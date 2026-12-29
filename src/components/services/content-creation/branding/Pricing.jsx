'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Brand Identity Starter',
    price: '৳40,000+',
    tag: 'Around Existing Logo',
    description: 'Color, typography, visual direction, and basic guidelines built around an existing logo.',
    suitableFor: 'Businesses with an existing logo that need a consistent identity system',
    features: [
      'Competitive review & visual direction',
      'Color palette & typography system',
      'Imagery & supporting graphic direction',
      'Basic brand guidelines & organized asset handoff',
      'Agreed revision rounds before final delivery',
    ],
  },
  {
    name: 'Full Brand Identity System',
    price: '৳70,000+',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Strategy, logo where required, full visual and voice system, and comprehensive guidelines.',
    suitableFor: 'New brands and businesses building an identity from the ground up',
    features: [
      'Brand strategy session, positioning & competitive review',
      'Logo development or integration + full visual identity system',
      'Brand voice & messaging framework',
      'Comprehensive brand guidelines documentation',
      'Editable source files, vector exports & organized asset library',
    ],
  },
  {
    name: 'Rebrand & Repositioning',
    price: 'Custom Quote',
    tag: 'Strategic Evolution',
    description: 'Brand audit, strategy realignment, updated identity, messaging, and transition planning.',
    suitableFor: 'Established businesses evolving an existing brand',
    features: [
      'Full existing brand audit & stakeholder alignment',
      'Positioning reassessment & updated visual/verbal identity',
      'Comprehensive guidelines & legacy asset migration guidance',
      'Rollout support & coordinated creative applications',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Branding Service Pricing in Bangladesh"
      description="Branding costs vary because a complete identity system can range from a visual system built around an existing logo to a full strategic rebrand. Starting prices are confirmed after reviewing strategy depth, identity components, messaging scope, guideline depth, and applications."
      packages={packages}
    />
  )
}
