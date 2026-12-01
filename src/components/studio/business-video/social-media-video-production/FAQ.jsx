'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does social media video cost in Dhaka?",
    "answer": "At FrameCipher Studio, a Batch-10 pack with 10 finished captioned verticals is ৳32,000. A Batch-20 pack with 20 clips and a posting calendar is ৳62,000, and the monthly engine with 30 or more clips is ৳1,15,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "What pushes a quote from ৳32,000 toward ৳62,000?",
    "answer": "Doubling the clip count, a mid-session styling and backdrop change, b-roll overlays and product inserts, hook variants on priority topics, and the 30-day posting calendar with caption drafts."
  },
  {
    "question": "Can we batch-record multiple shorts in one studio visit?",
    "answer": "Yes. Our batch workflow lets creators, brands and executives record 10 scripted verticals in a single 4-hour session, or up to 20 in a full-day session at Matikata ECB Chattar."
  },
  {
    "question": "How many reels or TikToks fit in a single session?",
    "answer": "A half-day session of 4 hours typically yields 10 finished clips. A full-day session of 8 hours captures up to 20 vertical videos of 15 to 60 seconds each."
  },
  {
    "question": "Are kinetic captions and trending audio included?",
    "answer": "Yes. Every clip includes dynamic subtitles with highlighted keyword styling in English or Bangla, sound-effect cues, and licensed background music."
  },
  {
    "question": "Do you provide hook scripting and trend guidance?",
    "answer": "Yes. We review your scripts before recording so every video hooks viewers in the first 2 seconds, and the monthly engine adds trend-jacking scripts written for your niche."
  },
  {
    "question": "What formats will we receive?",
    "answer": "Platform-ready 9:16 MP4s for Reels, Shorts and TikTok, custom cover frames and thumbnail stills, and SRT caption files with every clip."
  },
  {
    "question": "How many revisions are included?",
    "answer": "Revision rounds are set in your written quote for each tier. Review runs through a timestamped cloud link covering every clip before caption finishing."
  },
  {
    "question": "How fast can you deliver?",
    "answer": "Batch-10 packs deliver in 3 to 5 working days; Batch-20 packs in 5 to 7 working days. A 48-hour rush edit lane is available at a 25% priority fee, and raw captures are available within 24 hours."
  },
  {
    "question": "How do I book and pay?",
    "answer": "Send your platforms, clip count and scripts by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the dates, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
  }
]

export default function FAQ() {
  const resolvedFaqs = faqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
