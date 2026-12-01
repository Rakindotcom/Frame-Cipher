'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    question: 'What is LinkedIn Ads management?',
    answer:
      'LinkedIn Ads management is the process of planning, launching, measuring, testing, and optimizing LinkedIn advertising campaigns around defined B2B marketing and sales objectives. It can include ICP research, professional audience targeting, Sponsored Content, Lead Gen Forms, Sponsored Messaging, account-based marketing, retargeting, conversion tracking, CRM measurement, and reporting.',
  },
  {
    question: 'Why should a B2B company use LinkedIn Ads?',
    answer:
      'LinkedIn can be useful when your target audience can be clearly defined by professional characteristics such as company, industry, job function, seniority, or other professional attributes. Whether it makes commercial sense depends on your deal value, audience availability, sales cycle, offer, and ability to convert qualified prospects.',
  },
  {
    question: 'Are LinkedIn Ads suitable for small B2B businesses?',
    answer:
      'They can be, but audience size and deal economics matter. We evaluate your ICP, customer value, sales cycle, target-market size, and realistic advertising budget before recommending LinkedIn as an acquisition channel.',
  },
  {
    question: 'What is the difference between LinkedIn Lead Gen Forms and website lead forms?',
    answer:
      'LinkedIn Lead Gen Forms collect information directly within LinkedIn and can use pre-filled member profile information. Website forms send the prospect to your own website before completing the conversion. The appropriate option depends on the offer, qualification requirements, landing page, sales process, and measurement setup.',
  },
  {
    question: 'What is account-based marketing on LinkedIn?',
    answer:
      'Account-based marketing focuses advertising around a defined list of target companies and the professional roles involved in buying from them. It is particularly relevant for businesses selling high-value products or services to a smaller number of strategic accounts.',
  },
  {
    question: 'What are Buyer Groups on LinkedIn?',
    answer:
      'Buyer Groups are an AI-powered LinkedIn audience option designed to help advertisers reach decision-makers and key stakeholders involved in purchasing decisions within companies. They can be considered as part of a broader audience strategy alongside company, role, geographic, first-party, and other relevant signals.',
  },
  {
    question: 'Do you integrate LinkedIn Ads with CRM systems?',
    answer:
      'Where the technical setup supports it, yes. We can connect available CRM or conversion data to help measure qualified leads and downstream sales outcomes. LinkedIn currently supports CRM-connected conversion data and qualified-lead optimization through supported CRM and Conversions API setups.',
  },
  {
    question: 'Do you use LinkedIn Conversions API?',
    answer:
      'Yes, where appropriate. Conversions API can help connect business conversion data with LinkedIn measurement and optimization. We assess the available technical setup before determining the appropriate implementation.',
  },
  {
    question: 'Do you manage LinkedIn Ads outside Bangladesh?',
    answer:
      'Yes. Framecipher manages LinkedIn Ads for businesses targeting Bangladesh as well as international B2B markets such as the US, UK, Australia, Canada, UAE, and other regions.',
  },
  {
    question: 'How much should I budget for LinkedIn Ads?',
    answer:
      'There is no universal budget that works for every B2B campaign. A practical starting budget depends on audience size, market competition, deal value, expected conversion rate, sales cycle, target-account scope, and the amount of data needed to evaluate performance. We recommend planning the media budget around your sales economics rather than choosing an arbitrary monthly figure.',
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
