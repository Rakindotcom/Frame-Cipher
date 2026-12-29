'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const seoBlogFaqs = [
  {
    question: 'What is an SEO & blog writing service?',
    answer:
      'An SEO and blog writing service combines topic research, search-intent analysis, content planning, writing, editing, and relevant on-page SEO considerations to create useful articles for a business website.',
  },
  {
    question: 'What is included in your SEO blog writing service?',
    answer:
      'Depending on the selected scope, it can include keyword and topic research, search-intent analysis, SERP research, competitor content analysis, content briefs, SEO blog writing, editing, internal-link recommendations, metadata recommendations, content refreshes, and performance support.',
  },
  {
    question: 'How do you choose keywords for blog content?',
    answer:
      'We consider the business, audience, market, search intent, existing website content, competition, topic relevance, and potential business value.\n\nWe do not select topics based only on search volume.',
  },
  {
    question: 'How long should an SEO blog post be?',
    answer:
      'There is no universal word count that guarantees better rankings.\n\nThe appropriate length depends on the topic, search intent, audience, competition, and the amount of information needed to satisfy the searcher. Google explicitly says it does not have a preferred word count.',
  },
  {
    question: 'Do you guarantee Google rankings?',
    answer:
      'No.\n\nWe do not guarantee first-page rankings or specific ranking positions. Search performance depends on many factors beyond the writing itself.',
  },
  {
    question: 'Do you update old blog posts?',
    answer:
      'Yes.\n\nWe can review and refresh existing content when it has become outdated, incomplete, poorly structured, or less competitive.',
  },
  {
    question: 'Do you create topic clusters?',
    answer:
      'Yes, where a topic-cluster approach is appropriate.\n\nWe can help identify supporting topics and connect relevant articles to broader pillar, service, product, or category pages through internal linking.',
  },
  {
    question: 'Can you write about technical or specialized subjects?',
    answer:
      'Yes, depending on the subject and available expertise.\n\nFor specialist topics, we may require client-provided documentation, subject-matter expert input, interviews, references, or additional research to ensure the content is accurate and useful.',
  },
  {
    question: 'Can you use information from our internal team?',
    answer:
      'Yes.\n\nClient interviews, internal documentation, product information, customer questions, expert input, and proprietary information can help make content more specific and useful.',
  },
  {
    question: 'Do you publish the articles?',
    answer:
      'Publish-ready formatting is included within the standard scope. CMS publishing can be added where agreed.',
  },
  {
    question: 'How many blog posts should a business publish each month?',
    answer:
      'There is no universal number.\n\nThe right publishing cadence depends on your available topics, search opportunities, content quality, resources, competition, approval workflow, and business goals.\n\nA smaller number of genuinely useful articles can be more appropriate than publishing large volumes of repetitive content.',
  },
  {
    question: 'Do you write SEO blog content in Bangla?',
    answer:
      'Yes, where included in the project scope.\n\nWe can support English, Bangla, or bilingual content depending on the target audience and market.',
  },
  {
    question: 'Do you provide SEO blog writing outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher supports businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions About SEO & Blog Writing"
      faqs={seoBlogFaqs}
    />
  )
}
