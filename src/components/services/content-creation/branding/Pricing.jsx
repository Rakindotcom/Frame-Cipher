'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const defaultPackages = [
  {
    name: 'Brand Identity Starter',
    price: '৳40,000+',
    period: 'starting',
    suitableFor: 'Businesses with an existing logo that need a consistent system around it',
    features: [
      'Visual identity system built around your existing logo',
      'Primary, secondary & background color palette calibration',
      'Typography pairing rules, hierarchy & font recommendations',
      'Imagery, photography & art direction guidance',
      'Supporting graphic elements & iconography direction',
      '10 to 15 page Brand Identity Reference Guidebook',
      'Organized digital & vector asset library handover',
      'Structured revision rounds included'
    ]
  },
  {
    name: 'Full Brand Identity System',
    price: '৳70,000+',
    period: 'starting',
    suitableFor: 'New brands and businesses building a complete identity from scratch',
    popular: true,
    features: [
      'Comprehensive brand strategy & positioning session',
      'Full logo development or complete redesign (3 concept directions)',
      'Complete visual identity (colors, typography, imagery, graphic motifs)',
      'Brand voice framework, tone guidance & messaging pillars',
      'Key messaging, elevator pitch & terminology standards',
      '25 to 40 page Comprehensive Brand Manual',
      'Master vector source files (AI, SVG, EPS, PDF) & raster packages',
      'Rollout guidance for web, social, and business collateral'
    ]
  },
  {
    name: 'Rebrand & Repositioning',
    price: 'Custom Quote',
    period: 'tailored',
    suitableFor: 'Established businesses evolving an existing brand or entering new markets',
    features: [
      'In-depth brand equity audit & stakeholder discovery interviews',
      'Category competitor analysis & repositioning framework',
      'Modernized visual identity & updated brand architecture',
      'Complete brand voice, messaging & copywriting guidelines',
      'Legacy collateral audit & transition rollout roadmap',
      'Comprehensive Enterprise Brand Governance Manual',
      'Internal team rollout presentation & vendor onboarding support',
      'Tailored revision rounds & dedicated creative director queue'
    ]
  }
]

export default function Pricing({ service }) {
  const resolvedPackages = service?.pricing?.packages?.length ? service.pricing.packages : defaultPackages
  return (
    <UnifiedPricingSection
      title="Branding Service Pricing in Bangladesh"
      description="Branding investment varies based on whether your business requires a visual system built around an existing logo or an end-to-end strategic rebrand."
      packages={resolvedPackages}
    />
  )
}
