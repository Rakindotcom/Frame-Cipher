'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'Will a redesign hurt my current Google rankings?',
    answer: 'It can if URLs, content, redirects, indexing, or technical SEO elements are changed without proper planning. We establish an SEO baseline, review valuable pages, plan redirects, preserve important content, and perform pre- and post-launch checks to reduce unnecessary search risk.',
  },
  {
    question: 'Do you only redesign business websites?',
    answer: 'No. We redesign business and corporate websites, ecommerce stores, blogs, publishing platforms, portfolios, membership websites, directories, and other website types. The audit and redesign scope are based on what that specific website needs.',
  },
  {
    question: 'Do I need a full rebuild, or just a visual refresh?',
    answer: 'It depends on the condition of the existing website. If the platform and structure are sound but the design is outdated, a visual refresh may be enough. If the platform, architecture, code, or structure is limiting the website, a deeper redesign or migration may be more appropriate.',
  },
  {
    question: 'What should I keep from my existing website during a redesign?',
    answer: 'We review existing URLs, ranking pages, organic traffic, backlinks, valuable content, conversion data, analytics, integrations, and other important assets before deciding what should be preserved or changed.',
  },
  {
    question: 'Can you redesign my website without changing the domain?',
    answer: 'Yes. A redesign can usually be completed without changing the domain when the existing domain is appropriate for the business.',
  },
  {
    question: 'Will you preserve my existing URLs?',
    answer: 'Where practical, we preserve existing URLs. When URLs need to change, we create a redirect strategy that maps old URLs to relevant new destinations.',
  },
  {
    question: 'Can you redesign only part of my website?',
    answer: 'Yes. If the audit shows that only specific pages or sections need improvement, we can scope the project around those areas instead of rebuilding the entire website.',
  },
  {
    question: 'Can you redesign my website without changing the CMS?',
    answer: 'Yes, when the existing platform can support the required improvements. We recommend migration when the current platform is genuinely limiting performance, functionality, management, or scalability.',
  },
  {
    question: 'How long does a website redesign take?',
    answer: 'Most projects take around 2 to 14+ weeks. The actual timeline depends on the redesign scope, number of pages, platform, migration requirements, integrations, content volume, and project complexity.',
  },
  {
    question: 'Do you work with businesses outside Bangladesh?',
    answer: 'Yes. Framecipher provides website redesign services for businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
