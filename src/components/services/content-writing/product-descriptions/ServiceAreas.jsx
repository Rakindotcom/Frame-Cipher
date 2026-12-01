'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'UAE']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Product Description Writing Service Areas"
      description="Framecipher is based in Dhaka and provides product description writing for businesses in Bangladesh and international markets."
      areas={markets}
    />
  )
}
