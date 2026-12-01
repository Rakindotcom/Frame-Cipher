'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does video marketing cost in Dhaka?",
    "answer": "At FrameCipher Studio, a funnel starter with 3 videos and a distribution map is ৳55,000. A 30-day growth sprint with 8 assets and hook testing is ৳1,25,000, and the always-on monthly engine is ৳2,40,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "How does video marketing differ from standard video production?",
    "answer": "Standard production focuses on filming. Video marketing adds audience research, funnel positioning, search-query targeting, conversion-focused scripting and a distribution map your media team can run."
  },
  {
    "question": "What pushes a quote from ৳55,000 toward ৳1,25,000?",
    "answer": "More assets and funnel stages, more hook variants, landing-page embeds with CRO notes, retargeting sequences, and the day-30 metrics review with a scaling playbook."
  },
  {
    "question": "Do you create multiple opening hooks for A/B creative testing?",
    "answer": "Yes. We film 3 to 5 alternative opening hooks for the same core video, so you can test which angle delivers the highest thumb-stop rate and lowest cost per lead."
  },
  {
    "question": "How do you optimise videos for YouTube search?",
    "answer": "We write keyword-led titles, rich descriptions, search tags and chapter timestamps, and design high-CTR thumbnail artwork for every video."
  },
  {
    "question": "Can you help distribute videos across Meta and Google Ads?",
    "answer": "We hand your team a distribution and placement guide for Meta, YouTube and TikTok with specs for every asset. Media buying itself stays with your team, supported by our scaling playbook on sprint tiers."
  },
  {
    "question": "What formats will we receive?",
    "answer": "Masters in 16:9 for YouTube and landing pages, plus 1:1 and 9:16 versions for feeds, Reels, Shorts and TikTok, each with captions and safe-zone calibration."
  },
  {
    "question": "Do you add Bangla subtitles?",
    "answer": "Yes. We produce English and Bangla captions with SRT files on every asset, plus burned-in versions for sound-off autoplay placements."
  },
  {
    "question": "How fast can you deliver?",
    "answer": "Asset batches deliver in 5 to 10 working days from the shoot. Sprints run on a fixed 30-day calendar. Express 48 to 72-hour delivery is available at a 30% priority fee, and raw captures are available within 24 hours."
  },
  {
    "question": "How do I book and pay?",
    "answer": "Send your funnel goal and deadline by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the dates, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
