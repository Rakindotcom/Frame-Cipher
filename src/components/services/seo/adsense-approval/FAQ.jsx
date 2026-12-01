'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'Can you guarantee Google AdSense approval?',
    answer: 'No. Google makes the final decision after reviewing the site and application. We prepare your website against relevant requirements and policies, but no third-party provider can guarantee Google’s decision.',
  },
  {
    question: 'How many articles do I need for AdSense approval?',
    answer: 'There is no universal article-count requirement published by Google. Instead, Google focuses on whether your site contains sufficient high-quality content that provides meaningful value to users. We assess the depth, originality, usefulness, and completeness of your existing content rather than selling a fixed number of articles as an approval formula.',
  },
  {
    question: 'Do I need traffic before applying for AdSense?',
    answer: 'Google’s published eligibility guidance does not define a universal minimum traffic threshold for website applications. However, traffic quality matters. Google prohibits artificially generated clicks and impressions, and certain traffic sources can create policy issues. We review obvious traffic-source risks as part of the preparation process.',
  },
  {
    question: 'Does Google require a privacy policy, About page, and Contact page?',
    answer: 'Google’s publisher requirements include specific privacy disclosures relating to advertising cookies and third-party vendors where applicable. About, Contact, Terms, and similar transparency pages are also useful for establishing a clear and trustworthy publishing site, but we do not present them as a universal four-page approval checklist for every website.',
  },
  {
    question: 'Can you fix a Low Value Content rejection?',
    answer: 'We can diagnose the content and site issues associated with a low-value or insufficient-content rejection and implement agreed improvements. That may include strengthening existing pages, improving originality, removing weak content, improving topical coverage, and making the site more useful to visitors.',
  },
  {
    question: 'Can AI-generated content be approved for AdSense?',
    answer: 'Approval should not be based on whether content was created with a particular writing tool. The more important question is whether the published content is original, useful, relevant, and compliant with Google’s applicable policies. We review your actual content quality instead of relying on an “AI content = automatic rejection” assumption.',
  },
  {
    question: 'Can a Bangla website get Google AdSense approval?',
    answer: 'Yes. Bengali is currently listed among the languages supported by Google’s publisher products. The site still needs to meet the relevant eligibility, content, navigation, and policy requirements.',
  },
  {
    question: 'Can affiliate websites use AdSense?',
    answer: 'Affiliate sites can be evaluated for AdSense, but Google warns against affiliate content that provides little or no additional value to users. We review whether your affiliate pages offer genuine original value instead of simply reproducing information available elsewhere.',
  },
  {
    question: 'How long does Google take to review an AdSense application?',
    answer: 'Google says reviews usually take a few days, but some reviews can take 2–4 weeks. Our preparation timeline is separate and depends on how much work your website needs before submission.',
  },
  {
    question: 'Do you support AdSense websites outside Bangladesh?',
    answer: 'Yes. We provide AdSense preparation and rejection-support services for websites serving audiences in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
