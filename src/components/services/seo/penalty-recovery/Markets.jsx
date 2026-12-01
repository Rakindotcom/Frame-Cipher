'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    icon: 'local',
    tag: 'Domestic Market',
    title: 'Google Penalty Recovery for Bangladeshi Businesses',
    paragraphs: [
      'We support Bangladesh-based businesses, publishers, ecommerce websites, and service companies facing manual actions, organic traffic losses, technical visibility problems, or suspected Google updates.',
      'Our review can account for local search behavior, English or Bangla content, Bangladesh-focused SERPs, and the technical condition of the website itself.',
    ],
    points: [
      'Dhaka — Primary Hub',
      'Chittagong, Sylhet, and national SERPs across Bangladesh',
      'English and Bangla content recovery review',
    ],
  },
  {
    icon: 'global',
    tag: 'Global Delivery',
    title: 'International SEO Recovery',
    paragraphs: [
      'We also support businesses targeting markets such as the US, UK, Australia, Canada, UAE, and other international markets.',
      'Recovery analysis can include country-specific ranking changes, international site structure, regional content, market-level competitors, and other factors affecting organic visibility.',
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
      description="Search landscape differences demand market-specific recovery strategies across local and global indexes."
      areas={areas}
    />
  )
}
