'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Sales Page / Long-Form Copy',
    price: '৳15,000/page',
    for: 'Dedicated sales pages and major offers',
    scope: 'Research, persuasion structure, full copy, one revision round',
    timeline: 'About 5 to 7 business days',
    cta: 'Request a Sales Page Quote',
  },
  {
    name: 'Proposal / Pitch Deck Copy',
    price: '৳12,000/document',
    for: 'B2B proposals and sales presentations',
    scope: 'Structure, narrative, full copy, one revision round',
    timeline: 'About 5 to 7 business days',
    cta: 'Request a Proposal Quote',
  },
  {
    name: 'VSL / Sales Script',
    price: '৳10,000/script',
    for: 'Video-based sales funnels',
    scope: 'Spoken script, persuasion structure, pacing and visual notes',
    timeline: 'About 3 to 5 business days',
    cta: 'Request a VSL Quote',
  },
  {
    name: 'Other Sales Collateral',
    price: 'Custom Quote',
    for: 'One-pagers, brochures, sales enablement and other materials',
    scope: 'Scope based on format and volume',
    timeline: 'Custom schedule',
    tag: 'Custom scope',
    cta: 'Discuss Sales Collateral',
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Sales Copywriting Pricing"
      description="Pricing depends on the format, offer complexity, research depth, proof available, and amount of copy required."
      packages={resolvedPackages}
    />
  )
}
