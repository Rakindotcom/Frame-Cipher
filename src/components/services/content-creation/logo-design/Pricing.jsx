'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Logo Redesign / Refresh',
    price: '৳15,000+',
    tag: 'Refresh & Modernize',
    description: 'Existing-logo assessment, redesign or refresh, refinement, and final file package.',
    suitableFor: 'Brands modernizing proportions, typography, or small-size usability',
    features: [
      'Existing logo assessment & usability audit',
      'Refresh or redesign direction preserving brand equity',
      'Refinement across color, monochrome & reversed versions',
      'Vector source files (AI, SVG, EPS, PDF) & digital exports',
    ],
  },
  {
    name: 'New Logo Design',
    price: '৳20,000+',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Discovery, concept directions, refinement, final logo files, and basic usage guidance.',
    suitableFor: 'New businesses, products, and full rebrands',
    features: [
      'Discovery, category & competitive visual review',
      'Three distinct creative concept directions',
      'Primary, secondary, horizontal, stacked & icon-only marks',
      'Full-color, monochrome, reversed & favicon/app icon',
      'Complete vector & digital file package + basic usage guidance',
    ],
  },
  {
    name: 'Logo + Extended Usage Guidelines',
    price: '৳25,000+',
    tag: 'Complete System',
    description: 'Logo design or redesign plus a more detailed usage reference for internal teams and vendors.',
    suitableFor: 'Growing brands needing strict cross-channel consistency',
    features: [
      'Everything in New Logo Design or Redesign',
      'Detailed clear space, minimum size & grid specifications',
      'Approved color codes & background contrast matrix',
      'Correct vs. incorrect usage documentation',
      'Full editable vector handover & multi-format exports',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Logo Design Pricing in Bangladesh"
      description="Logo design pricing depends on the project type, concept development requirements, number of variations, revision scope, and final deliverables. For businesses that need a complete visual identity beyond the logo, branding can be scoped separately."
      packages={packages}
    />
  )
}
