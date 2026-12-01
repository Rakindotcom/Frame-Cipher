'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const markets = ['United States', 'United Kingdom', 'Australia', 'Canada', 'UAE', 'Other international markets']

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="SEO & Blog Writing Service Areas"
      description="Search behavior, terminology, and content expectations vary by region and language, and research accounts for that instead of applying one market&rsquo;s patterns everywhere."
      areas={markets}
    />
  )
}
