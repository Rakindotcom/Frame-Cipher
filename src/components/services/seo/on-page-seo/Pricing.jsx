'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Page Optimization',
    price: '৳8,000',
    period: 'starting',
    scope:
      'One page with search-intent, content, metadata, structure, and internal-link recommendations',
    delivery: '~3–5 business days',
    features: [
      'Search intent & competitor analysis',
      'Content depth & structure rewrite',
      'Metadata & heading optimization',
      'Contextual internal linking',
      'Turnaround in ~3–5 business days',
    ],
    cta: 'Select Plan',
    popular: false,
  },
  {
    name: 'Standard Site — Up to 10 Pages',
    price: '৳35,000',
    period: 'starting',
    scope:
      'Multiple-page content, metadata, structure, keyword mapping, and internal-link optimization',
    delivery: '~2–3 weeks',
    features: [
      'Comprehensive keyword-to-page mapping',
      'Content & structure for up to 10 key URLs',
      'Heading hierarchy & metadata suites',
      'Cross-page internal link architecture',
      'Turnaround in ~2–3 weeks',
    ],
    cta: 'Select Plan',
    popular: true,
  },
  {
    name: 'Large Site — 10–30 Pages',
    price: '৳75,000',
    period: 'starting',
    scope:
      'Larger content optimization project with extensive page analysis, mapping, and internal-link work',
    delivery: '~4–6 weeks',
    features: [
      'Keyword cannibalization elimination',
      'Deep semantic & entity optimization',
      'Full catalog or service cluster rewrite',
      'Conversion-focused UX improvements',
      'Turnaround in ~4–6 weeks',
    ],
    cta: 'Select Plan',
    popular: false,
  },
  {
    name: 'Ongoing On-Page Optimization',
    price: '৳20,000',
    period: '/month',
    scope:
      'Continuous content updates, performance review, competitor monitoring, and optimization recommendations',
    delivery: 'Monthly Cadence',
    features: [
      'Monthly search performance audits',
      'Content freshness updates & gap closing',
      'Competitor ranking change monitoring',
      'Ongoing internal link expansion',
      'Monthly progress & telemetry reporting',
    ],
    cta: 'Select Plan',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="On-Page SEO Pricing in Bangladesh."
      description="On-page SEO pricing depends on the number of pages, existing content quality, research requirements, content-writing needs, internal-linking scope, and level of implementation required."
      packages={packages}
    />
  )
}
