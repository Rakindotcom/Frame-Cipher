'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const pricingTiers = [
  {
    name: 'MVP Development',
    price: '৳300,000',
    delivery: '~6 to 10 weeks',
    featured: false,
    includes: [
      'Core feature set',
      'Single platform build',
      'Basic backend',
      'Standard UI/UX',
      'Foundational testing',
      'Store launch support',
    ],
  },
  {
    name: 'Native Android or iOS App',
    price: '৳500,000',
    delivery: '~10 to 14 weeks',
    featured: true,
    includes: [
      'One platform, moderate complexity',
      'Custom UI/UX design',
      'Standard integrations',
      'Moderate backend scope',
      'Real-device testing',
      'Store submission support',
    ],
  },
  {
    name: 'Cross-Platform App',
    price: '৳600,000',
    delivery: '~10 to 16 weeks',
    featured: false,
    includes: [
      'Android + iOS shared codebase',
      'Platform-aware UI/UX',
      'Moderate to full feature set',
      'API & backend integration',
      'Dual-store release prep',
      'Post-launch support window',
    ],
  },
  {
    name: 'SaaS / Enterprise App',
    price: 'Custom Quote',
    delivery: '~16 to 24+ weeks',
    featured: false,
    includes: [
      'Multi-user architecture',
      'Complex integrations',
      'Scalability planning',
      'Security & role-based access',
      'Admin dashboards',
      'Dedicated architecture & DevOps',
    ],
  },
]

export default function Pricing() {
  const resolvedPackages = pricingTiers
  return (
    <UnifiedPricingSection
      title="App Development Pricing and Timeline."
      packages={resolvedPackages}
    />
  )
}
