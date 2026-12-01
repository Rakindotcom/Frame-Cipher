'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    number: '01',
    name: 'Single Landing Page',
    price: '৳10,000/page',
    bestFor: 'Single campaigns and focused offers',
    timeline: '3 to 5 business days',
    includes: [
      'Offer and audience research',
      'Traffic-source review',
      'Message strategy',
      'Landing page structure',
      'Full landing page copy',
      'Headline, subheadline & CTA development',
      'Objection handling',
      'Proof placement recommendations',
      'SEO-aware recommendations',
      'One agreed revision round',
    ],
  },
  {
    number: '02',
    name: 'Landing Page + Variants',
    price: '৳15,000/page',
    bestFor: 'Campaigns requiring testing',
    timeline: '3 to 5 days, plus 2 to 3 days per variant set',
    includes: [
      'Offer and audience research',
      'Traffic-source review',
      'Message strategy',
      'Landing page structure',
      'Full landing page copy',
      'Headline, subheadline & CTA development',
      'Objection handling',
      'Proof placement recommendations',
      'SEO-aware recommendations',
      'Agreed copy variants (headline, CTA or section-level)',
      'Testing notes and hypotheses',
      'One agreed revision round',
    ],
  },
  {
    number: '03',
    name: 'Multi-Page Campaign',
    price: 'Custom',
    bestFor: 'Larger campaigns and multiple audiences',
    timeline: 'Custom, based on page count and review',
    includes: [
      'Offer and audience research per campaign',
      'Traffic-source review per campaign',
      'Message strategy and messaging map',
      'Page structure for each campaign page',
      'Full copy for each campaign-specific page',
      'Headline and CTA development across pages',
      'Objection handling per audience segment',
      'Proof placement recommendations',
      'SEO-aware recommendations',
      'Cross-page message consistency review',
      'One agreed revision round',
    ],
  },
  {
    number: '04',
    name: 'Ongoing Copy Optimization',
    price: 'Custom',
    bestFor: 'Active campaigns with sufficient traffic',
    timeline: 'Ongoing, agreed per cycle',
    includes: [
      'Ongoing copy support after launch',
      'Test hypothesis development',
      'Copy variants and refinements',
      'Headline, CTA and section-level iteration',
      'Objection handling updates',
      'Proof placement recommendations as new evidence arrives',
      'SEO-aware recommendations',
      'Message consistency review across live pages',
      'Copy performance review and next-step recommendations',
      'Agreed revision rounds per cycle',
    ],
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Landing Page Copywriting Pricing"
      description="Pricing depends on the offer, research requirements, page length, complexity, traffic source, number of stakeholders, and testing requirements."
      packages={resolvedPackages}
    />
  )
}
