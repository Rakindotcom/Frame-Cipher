'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Flow / Landing Page Design',
    price: '৳20,000',
    scope: 'One key flow, up to 5 screens',
    timeline: '~1 week',
    featured: false,
    features: [
      'Strategy & flow mapping',
      'Wireframes',
      'UI design',
      'Interactive prototype',
      'Responsive design',
      'Design file handoff',
    ],
  },
  {
    name: 'Website UI/UX Package',
    price: '৳50,000',
    scope: 'Full site design, up to 15 screens',
    timeline: '~2 to 3 weeks',
    featured: true,
    features: [
      'Site UX & user flow mapping',
      'Wireframing',
      'Full UI design',
      'Interactive prototyping',
      'Responsive & accessibility-aware design',
      'Design system foundations',
      'Design file handoff',
    ],
  },
  {
    name: 'Application / Product Design',
    price: '৳120,000',
    scope: 'Multiple flows, design system, usability testing',
    timeline: '~4 to 6 weeks',
    featured: false,
    features: [
      'UX research & flow mapping',
      'Wireframing',
      'Full UI design',
      'Design system development',
      'Usability testing',
      'Interactive prototyping',
      'Developer handoff support',
    ],
  },
  {
    name: 'Complex / Multi-Role Product Design',
    price: 'Custom Quote',
    scope: 'Multiple user types, extensive flows, complex design system',
    timeline: '~6 to 10+ weeks',
    featured: false,
    features: [
      'Multi-role UX research & flows',
      'Extensive wireframing',
      'Full UI design',
      'Complex design system',
      'Usability testing',
      'Accessibility review',
      'Ongoing developer support',
    ],
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="UI/UX Design Pricing{' '} and Timeline."
      packages={resolvedPackages}
    />
  )
}
