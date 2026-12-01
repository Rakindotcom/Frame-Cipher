'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Standard Product Description',
    price: '৳800/SKU',
    for: 'Individual products and smaller catalogs',
    scope: 'Research, feature-to-benefit copy, one platform format',
    timeline: '2 to 3 business days',
    cta: 'Start With This Scope',
    features: [
      'Product research',
      'Buyer-focused copy',
      'Feature-to-benefit translation',
      'One platform format',
      'One revision round',
      'Basic duplicate-content risk review',
    ],
  },
  {
    name: 'Bulk Catalog Package (50+ SKUs)',
    tag: 'Volume rate',
    price: '৳600/SKU',
    for: 'Larger ecommerce catalogs',
    scope: 'Standard scope at volume pricing with catalog prioritization',
    timeline: 'Scheduled in agreed batches',
    cta: 'Discuss Your Catalog',
    features: [
      'Everything in the standard scope',
      'Catalog prioritization',
      'Volume-based per-SKU pricing for 50+ SKUs)',
      'Batch delivery on an agreed schedule',
      'Product-copy guidelines for larger catalogs',
    ],
  },
  {
    name: 'Additional Platform Formatting',
    tag: 'Add-on',
    price: '৳200/SKU per platform',
    for: 'Multi-platform sellers',
    scope: 'Adaptation of approved copy for another platform',
    timeline: 'Added to the existing project timeline',
    cta: 'Add Another Platform',
    note: 'Applied on top of a product-description scope.',
    features: [
      'Adaptation of approved product copy',
      'Platform-specific structure and length',
      'Marketplace field formatting',
      'Consistent core product facts across listings',
    ],
  },
  {
    name: 'Custom Catalog Project',
    tag: 'Custom scope',
    price: 'Custom Quote',
    for: 'Large or specialized catalogs',
    scope: 'Scope based on catalog size, complexity, and research needs',
    timeline: 'Custom schedule after scoping',
    cta: 'Request a Custom Quote',
    features: [
      'Product-copy guidelines',
      'Category-specific structures',
      'Brand voice rules',
      'Required product fields',
      'Benefit-mapping rules',
      'Formatting standards',
      'Review procedures',
    ],
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Product Description Writing Pricing"
      description="Pricing depends on the number of SKUs, research depth, product complexity, platform requirements, and whether additional SEO deliverables are included."
      packages={resolvedPackages}
    />
  )
}
