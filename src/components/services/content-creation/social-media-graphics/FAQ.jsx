'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    category: "Scope",
    question: "What is included in your Social Media Graphics Service?",
    answer: "Depending on your scope, we can design feed posts, Stories, carousels, product and service graphics, promotional campaigns, Reel covers, video covers, templates, and platform-specific adaptations."
  },
  {
    category: "Scope",
    question: "What is the difference between Social Media Graphics and Graphic Design?",
    answer: "Graphic Design covers a broader range of business and marketing design like presentations, company profiles, brochures, and packaging. Social Media Graphics focuses specifically on content created for social-platform formats, publishing requirements, recurring content, and platform adaptation."
  },
  {
    category: "Platforms",
    question: "Do you design graphics for Instagram and Facebook?",
    answer: "Yes. We create feed posts, Stories, carousels, promotional graphics, campaign visuals, and other social assets tailored to the layout constraints of Facebook and Instagram."
  },
  {
    category: "Platforms",
    question: "Can you design LinkedIn graphics for B2B businesses?",
    answer: "Yes. We design LinkedIn graphics for thought leadership, company updates, research reports, case studies, announcements, and B2B events."
  },
  {
    category: "Templates",
    question: "Can you create reusable social media templates?",
    answer: "Yes. We can create reusable templates in Figma or Canva for recurring content types. Editable delivery is included in our Template System and custom retainer packages."
  },
  {
    category: "Carousels",
    question: "Do you design carousels as one complete sequence?",
    answer: "Yes. We approach carousel projects as connected visual sequences, including the opening hook, sequential progression, slide consistency, and closing CTA where required."
  },
  {
    category: "Adaptation",
    question: "Can you adapt one design for multiple platforms?",
    answer: "Yes. We can create platform-specific versions and recompose the layout when different aspect ratios (e.g. 1:1 feed to 9:16 Story) require more than simple resizing."
  },
  {
    category: "Video Stills",
    question: "Do you design Reel covers and video thumbnails?",
    answer: "Yes. Reel covers, short-form video covers, YouTube thumbnails, and related static video graphics can be included within your project scope."
  },
  {
    category: "Copywriting",
    question: "Do you provide captions with the graphics?",
    answer: "Social graphic design and copywriting are separate services. You can provide the final artwork copy, or we can coordinate copywriting support through our Content Writing service if your project requires it."
  },
  {
    category: "Retainers",
    question: "Can you handle monthly social media graphics?",
    answer: "Yes. Monthly graphics retainers are available for businesses that need consistent social creative production throughout the month with dedicated turnaround queues."
  },
  {
    category: "Logistics",
    question: "Do you work with businesses outside Bangladesh?",
    answer: "Yes. Framecipher works with businesses in Bangladesh and international markets through remote briefing, online review, approval, and digital delivery."
  }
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
