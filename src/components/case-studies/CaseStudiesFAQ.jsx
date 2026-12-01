'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    question: 'How do you measure and verify the growth metrics in these case studies?',
    answer:
      'All metrics are pulled directly from verified platform analytics — Google Analytics 4, Meta Ads Manager, Google Search Console, Shopify Analytics, and YouTube Studio. For confidentiality, certain client sales volumes are expressed in percentage growth and ROAS multiples while keeping performance verified.',
  },
  {
    question: 'How quickly can our brand expect to see measurable results?',
    answer:
      'For Paid Ads (Meta, Google, TikTok), campaigns typically exit the algorithmic learning phase within 10–14 days, after which scaling and ROAS compounding begin. For Organic Search & SEO systems, topical authority and ranking gains typically compound across months 2 through 6.',
  },
  {
    question: 'Are all case studies based on full-system or individual engagements?',
    answer:
      'Our case studies span both. Some clients started with a single focused problem (e.g. Meta Ads ROAS turnaround or an e-commerce website overhaul) and later expanded into our full 360 Growth Ecosystem, while others engaged our full team from day one.',
  },
  {
    question: 'Can we speak with past clients or review unredacted reports?',
    answer:
      'Yes. During our initial strategic consultation and under standard mutual non-disclosure, we can share deeper campaign walk-throughs, historical ROAS dashboards, and client references relevant to your vertical.',
  },
  {
    question: 'How do we get a diagnostic growth review for our own business?',
    answer:
      'You can schedule a consultation with our leadership team. We analyze your current ad spend, website conversion architecture, or SEO positioning, and deliver an actionable growth roadmap before any contractual commitment.',
  },
]

export default function CaseStudiesFAQ() {
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      subtitle="How we verify performance data, structure engagements, and share growth diagnostics."
      faqs={faqs}
    />
  )
}
