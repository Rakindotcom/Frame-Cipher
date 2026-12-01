'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'UAE', 'Other international markets']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Website Content Writing Service Areas"
      description="Terminology, examples, positioning, tone, audience expectations, and local context may all need to be considered rather than translated."
      areas={markets}
    />
  )
}
