'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    question: 'Are all client deliverables created 100% in-house?',
    answer:
      'Yes. Every web application, commercial video, performance ad creative, SEO architecture, and brand system shown in our work archive is produced directly by our full-time engineering and production team in Dhaka. We never outsource core client deliverables.',
  },
  {
    question: 'How do you structure project timelines and deliverables?',
    answer:
      'Timelines vary by scope: sprint deliverables (such as commercial video packages or paid ad creative batches) typically run 2–3 weeks, while comprehensive web applications and full-funnel marketing systems run 4–8 weeks with weekly live milestone reviews and staging access.',
  },
  {
    question: 'Can we hire Frame Cipher for a single service or project type?',
    answer:
      'Absolutely. While many clients leverage our full 360 ecosystem (Brand + Content + Tech + Growth), every project line is modular. You can engage us specifically for website engineering, commercial video shoots, or dedicated performance marketing.',
  },
  {
    question: 'Do you work with international clients across different time zones?',
    answer:
      'Yes. Over 60% of our portfolio represents clients in the United States, United Kingdom, United Arab Emirates, and Europe. We operate with asynchronous reporting, structured Slack/WhatsApp channels, and flexible overlap hours for live strategic reviews.',
  },
  {
    question: 'How can we inspect live demos or detailed case breakdowns of your work?',
    answer:
      'You can filter by project category directly in our portfolio above to inspect live websites, watch high-definition video productions, and review verified ROAS metrics. For confidential enterprise software or deeper briefs, schedule a consultation with our team.',
  },
]

export default function ProjectsFAQ() {
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      subtitle="Answers on in-house production, project timelines, modular engagements, and international collaboration."
      faqs={faqs}
    />
  )
}
