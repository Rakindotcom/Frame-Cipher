'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    icon: 'local',
    tag: 'Dhaka & Nationwide',
    title: 'Bangladesh',
    paragraphs: [
      'For Bangladesh-focused businesses, we can account for local search behavior and the language preferences of the target audience.',
      'Depending on the business, that may involve English content, Bangla search patterns, or a combination of both.',
      'We also consider local service terminology, geographic relevance, customer expectations, and the way Bangladesh-based users search for products and services.',
    ],
  },
  {
    icon: 'global',
    tag: 'US / UK / AU / CA / UAE',
    title: 'International Markets',
    paragraphs: [
      'We support businesses targeting international audiences, including the US, UK, Australia, Canada, and UAE.',
      'The goal is not to translate the same page mechanically for every market. Content should reflect the language, terminology, search behavior, and intent of the audience being targeted.',
    ],
    points: [
      'Market-specific search intent',
      'Regional terminology',
      'Local spelling and language variations',
      'Location-specific service pages',
      'International keyword mapping',
      'Localized content',
      'Currency and commercial terminology',
      'Internal linking between market-specific pages',
      'Consistency across international content',
    ],
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="On-Page SEO for Bangladesh & International Markets."
      description={[
        'Search behavior can vary between markets, languages, and audiences. We adapt on-page recommendations to the market a business is actually trying to reach.',
        'Our approach is based on the search behavior and commercial intent of your target market rather than applying generic country assumptions.',
      ]}
      areas={areas}
    />
  )
}
