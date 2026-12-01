'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: "What's the difference between a content calendar and a content strategy?",
    answer:
      'A calendar is a production schedule, what gets published and when. A strategy is the reasoning behind what belongs on that calendar in the first place, tied to actual business goals rather than just filling dates.',
  },
  {
    question: 'Do you write the content too, or just build the strategy?',
    answer:
      'Both are available, some businesses want the strategic plan to execute with their own team, others want us to handle both the strategy and the actual writing that follows from it.',
  },
  {
    question: 'How often should a content strategy actually be revisited?',
    answer:
      'Quarterly is a reasonable standard rhythm for most businesses, frequent enough to stay current as results and market conditions shift, without constantly rebuilding the plan from scratch.',
  },
  {
    question: "Can you build a strategy around content we've already published?",
    answer:
      "Yes, the audit stage specifically reviews existing content, and the strategy is built to make sense of and build on what's already there, not ignore it and start from zero.",
  },
  {
    question: 'Do you build content strategy for businesses outside Bangladesh?',
    answer:
      'Yes, alongside Bangladeshi businesses, we build content strategy for clients in the US, UK, Australia, Canada, and UAE.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : fallbackFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      subtitle="Common questions about our delivery process, technical standards, and engagement models."
      faqs={resolvedFaqs}
    />
  )
}
