'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'What is a Content Calendar & Strategy Service?',
    answer:
      'A Content Calendar & Strategy Service combines strategic content planning with an organized publishing calendar.\n\nIt helps determine what your business should communicate, which platforms should carry the content, how content should be adapted, when it should be published, and how different content pieces should support broader business goals.',
  },
  {
    question: 'What is the difference between a content calendar and content strategy?',
    answer:
      'Content strategy defines the direction behind your content, including your audience, goals, messaging, content pillars, and platform roles.\n\nA content calendar organizes that strategy into specific topics, formats, platforms, dates, campaigns, CTAs, and production requirements.',
  },
  {
    question: 'What does a social media content calendar include?',
    answer:
      'Depending on the scope, a social media content calendar can include content topics, content pillars, publishing dates, platforms, formats, campaigns, CTAs, asset requirements, production deadlines, approval stages, and publishing status.',
  },
  {
    question: 'How far ahead do you plan content?',
    answer:
      'The planning period depends on the engagement and business requirements.\n\nMany ongoing social media programs use monthly planning cycles, while larger campaigns, launches, or international projects may require a longer planning horizon.',
  },
  {
    question: 'Do you create the content or only build the calendar?',
    answer:
      'The service can be provided as a strategy and planning engagement for your internal team, or it can be coordinated with Framecipher’s platform-specific social media management and content production services when included in the agreed scope.',
  },
  {
    question: 'Can you build a calendar for our in-house marketing team?',
    answer:
      'Yes.\n\nOur Setup Only option is designed for businesses that want a professional content framework and master calendar that their internal team can execute and maintain.',
  },
  {
    question: 'Can you coordinate Facebook, Instagram, LinkedIn, TikTok, and YouTube?',
    answer:
      'Yes.\n\nThe planning system can coordinate multiple platforms while keeping the content adapted to each platform’s audience, format, communication style, and role within the wider strategy.',
  },
  {
    question: 'Can you adapt one campaign for different platforms?',
    answer:
      'Yes.\n\nWe begin with the campaign’s core message and then plan platform-specific content formats, angles, publishing sequences, and CTAs.',
  },
  {
    question: 'How is this different from using a social media scheduling tool?',
    answer:
      'A scheduling tool primarily helps organize or publish content at selected times.\n\nContent Calendar & Strategy goes further by determining what should be communicated, why it matters, where it should appear, how the idea should be adapted, how campaigns should be coordinated, and how future planning can respond to performance.',
  },
  {
    question: 'Do you publish the content for us?',
    answer:
      'Publishing depends on the selected scope.\n\nThe calendar can be delivered to your internal team for execution, or it can be connected with Framecipher’s platform management services when publishing is included.',
  },
  {
    question: 'Do you need to manage all our social media platforms?',
    answer:
      'No.\n\nWe can build a content planning system around the platforms relevant to your business.\n\nThe service becomes especially useful when multiple platforms need to work together, but the exact scope depends on your goals and content operation.',
  },
  {
    question: 'Do you provide Content Calendar & Strategy Service outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher works with businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
