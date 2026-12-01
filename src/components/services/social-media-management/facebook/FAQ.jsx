'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const facebookFaqs = [
  {
    question: 'What Does a Facebook Management Service Include?',
    answer:
      'A Facebook management service can include Page optimization, content strategy, content creation, publishing, Reels and Stories, community management, Messenger handling, review monitoring, moderation, reporting, and ongoing optimization. The exact scope depends on the management plan.',
  },
  {
    question: 'How Much Does Facebook Management Cost in Bangladesh?',
    answer:
      'Our Facebook management plans currently start at ৳10,000 per month. Growth and broader management plans increase based on content volume, creative requirements, community coverage, response expectations, and additional Page or location requirements. Enterprise requirements are quoted separately.',
  },
  {
    question: 'Do I Need to Provide Content for Facebook Management?',
    answer:
      'Not necessarily. We can handle content planning, copywriting, and agreed creative production as part of your management plan. You can also provide your own product images, videos, brand assets, offers, announcements, or other materials when you want them included.',
  },
  {
    question: 'Why Is My Facebook Page Getting Low Organic Reach?',
    answer:
      'Organic reach varies based on many factors, including content performance, audience behavior, competition, content format, and Facebook\'s distribution systems. A lower-reach Page should not automatically respond by posting more often. We review the Page, content, audience response, and performance data before recommending changes.',
  },
  {
    question: 'How Often Should a Facebook Page Post?',
    answer:
      'There is no universal posting frequency that works for every business. Your ideal cadence depends on your audience, content resources, business model, content quality, and goals. Our plans range from several posts per week to daily publishing.',
  },
  {
    question: 'Do You Create Facebook Content?',
    answer:
      'Yes. Depending on your plan, we can create captions, branded graphics, carousels, Reels, short-form videos, Stories, promotional content, educational posts, and other agreed content formats.',
  },
  {
    question: 'Do You Manage Facebook Comments and Messages?',
    answer:
      'Yes. Community management can include comment monitoring, replies, Messenger monitoring, customer questions, basic information, and lead or issue escalation. Response expectations depend on your selected plan and agreed scope.',
  },
  {
    question: 'Do You Manage Facebook Reviews?',
    answer:
      'Yes. Where included in your plan, we monitor reviews and help manage appropriate responses to positive, negative, and customer-service-related feedback. Serious complaints or matters requiring internal authority are escalated to your team.',
  },
  {
    question: 'Do You Manage Facebook Groups?',
    answer:
      'Yes, when Group management is included in the agreed scope. We first assess whether a Group makes strategic sense for your business before adding one to the workflow.',
  },
  {
    question: 'Do You Manage Facebook Ads?',
    answer:
      'Facebook Ads Management is separate from our organic Facebook management service. This keeps organic content, community management, and paid advertising strategically distinct. If you need paid campaigns, we can manage them through our separate paid advertising service.',
  },
  {
    question: 'Can You Help With a Restricted Facebook Page?',
    answer:
      'We can review visible Page health, access, content, and restriction-related issues and help identify appropriate next steps. We do not guarantee that Meta will remove a restriction, restore content, approve an appeal, or reinstate a Page.',
  },
  {
    question: 'Do You Use Meta Business Suite?',
    answer:
      'We can use Meta\'s business tools where appropriate for publishing, Page management, access coordination, messaging workflows, and performance management. Access should be structured around appropriate business permissions rather than sharing personal passwords.',
  },
  {
    question: 'Do You Manage Facebook Pages Outside Bangladesh?',
    answer:
      'Yes. We support Facebook management for businesses targeting markets including the US, UK, Australia, Canada, and UAE. We adapt communication, content, and workflow to the intended market.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : facebookFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions About Facebook Management"
      subtitle="Straight answers about scope, pricing, content, and what a Page management engagement can realistically deliver."
      faqs={resolvedFaqs}
    />
  )
}
