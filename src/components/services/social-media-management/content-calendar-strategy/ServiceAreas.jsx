'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    icon: 'local',
    tag: 'Domestic Market',
    title: 'Content Strategy in Bangladesh',
    paragraphs: [
      'For Bangladeshi businesses, our planning accounts for regional nuance, audience behavior, and commercial peak seasons.',
      'We align publishing calendars with local buying cycles, cultural tone, and platform preferences across Dhaka and major commercial hubs.',
    ],
    points: [
      'Local campaigns & commercial seasons',
      'Audience behavior & consumption habits',
      'Seasonal & festive opportunities (Eid, Puja, Pohela Boishakh)',
      'Business priorities & sales peaks',
      'Bangla-English communication & code-switching',
    ],
  },
  {
    icon: 'global',
    tag: 'Global Delivery',
    title: 'International Content Strategy',
    paragraphs: [
      'We manage multi-platform planning for brands targeting mature English-speaking and GCC markets, including the United States, United Kingdom, Australia, Canada, United Arab Emirates, and other locations worldwide.',
      'For international campaigns, content planning accounts for time zones, local customer journeys, tone expectations, and cross-channel publishing schedules while preserving your core brand positioning.',
    ],
    points: [
      'United States & United Kingdom',
      'Australia & Canada',
      'United Arab Emirates & GCC markets',
      'Cross-timezone publishing & local customer journeys',
    ],
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Content Calendar & Strategy Service Areas."
      description="Framecipher is based in Dhaka and provides Content Calendar & Strategy Services for businesses across Bangladesh and international markets."
      areas={areas}
    />
  )
}
