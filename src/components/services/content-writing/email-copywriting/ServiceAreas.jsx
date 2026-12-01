'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'United Arab Emirates']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Bangladesh & International Email Copywriting"
      description="Framecipher is based in Dhaka and provides email copywriting for businesses across Bangladesh and international clients in the US, UK, Australia, Canada, and UAE."
      areas={markets}
    />
  )
}
