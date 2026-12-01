'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    q: 'What is an Email Copywriting Service?',
    a: 'An Email Copywriting Service creates the written messaging used in email campaigns and sequences. Depending on the project, this can include subject lines, preview text, email body copy, CTAs, welcome sequences, nurture campaigns, promotional emails, newsletters, lifecycle emails, and re-engagement campaigns.',
  },
  {
    q: 'How is email copywriting different from email marketing?',
    a: 'Email copywriting focuses on the communication itself. Email marketing can include broader activities such as platform management, automation, segmentation, scheduling, campaign deployment, reporting, and deliverability management. We primarily provide the strategy and copy unless additional services are specifically included in the project scope.',
  },
  {
    q: 'Can you write a complete email sequence?',
    a: 'Yes. We can plan and write complete welcome, onboarding, nurture, launch, sales, ecommerce lifecycle, and win-back sequences.',
  },
  {
    q: 'Do you write newsletters?',
    a: 'Yes. We can write recurring newsletters, educational emails, company updates, content promotion emails, curated newsletters, and product or service updates.',
  },
  {
    q: 'Can you write ecommerce email campaigns?',
    a: 'Yes. We can write abandoned-cart, post-purchase, product education, cross-sell, upsell, promotional, and win-back email copy.',
  },
  {
    q: 'Can you write emails for SaaS businesses?',
    a: 'Yes. We can support SaaS onboarding, activation, trial nurture, product education, upgrade, launch, and re-engagement communication.',
  },
  {
    q: 'Can you write B2B nurture emails?',
    a: 'Yes. B2B email sequences can support lead nurturing, post-demo follow-up, post-call communication, educational campaigns, proposal follow-up, and longer buying journeys.',
  },
  {
    q: 'How do you approach subject lines?',
    a: 'We develop subject lines around genuine relevance, curiosity, clarity, benefits, or the specific context of the email. We do not rely on misleading clickbait. Where appropriate, we can provide multiple subject-line variants for testing through your email platform.',
  },
  {
    q: 'Do you guarantee higher open rates?',
    a: 'No. Open rates depend on more than copy and can also be affected by sender reputation, list quality, delivery, audience behavior, and measurement limitations. We focus on writing relevant, clear email communication and using available performance data to improve future messaging.',
  },
  {
    q: 'Can you rewrite our existing email campaigns?',
    a: 'Yes. We can review existing emails and rewrite them around clearer messaging, stronger structure, better audience relevance, and a more specific CTA.',
  },
  {
    q: 'Can you match our existing brand voice?',
    a: 'Yes. Existing emails, website copy, brand guidelines, and other approved materials can help us understand and maintain your established voice.',
  },
  {
    q: 'Do you work with our existing email platform?',
    a: 'Yes. We can deliver copy in an implementation-friendly format for your existing email platform. Platform setup, automation, scheduling, and campaign management are separate unless included in the agreed scope.',
  },
  {
    q: 'Can you write emails for businesses outside Bangladesh?',
    a: 'Yes. Framecipher works with businesses in Bangladesh and clients targeting the US, UK, Australia, Canada, and UAE.',
  },
  {
    q: 'How much does email copywriting cost?',
    a: 'Our current starting prices are:',
    list: [
      'Single campaign: from ৳6,000',
      'Welcome sequence: from ৳15,000',
      'Nurture sequence: from ৳20,000',
      'Ongoing email support: from ৳25,000/month',
    ],
    tail: 'Final pricing depends on the number of emails, research depth, sequence complexity, and scope.',
  },
  {
    q: 'What do you need before starting?',
    a: 'Usually:',
    list: [
      'Business and offer information',
      'Target audience',
      'Existing email examples',
      'Brand voice',
      'Campaign objective',
      'Product or service details',
      'Pricing or promotional information',
      'Customer research',
      'Previous campaign data, where available',
      'Testimonials or supporting proof',
    ],
    tail: 'We can identify any missing information during the initial project discussion.',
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
