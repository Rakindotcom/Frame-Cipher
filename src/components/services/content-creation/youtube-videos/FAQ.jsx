'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is YouTube Video Production?',
    answer:
      'YouTube Video Production is the process of planning, filming, editing, and delivering videos specifically created for YouTube. It can include scripting, direction, lighting, audio, B-roll, graphics, thumbnails, and final exports.',
  },
  {
    question: 'Do you provide scripting?',
    answer:
      'Yes. We can develop scripts, outlines, talking points, interview questions, or voiceover structures depending on the project.',
  },
  {
    question: 'Can you film on location?',
    answer:
      'Yes. We can produce videos at business locations, approved external locations, or suitable studio setups.',
  },
  {
    question: 'Can you produce talking-head and interview videos?',
    answer:
      'Yes. We produce presenter-led, founder, expert, interview, and podcast-style YouTube content.',
  },
  {
    question: 'Can you edit footage we already recorded?',
    answer:
      'Yes. If you already have suitable footage, we can scope the project as YouTube video editing and post-production.',
  },
  {
    question: 'Do you create YouTube thumbnails?',
    answer:
      'Yes. Thumbnail production can be included in the agreed production scope.',
  },
  {
    question: 'Can one shoot produce multiple videos?',
    answer:
      'Yes. Batch production can create multiple long-form videos and supporting short-form assets when the format and production schedule allow it.',
  },
  {
    question: 'Do you provide YouTube SEO?',
    answer:
      'Standalone production focuses on creating the video. YouTube SEO, channel strategy, publishing, optimization, and ongoing performance management are covered separately through YouTube Management.',
  },
  {
    question: 'How much does YouTube Video Production cost in Bangladesh?',
    answer:
      'Pricing depends on the format, filming requirements, runtime, locations, crew, equipment, scripting, editing, and deliverables. Indicative packages currently start from ৳15,000 for simpler presenter-style production.',
  },
  {
    question: 'How long does production take?',
    answer:
      'Standard projects can take several business days to a few weeks from planning through final delivery. More complex productions require additional time.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including the USA, UK, Australia, Canada, and UAE.',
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
