'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    icon: 'local',
    tag: 'Domestic Market',
    title: 'Google AdSense Support for Bangladeshi Publishers',
    paragraphs: [
      'We help Bangladesh-based bloggers, publishers, niche website owners, and businesses prepare their websites for AdSense review.',
      'For Bangladeshi websites, we assess the actual site rather than applying a generic “Bangladesh approval” formula.',
    ],
    points: [
      'Dhaka — Primary Hub',
      'Chittagong, Sylhet, and regional portals across Bangladesh',
      'Bangla, English, and bilingual publishing review',
    ],
  },
  {
    icon: 'global',
    tag: 'Global Delivery',
    title: 'International Publishers & Website Owners',
    paragraphs: [
      'Our AdSense approval support is also available to website owners serving audiences in markets such as the US, UK, Australia, Canada, and UAE.',
      'We review the website, content, language, traffic sources, and applicable policy considerations based on the actual project rather than assuming every market follows the same publishing model.',
    ],
    points: [
      'United States & United Kingdom',
      'Canada & Australia',
      'UAE & Gulf markets',
    ],
  },
]

export default function Markets() {
  return (
    <UnifiedServiceAreasSection
      title="Bangladesh & International Markets."
      description="AdSense preparation should reflect the market the website actually serves. We review sites for Bangladeshi and international publishers rather than applying a single approval formula everywhere."
      areas={areas}
    />
  )
}
