'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: "What is YouTube Video Production?",
    answer: "YouTube Video Production is the end-to-end process of planning, filming, editing, and delivering videos specifically engineered for the YouTube platform. It includes concept development, scripting, on-set direction, cinema lighting, clean audio recording, dynamic B-roll capture, retention-focused editing, motion graphics, custom high-CTR thumbnails, and final platform-ready exports."
  },
  {
    question: "Do you provide scripting?",
    answer: "Yes. Depending on the format and presenter, we develop complete scripts, structured outlines, punchy talking points, interview questionnaires, or voiceover copy. We can also review and polish scripts you already wrote to optimize them for audience retention."
  },
  {
    question: "Can you film on location?",
    answer: "Yes. Filming can take place at your company offices, retail locations, commercial spaces, approved outdoor venues, or dedicated partner production studios across Dhaka and Bangladesh."
  },
  {
    question: "Can you produce talking-head and interview videos?",
    answer: "Yes. We produce single-presenter talking-head videos, founder insights, expert commentary, multi-camera interviews, panel discussions, and episodic podcast-style YouTube content."
  },
  {
    question: "Can you edit footage we already recorded?",
    answer: "Yes. If you already have raw footage recorded, we can scope the engagement as dedicated YouTube video editing and post-production, transforming your raw takes into a polished, high-retention final video."
  },
  {
    question: "Do you create YouTube thumbnails?",
    answer: "Yes. Thumbnail production is a core part of our production workflow. We capture high-resolution still photography during filming and design bold, high-contrast, click-worthy thumbnails that drive click-through rate (CTR)."
  },
  {
    question: "Can one shoot produce multiple videos?",
    answer: "Yes. Batch production allows us to plan multiple long-form videos and supporting short-form assets (Shorts, Reels, TikTok clips, paid teasers) from a single coordinated production day."
  },
  {
    question: "Do you provide YouTube SEO?",
    answer: "Standalone YouTube Video Production focuses strictly on creating the video and thumbnail assets. Comprehensive channel strategy, YouTube SEO keyword research, video publishing, metadata optimization, and ongoing performance management are covered separately under our YouTube Management service."
  },
  {
    question: "How much does YouTube Video Production cost in Bangladesh?",
    answer: "Pricing depends on video format, runtime, filming schedule, locations, crew size, camera equipment, scripting depth, and editing complexity. Indicative packages start from ৳15,000 for standard presenter videos, ৳25,000 for advanced interview/documentary productions, and ৳55,000/month for monthly batch production."
  },
  {
    question: "How long does production take?",
    answer: "Standard single-video productions typically take between one to three weeks from initial pre-production planning and scripting through filming, editing, and final revisions. Rush timelines can be accommodated with prior coordination."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. Framecipher produces content for clients in Bangladesh as well as international brands and founders across the USA, UK, Australia, Canada, and UAE. Remote workflows cover content planning, scripting, editing, motion graphics, and thumbnail creation."
  }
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
