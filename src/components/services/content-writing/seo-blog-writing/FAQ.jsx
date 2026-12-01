'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    q: 'What is an SEO & blog writing service?',
    a: 'An SEO and blog writing service combines topic research, search-intent analysis, content planning, writing, editing, and relevant on-page SEO considerations to create useful articles for a business website.',
  },
  {
    q: 'What is included in your SEO blog writing service?',
    a: 'Depending on the selected scope, it can include keyword and topic research, search-intent analysis, SERP research, competitor content analysis, content briefs, SEO blog writing, editing, internal-link recommendations, metadata recommendations, content refreshes, and performance support.',
  },
  {
    q: 'How do you choose keywords for blog content?',
    a: 'We consider the business, audience, market, search intent, existing website content, competition, topic relevance, and potential business value. We do not select topics based only on search volume.',
  },
  {
    q: 'How long should an SEO blog post be?',
    a: 'There is no universal word count that guarantees better rankings. The appropriate length depends on the topic, search intent, audience, competition, and the amount of information needed to satisfy the searcher. Google explicitly says it does not have a preferred word count.',
  },
  {
    q: 'Do you guarantee Google rankings?',
    a: 'No. We do not guarantee first-page rankings or specific ranking positions. Search performance depends on many factors beyond the writing itself.',
  },
  {
    q: 'Do you update old blog posts?',
    a: 'Yes. We can review and refresh existing content when it has become outdated, incomplete, poorly structured, or less competitive.',
  },
  {
    q: 'Do you create topic clusters?',
    a: 'Yes, where a topic-cluster approach is appropriate. We can help identify supporting topics and connect relevant articles to broader pillar, service, product, or category pages through internal linking.',
  },
  {
    q: 'Can you write about technical or specialized subjects?',
    a: 'Yes, depending on the subject and available expertise. For specialist topics, we may require client-provided documentation, subject-matter expert input, interviews, references, or additional research to ensure the content is accurate and useful.',
  },
  {
    q: 'Can you use information from our internal team?',
    a: 'Yes. Client interviews, internal documentation, product information, customer questions, expert input, and proprietary information can help make content more specific and useful.',
  },
  {
    q: 'Do you publish the articles?',
    a: 'Publish-ready formatting is included within the standard scope. CMS publishing can be added where agreed.',
  },
  {
    q: 'How many blog posts should a business publish each month?',
    a: 'There is no universal number. The right publishing cadence depends on your available topics, search opportunities, content quality, resources, competition, approval workflow, and business goals. A smaller number of genuinely useful articles can be more appropriate than publishing large volumes of repetitive content.',
  },
  {
    q: 'Do you write SEO blog content in Bangla?',
    a: 'Yes, where included in the project scope. We can support English, Bangla, or bilingual content depending on the target audience and market.',
  },
  {
    q: 'Do you provide SEO blog writing outside Bangladesh?',
    a: 'Yes. Framecipher supports businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
