'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'How often should a website be maintained?',
    answer: 'Maintenance frequency depends on the platform, update cycle, website complexity, traffic, integrations, and business importance. More active or complex websites generally need closer monitoring and more frequent maintenance.',
  },
  {
    question: 'Do you test website updates before applying them?',
    answer: 'Where the platform and environment support a staging workflow, we can review and test updates before moving them to production.',
  },
  {
    question: 'Are backups actually tested?',
    answer: 'Our maintenance approach includes recovery testing rather than treating the existence of a backup as proof that recovery will work.',
  },
  {
    question: 'Do you maintain websites built by other developers?',
    answer: 'Yes. We start with an assessment of the current website, access, security, backups, dependencies, integrations, and known issues before taking over ongoing maintenance.',
  },
  {
    question: 'What happens if my website goes down?',
    answer: 'We investigate the incident, identify the cause, and work to restore critical functionality as quickly as the applicable support plan allows. Where an appropriate tested backup exists, it may be used as part of recovery.',
  },
  {
    question: 'What happens if my website gets hacked?',
    answer: 'We assess the incident, identify the affected areas, work to remove the issue where possible, restore the website when appropriate, and address the underlying security weaknesses within the agreed scope.',
  },
  {
    question: 'Is content updating included in website maintenance?',
    answer: 'Minor text, image, product, or page updates can be included depending on the maintenance plan. Larger content projects or extensive new page creation are usually scoped separately.',
  },
  {
    question: 'Do you maintain ecommerce websites?',
    answer: 'Yes. Ecommerce maintenance can include product updates, checkout checks, payment integrations, order flows, inventory-related systems, performance, and connected apps or plugins.',
  },
  {
    question: 'Do you provide website maintenance for WordPress, Shopify, Wix, Webflow, and custom websites?',
    answer: 'Yes, maintenance can be structured around supported platforms including WordPress, WooCommerce, Shopify, Wix, Webflow, Magento, and custom applications such as Next.js.',
  },
  {
    question: 'Does website maintenance include SEO?',
    answer: 'Technical SEO checks and maintenance can be included where specified, such as broken links, metadata changes, indexation issues, redirects, and technical problems. A full ongoing SEO campaign is a separate service.',
  },
  {
    question: 'Does website maintenance include a redesign?',
    answer: 'No. A redesign changes the website\'s structure, interface, or user experience substantially and is normally treated as a separate project.',
  },
  {
    question: 'Can I cancel my maintenance plan?',
    answer: 'The cancellation terms depend on the maintenance agreement and selected plan. These terms should be clearly stated before the service begins.',
  },
  {
    question: 'Can I request additional work outside my maintenance plan?',
    answer: 'Yes. Larger features, redesigns, major integrations, extensive content work, migrations, or development projects can be scoped and quoted separately.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : fallbackFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
