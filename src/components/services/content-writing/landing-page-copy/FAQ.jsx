'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const landingPageFaqs = [
  {
    question: 'What is landing page copywriting?',
    answer:
      'Landing page copywriting is the process of writing the messaging and content for a focused page built around a specific conversion goal.\n\nThat goal may be a purchase, lead, booking, registration, demo request, free trial, or another defined action.',
  },
  {
    question: 'What is the difference between landing page copy and website content?',
    answer:
      'Website content usually supports the broader website and can serve several purposes.\n\nLanding page copy is built around a specific campaign, audience, offer, traffic source, and primary conversion action.',
  },
  {
    question: 'Can you write landing page copy for Google Ads?',
    answer:
      'Yes.\n\nWe can review the Google Ads campaign and align the landing page with the relevant search intent, ad messaging, offer, and conversion goal.',
  },
  {
    question: 'Can you write landing page copy for Meta Ads?',
    answer:
      "Yes.\n\nWe can align the landing page with the campaign's audience, creative angle, offer, and CTA.",
  },
  {
    question: 'Can you write landing page copy for other paid advertising platforms?',
    answer:
      'Yes.\n\nDepending on the campaign, we can work with traffic from platforms such as LinkedIn Ads, TikTok Ads, and other campaign sources.',
  },
  {
    question: 'Do you write the landing page design too?',
    answer:
      "This service focuses on copywriting and content structure.\n\nIf you need design and development, those services can be scoped separately through Framecipher's landing page development team.",
  },
  {
    question: 'Can you work with our existing landing page?',
    answer:
      'Yes.\n\nWe can review an existing page and recommend a rewrite, restructure, or targeted copy improvements based on the project scope.',
  },
  {
    question: 'Can you rewrite only the headline and CTA?',
    answer:
      'Yes.\n\nSmaller copy projects can be scoped separately when you only need specific sections reviewed or rewritten.',
  },
  {
    question: 'Do you provide A/B test copy?',
    answer:
      'Yes.\n\nWe can write alternative headlines, CTAs, sections, or other copy variations when structured testing is appropriate.\n\nThe testing platform setup and statistical analysis can be handled separately depending on the project.',
  },
  {
    question: 'Do you guarantee higher conversions?',
    answer:
      'No.\n\nCopy can influence the conversion path, but performance also depends on the offer, traffic, targeting, pricing, trust, design, technical experience, and other factors.',
  },
  {
    question: 'Can you write landing pages for ecommerce products?',
    answer:
      'Yes.\n\nWe can write campaign-focused landing pages for individual products, promotions, launches, seasonal campaigns, and other ecommerce offers.',
  },
  {
    question: 'Can you write landing pages for SaaS businesses?',
    answer:
      'Yes.\n\nWe can develop copy for SaaS demos, free trials, product launches, feature campaigns, lead generation, and other conversion goals.',
  },
  {
    question: 'Can you write landing page copy in Bangla?',
    answer:
      'Yes.\n\nBangla or Bangla-English landing page copy can be developed when the target audience and campaign require it.',
  },
  {
    question: 'Can you write landing page copy for international markets?',
    answer:
      'Yes.\n\nWe work with businesses targeting Bangladesh and international markets including the US, UK, Australia, Canada, and UAE.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'The standard package includes one agreed revision round.\n\nAdditional revisions or major changes to the approved strategy can be scoped separately.',
  },
  {
    question: 'What do you need before starting?',
    answer:
      'Useful materials include your offer details, target audience, traffic source, existing campaign copy, brand guidelines, pricing, customer objections, testimonials, and other relevant business information.\n\nIf some materials are unavailable, we can identify the gaps during the discovery stage.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      faqs={landingPageFaqs}
    />
  )
}
