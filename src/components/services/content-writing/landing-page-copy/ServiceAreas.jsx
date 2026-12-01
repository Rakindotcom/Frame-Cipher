'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    label: 'Primary market',
    title: 'Bangladesh',
    body: [
      'We provide landing page copywriting for businesses targeting customers across Bangladesh. Depending on the audience, we can develop English, Bangla, or Bangla-English copy where appropriate. The language should reflect how the intended audience actually understands the offer rather than simply translating English sentences word for word.',
    ],
  },
  {
    label: 'International',
    title: 'US, UK, Australia, Canada &amp; UAE',
    body: [
      'We also work with businesses targeting markets including the United States, United Kingdom, Australia, Canada, and the UAE. International landing page copy may require adjustments to terminology, offers, examples, pricing presentation, trust signals, and audience expectations.',
    ],
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Landing Page Copywriting Service Areas"
      description="Landing page copy should be written for a specific market and audience, not for a generic international one."
      areas={areas}
    />
  )
}
