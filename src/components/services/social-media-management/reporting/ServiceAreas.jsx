'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    title: 'Bangladesh',
    body: 'Framecipher is based in Dhaka and provides social media reporting and analytics for businesses across Bangladesh. Reporting can be contextualized around the business\u2019s target audience, market, platform mix, and objectives rather than relying automatically on generic global benchmarks.',
  },
  {
    title: 'International Markets',
    body: 'We also support businesses operating in the United States, the United Kingdom, Australia, Canada, the United Arab Emirates, and other international markets. International reporting can account for differences in audience location, market, platform mix, campaign objectives, and available performance data.',
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Monthly Reporting & Analytics Service Areas"
      description="Performance benchmarks, platform mix, and audience composition differ by market, so reporting is contextualized rather than averaged."
      areas={areas}
    />
  )
}
