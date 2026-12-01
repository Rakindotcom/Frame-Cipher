'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'United Arab Emirates', 'Other markets']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Service Areas"
      description="Framecipher provides case study writing services from Dhaka for businesses across Bangladesh and international clients in the US, UK, Australia, Canada, UAE, and other markets."
      areas={markets}
    />
  )
}
