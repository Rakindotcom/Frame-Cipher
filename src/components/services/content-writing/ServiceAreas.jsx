'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    title: 'Bangladesh',
    body: 'Framecipher provides content writing services for businesses across Bangladesh, including Dhaka and other locations. Depending on the audience and project, content can be produced in English, Bangla, or a suitable bilingual format. Local audience considerations, terminology, offers, and cultural context can be incorporated where relevant.',
  },
  {
    title: 'International Markets',
    body: 'We also support businesses targeting markets such as the United States, the United Kingdom, Australia, Canada, the UAE, and other international markets. International content is developed around the intended audience and market rather than simply translating an existing piece word for word.',
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Content Writing Services in Bangladesh & International Markets"
      description="Content for international audiences should be adapted to that audience, not simply reworded from a local version."
      areas={areas}
    />
  )
}
