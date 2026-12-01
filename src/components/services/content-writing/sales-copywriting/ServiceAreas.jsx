'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Bangladesh & International Sales Copywriting"
      description="Framecipher is based in Dhaka and provides sales copywriting for businesses across Bangladesh and international clients in the US, UK, Australia, and Canada."
      areas={markets}
    />
  )
}
