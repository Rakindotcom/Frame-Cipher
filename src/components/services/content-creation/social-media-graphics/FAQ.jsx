'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is included in your Social Media Graphics Service?',
    answer:
      'Depending on your scope, we can design feed posts, Stories, carousels, product and service graphics, promotional campaigns, Reel covers, video covers, templates, and platform-specific adaptations.',
  },
  {
    question: 'What is the difference between Social Media Graphics and Graphic Design?',
    answer:
      'Graphic Design covers a broader range of business and marketing design. Social Media Graphics focuses specifically on content created for social-platform formats, publishing requirements, recurring content, and platform adaptation.',
  },
  {
    question: 'Do you design graphics for Instagram and Facebook?',
    answer:
      'Yes. We can create feed posts, Stories, carousels, promotional graphics, campaign visuals, and other social assets for the platforms included in your project.',
  },
  {
    question: 'Can you design LinkedIn graphics for B2B businesses?',
    answer:
      'Yes. We can design LinkedIn graphics for thought leadership, company updates, reports, case studies, announcements, events, and other B2B content.',
  },
  {
    question: 'Can you create reusable social media templates?',
    answer:
      'Yes. We can create reusable templates for recurring content types. Editable delivery depends on the selected package and agreed scope.',
  },
  {
    question: 'Do you design carousels as one complete sequence?',
    answer:
      'Yes. We approach carousel projects as connected sequences, including the opening hook, visual progression, slide consistency, and closing CTA where required.',
  },
  {
    question: 'Can you adapt one design for multiple platforms?',
    answer:
      'Yes. We can create platform-specific versions and recompose the design when different aspect ratios require more than simple resizing.',
  },
  {
    question: 'Do you design Reel covers and video thumbnails?',
    answer:
      'Yes. Reel covers, short-form video covers, YouTube thumbnails, and related static video graphics can be included within the project scope.',
  },
  {
    question: 'Do you provide captions with the graphics?',
    answer:
      'Social graphic design and copywriting are separate services. You can provide the final artwork copy, or we can discuss copywriting support if your project requires it.',
  },
  {
    question: 'Can you handle monthly social media graphics?',
    answer:
      'Yes. Monthly graphics retainers are available for businesses that need consistent social creative production throughout the month.',
  },
  {
    question: 'Do you work with businesses outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets through remote briefing, review, approval, and digital delivery.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : defaultFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
