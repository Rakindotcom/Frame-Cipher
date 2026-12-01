'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    q: 'What is landing page copywriting?',
    a: 'Landing page copywriting is the process of writing the messaging and content for a focused page built around a specific conversion goal.\n\nThat goal may be a purchase, lead, booking, registration, demo request, free trial, or another defined action.',
  },
  {
    q: 'What is the difference between landing page copy and website content?',
    a: 'Website content usually supports the broader website and can serve several purposes. Landing page copy is built around a specific campaign, audience, offer, traffic source, and primary conversion action.',
  },
  {
    q: 'Can you write landing page copy for Google Ads?',
    a: 'Yes. We can review the Google Ads campaign and align the landing page with the relevant search intent, ad messaging, offer, and conversion goal.',
  },
  {
    q: 'Can you write landing page copy for Meta Ads?',
    a: 'Yes. We can align the landing page with the campaign\u2019s audience, creative angle, offer, and CTA.',
  },
  {
    q: 'Can you write landing page copy for other paid advertising platforms?',
    a: 'Yes. Depending on the campaign, we can work with traffic from platforms such as LinkedIn Ads, TikTok Ads, and other campaign sources.',
  },
  {
    q: 'Do you write the landing page design too?',
    a: 'This service focuses on copywriting and content structure. If you need design and development, those services can be scoped separately through Framecipher\u2019s landing page development team.',
  },
  {
    q: 'Can you work with our existing landing page?',
    a: 'Yes. We can review an existing page and recommend a rewrite, restructure, or targeted copy improvements based on the project scope.',
  },
  {
    q: 'Can you rewrite only the headline and CTA?',
    a: 'Yes. Smaller copy projects can be scoped separately when you only need specific sections reviewed or rewritten.',
  },
  {
    q: 'Do you provide A/B test copy?',
    a: 'Yes. We can write alternative headlines, CTAs, sections, or other copy variations when structured testing is appropriate. The testing platform setup and statistical analysis can be handled separately depending on the project.',
  },
  {
    q: 'Do you guarantee higher conversions?',
    a: 'No. Copy can influence the conversion path, but performance also depends on the offer, traffic, targeting, pricing, trust, design, technical experience, and other factors.',
  },
  {
    q: 'Can you write landing pages for ecommerce products?',
    a: 'Yes. We can write campaign-focused landing pages for individual products, promotions, launches, seasonal campaigns, and other ecommerce offers.',
  },
  {
    q: 'Can you write landing pages for SaaS businesses?',
    a: 'Yes. We can develop copy for SaaS demos, free trials, product launches, feature campaigns, lead generation, and other conversion goals.',
  },
  {
    q: 'Can you write landing page copy in Bangla?',
    a: 'Yes. Bangla or Bangla-English landing page copy can be developed when the target audience and campaign require it.',
  },
  {
    q: 'Can you write landing page copy for international markets?',
    a: 'Yes. We work with businesses targeting Bangladesh and international markets including the US, UK, Australia, Canada, and UAE.',
  },
  {
    q: 'How many revisions are included?',
    a: 'The standard package includes one agreed revision round. Additional revisions or major changes to the approved strategy can be scoped separately.',
  },
  {
    q: 'What do you need before starting?',
    a: 'Useful materials include your offer details, target audience, traffic source, existing campaign copy, brand guidelines, pricing, customer objections, testimonials, and other relevant business information. If some materials are unavailable, we can identify the gaps during the discovery stage.',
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
