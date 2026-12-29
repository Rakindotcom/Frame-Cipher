'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const contentWritingFaqs = [
  {
    question: 'What are content writing services?',
    answer:
      'Content writing services involve researching, planning, writing, editing, and delivering written content for business and marketing purposes.\n\nDepending on the project, this can include SEO blogs, website pages, landing pages, product descriptions, sales copy, emails, case studies, and content strategy.',
  },
  {
    question: 'What types of content does Framecipher write?',
    answer:
      'We provide SEO and blog writing, website content writing, landing page copywriting, product description writing, sales copywriting, email copywriting, case study writing, content rewriting, and content strategy support.',
  },
  {
    question: 'What is SEO content writing?',
    answer:
      'SEO content writing is content created around relevant search intent and topics, with appropriate structure, useful information, natural keyword usage, internal linking opportunities, and other on-page considerations where included in the scope.\n\nThe goal is to make the content useful for readers while supporting relevant search visibility.',
  },
  {
    question: 'Is content writing the same as copywriting?',
    answer:
      'No.\n\nContent writing is often focused on informing, educating, and building useful information. Copywriting is generally more focused on persuasion and action.\n\nMany businesses need both.',
  },
  {
    question: 'Can you match our existing brand voice?',
    answer:
      'Yes.\n\nWe can review your existing website, content examples, brand guidelines, terminology, and feedback to develop content that fits your established voice.',
  },
  {
    question: 'Can you rewrite our existing website content?',
    answer:
      'Yes.\n\nWe can review and rewrite outdated, unclear, thin, repetitive, or poorly structured content based on the agreed project scope.',
  },
  {
    question: 'Can you write product descriptions for a large ecommerce catalog?',
    answer:
      'Yes.\n\nFor larger catalogs, we can establish a consistent structure and writing direction before producing descriptions at scale.\n\nThe final scope depends on product volume, available product information, research requirements, and catalog complexity.',
  },
  {
    question: 'Do you provide Bangla content?',
    answer:
      'Yes, where included in the project scope.\n\nWe can support Bangla, English, or bilingual content depending on the intended audience and communication requirements.',
  },
  {
    question: 'How much does content writing cost in Bangladesh?',
    answer:
      'There is no single price for every type of content.\n\nCost depends on content format, length, research depth, subject complexity, SEO requirements, number of pieces, revision scope, and turnaround time.\n\nOur starting packages provide a reference point, while the final quote is based on the actual project.',
  },
  {
    question: 'Can you handle one-time content projects?',
    answer:
      'Yes.\n\nWe work with businesses that need individual pieces as well as businesses that require ongoing monthly content support.',
  },
  {
    question: 'Can you provide ongoing monthly content writing?',
    answer:
      'Yes.\n\nMonthly engagements can cover an agreed mix of blog posts, website content, product content, landing pages, case studies, or other approved formats.',
  },
  {
    question: 'Do you provide content strategy as well?',
    answer:
      'Yes.\n\nContent strategy can be included when the project requires topic prioritization, content planning, content audits, keyword mapping, editorial calendars, or a broader content roadmap.',
  },
  {
    question: 'Do you provide SEO keyword research?',
    answer:
      'Yes, when SEO research is included in the agreed scope.\n\nFor SEO-focused projects, keyword and topic research can inform search intent, content structure, and topic prioritization.',
  },
  {
    question: 'Do you guarantee Google rankings?',
    answer:
      'No.\n\nNo responsible content provider can guarantee a specific Google ranking from writing alone.\n\nWe focus on creating useful, well-structured content aligned with the agreed search and business objectives.',
  },
  {
    question: 'Do you serve businesses outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher supports businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Tell us what type of content you need, your business and audience, the approximate volume, target market, and deadline.\n\nWe can then recommend the appropriate scope and provide a project estimate.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions About Content Writing Services"
      faqs={contentWritingFaqs}
    />
  )
}
