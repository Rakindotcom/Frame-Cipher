'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const defaultPackages = [
  {
    name: 'Single Design Piece',
    price: '৳5,000+',
    period: 'starting',
    suitableFor: 'One defined business or marketing design asset',
    features: [
      'One deliverable (flyer, one-pager, single ad, or poster)',
      'Custom layout tailored to your brand guidelines',
      'High-resolution print-ready and digital PDF exports',
      'Web-optimized PNG and JPG formats',
      'Structured revision rounds included'
    ]
  },
  {
    name: 'Pitch Deck / Presentation',
    price: '৳15,000+',
    period: 'starting',
    suitableFor: 'Structured presentation design for fundraising & sales',
    popular: true,
    features: [
      '10 to 20 slide custom structured presentation deck',
      'Narrative visual hierarchy, charts & infographics',
      'Problem, solution, market & financial projections slides',
      'Editable PowerPoint / Keynote / Canva master file',
      'Interactive digital PDF distribution export',
      'Structured revision rounds included'
    ]
  },
  {
    name: 'Print Collateral Package',
    price: '৳20,000+',
    period: 'starting',
    suitableFor: 'Multiple coordinated business materials',
    features: [
      'Coordinated business card, letterhead & envelope suite',
      'Multi-page corporate brochure or product booklet',
      'Event roll-up banner or conference backdrop',
      'Complete print-ready PDFs with bleeds & trim marks',
      'Editable Adobe InDesign / Illustrator source files',
      'Structured revision rounds included'
    ]
  },
  {
    name: 'Design Retainer',
    price: '৳25,000/mo',
    period: 'starting',
    suitableFor: 'Ongoing recurring design support at agreed volume',
    features: [
      'Agreed monthly quota of marketing and sales assets',
      'Priority turnaround and dedicated creative designer queue',
      'Decks, brochures, packaging updates & campaign banners',
      'Ongoing brand consistency & visual system governance',
      'Continuous template creation and asset organization',
      'Agreed turnaround expectations & revision workflow'
    ]
  }
]

export default function Pricing({ service }) {
  const resolvedPackages = service?.pricing?.packages?.length ? service.pricing.packages : defaultPackages
  return (
    <UnifiedPricingSection
      title="Graphic Design Pricing in Bangladesh"
      description="Graphic design pricing depends on the format, complexity, number of pages or assets, content readiness, production requirements, revision scope, and timeline."
      packages={resolvedPackages}
    />
  )
}
