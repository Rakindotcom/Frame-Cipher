'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'United Arab Emirates']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Content Strategy Service Areas"
      description="Framecipher provides content strategy services for businesses in Bangladesh and international markets."
      areas={markets}
    />
  )
}
