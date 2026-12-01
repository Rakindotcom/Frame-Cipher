'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const defaultPackages = [
  {
    name: 'New Logo Design',
    price: '৳20,000+',
    period: 'starting',
    suitableFor: 'New businesses, startups, and new product ventures',
    features: [
      'Strategic discovery & competitor category review',
      '3 distinct, fully developed creative concept directions',
      'Refinement of chosen direction (kerning, balance, proportions)',
      'Primary horizontal, stacked vertical & icon-only lockups',
      'Full-color, solid black & reversed white colorways',
      'Vector master source files (AI, SVG, EPS, PDF)',
      'High-resolution transparent PNG & web JPG exports',
      'Favicon & app icon package (multi-resolution)',
      'Basic logo usage reference guidelines document'
    ]
  },
  {
    name: 'Logo Redesign / Refresh',
    price: '৳15,000+',
    period: 'starting',
    suitableFor: 'Established businesses updating an outdated or inconsistent mark',
    features: [
      'Brand equity & recognized visual elements assessment',
      'Modernized proportions, typography, and geometry',
      'Resolution of technical scaling & digital display bottlenecks',
      'Refined color palette and monochrome contrast optimization',
      'Complete vector source file suite (AI, SVG, EPS, PDF)',
      'Favicon, app icon & social profile avatar assets',
      'Organized file handover and updated usage reference'
    ]
  },
  {
    name: 'Logo + Extended Guidelines',
    price: '৳25,000+',
    period: 'starting',
    suitableFor: 'Growing companies wanting rigorous internal usage governance',
    popular: true,
    features: [
      'Complete New Logo or Redesign scope included',
      'Expanded 10 to 15 page Brand Usage Guidebook',
      'Precise clear space, minimum size & placement rules',
      'Comprehensive color specifications (HEX, RGB, CMYK, Pantone)',
      'Approved primary & secondary typography pairing rules',
      'Co-branding, sponsorship & partner lockup rules',
      'Extensive visual incorrect usage & distortion examples'
    ]
  }
]

export default function Pricing({ service }) {
  const resolvedPackages = service?.pricing?.packages?.length ? service.pricing.packages : defaultPackages
  return (
    <UnifiedPricingSection
      title="Logo Design Pricing in Bangladesh"
      description="Transparent, fixed investment tiers based on concept depth, revision scope, brand guidelines detail, and deliverable packages."
      packages={resolvedPackages}
    />
  )
}
