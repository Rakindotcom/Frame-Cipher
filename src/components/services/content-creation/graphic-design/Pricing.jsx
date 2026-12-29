'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Design Piece',
    price: '৳5,000+',
    tag: 'One-Off Asset',
    description: 'One defined business or marketing design asset prepared for print or digital use.',
    suitableFor: 'One brochure, banner, label, one-pager, or sales sheet',
    features: [
      'Brand-aligned layout & visual hierarchy',
      'Print-ready (CMYK/bleed) or digital (RGB) export',
      'Agreed revision rounds before final delivery',
      'High-resolution PDF, PNG, or JPG deliverables',
    ],
  },
  {
    name: 'Pitch Deck / Presentation',
    price: '৳15,000+',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Structured presentation design for investor pitch decks, sales decks, or corporate profiles.',
    suitableFor: 'Startups, B2B sales teams & executive presentations',
    features: [
      'Clear information hierarchy & slide structuring',
      'Custom charts, diagrams & visual callouts',
      'Consistent typography, grid & brand styling',
      'Editable presentation handover & PDF export',
    ],
  },
  {
    name: 'Print Collateral Package',
    price: '৳20,000+',
    tag: 'Coordinated Set',
    description: 'Multiple coordinated business and marketing materials designed within one system.',
    suitableFor: 'Events, launches, stationery & multi-piece collateral',
    features: [
      'Coordinated suite of print & business materials',
      'Exact printer specifications, bleed & safe margins',
      'Press-ready PDF exports & digital copies',
      'Consistent brand language across every piece',
    ],
  },
  {
    name: 'Design Retainer',
    price: '৳25,000/month',
    tag: 'Ongoing Support',
    description: 'Recurring monthly design support with agreed asset scope, turnaround, and priority.',
    suitableFor: 'Businesses needing regular marketing & sales design',
    features: [
      'Monthly recurring design deliverables',
      'Reusable templates & brand-consistent system',
      'Defined turnaround expectations & revision workflow',
      'Custom scoping available for catalogues & packaging',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Graphic Design Pricing in Bangladesh"
      description="Graphic design pricing depends on the format, complexity, number of pages or assets, content readiness, production requirements, revision scope, and timeline. Larger company profiles, catalogues, annual reports, packaging systems, multi-format campaigns, and complex projects receive custom pricing."
      packages={packages}
    />
  )
}
