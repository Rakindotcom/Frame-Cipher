'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'What are Remarketing Services?',
    a: 'Remarketing Services help businesses re-engage people who previously interacted with their website, products, content, ads, or brand. Framecipher manages audience segmentation, tracking, campaign setup, dynamic remarketing, suppression, creative testing, optimization, and reporting across relevant advertising platforms.',
  },
  {
    q: 'What is the difference between remarketing and retargeting?',
    a: 'The terms are often used interchangeably in paid advertising. Retargeting usually refers to advertising to people based on previous interactions such as website visits, product views, or engagement. Remarketing is often used more broadly for re-engaging previous visitors, leads, or known customer audiences. Framecipher uses Remarketing Services as the overarching service term while applying the exact audience strategy that fits each channel.',
  },
  {
    q: 'Does remarketing still work with privacy and tracking changes?',
    a: 'Yes, but audience availability and measurement depend on platform rules, consent, browser and app behavior, traffic volume, and the quality of the tracking setup. We build resilient remarketing systems utilizing first-party data, consent-aware tracking, server-side Conversion APIs (CAPI), and platform-supported audience methods where appropriate.',
  },
  {
    q: 'How much website traffic do we need for remarketing?',
    a: 'There is no universal minimum. The practical requirement depends on traffic volume, buying cycle, audience recency window, platform, and campaign objective. Very low-traffic websites may need longer audience windows or a narrower single-platform strategy before scaling.',
  },
  {
    q: 'How long should someone stay in a remarketing audience?',
    a: 'There is no universal timeframe. A short buying cycle may need a 7-day to 14-day audience window, while high-consideration products or B2B services may require 30 to 90-day windows. We calibrate audience duration based on actual customer buying behavior rather than applying one default timeframe.',
  },
  {
    q: 'Do you manage ecommerce remarketing?',
    a: 'Yes. We manage product-view, cart abandonment, checkout abandonment, past purchaser, dynamic catalog, cross-sell, upsell, and replenishment audiences across Google, Meta, TikTok, and Pinterest where relevant platform features are available.',
  },
  {
    q: 'Do you manage lead-generation remarketing?',
    a: 'Yes. We build remarketing campaigns around service-page visits, pricing-page views, form abandonment, content engagement, previous leads, and consultation page interactions, deploying tailored proof and objection-handling messaging.',
  },
  {
    q: 'Do you manage remarketing across multiple platforms?',
    a: 'Yes. We coordinate remarketing across Google (Display & YouTube), Meta (Facebook & Instagram), Pinterest, TikTok, LinkedIn, Amazon, and other relevant platforms where the required audience and campaign capabilities are available.',
  },
  {
    q: 'Do you provide dynamic product remarketing?',
    a: 'Yes. For eligible ecommerce setups, we connect product catalogs and feeds with dynamic remarketing campaigns that display the exact or complementary products a user previously viewed or added to cart.',
  },
  {
    q: 'Can you use CRM data for remarketing?',
    a: 'Yes, where the advertising platform supports customer-list audiences and the data has been collected lawfully with proper consent. We structure customer, lead, qualified-lead, and past-customer audiences for targeted inclusion or suppression.',
  },
  {
    q: 'Do you manage frequency caps?',
    a: 'Where a platform and campaign type support manual frequency caps, we configure and monitor them. Where direct frequency controls are unavailable, exposure is managed through audience windows, exclusions, campaign structure, creative rotation, budget, and sequencing to prevent ad fatigue.',
  },
  {
    q: 'Can remarketing work with low website traffic?',
    a: 'It can, but limited traffic usually means smaller audiences and slower audience accumulation. We assess traffic volume before recommending a cross-platform remarketing program, ensuring media spend is allocated where it yields measurable impact.',
  },
  {
    q: 'Can remarketing improve ROAS?',
    a: 'It can contribute to improved efficiency when the audience, offer, creative, tracking, and conversion journey are well aligned. However, we do not treat ROAS improvement as guaranteed, and we distinguish attributed conversions from broader incremental business impact where data allows.',
  },
  {
    q: 'Do you provide this service outside Bangladesh?',
    a: 'Yes. Framecipher manages remarketing campaigns for businesses in Bangladesh and international markets including the US, UK, Australia, Canada, UAE, and other eligible markets.',
  },
  {
    q: 'Do you guarantee remarketing results?',
    a: 'No. We do not guarantee a specific ROAS, CPA, conversion rate, or recovered revenue. Remarketing performance depends on audience volume, traffic quality, offer strength, product demand, and conversion rates outside any agency control. We commit to proper tracking, structured audiences, exposure management, ongoing optimization, and transparent reporting.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : faqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
