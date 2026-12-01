'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does a promotional video cost in Dhaka?",
    "answer": "At FrameCipher Studio, a single launch promo of 30 to 60 seconds with a story cut is ৳28,000. A coordinated campaign pack with a hero video, two hook variants and teaser cuts is ৳58,000, and seasonal blitz coverage is ৳1,25,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "How is a promotional video different from a commercial?",
    "answer": "A commercial is built around a paid ad placement with strict time limits, whereas a promotional video often serves broader objectives such as website launches, seasonal sales, product demonstrations or social campaigns."
  },
  {
    "question": "What pushes a quote from ৳28,000 toward ৳58,000?",
    "answer": "More hook variants and teaser cuts, presenter or talent direction, animated offer badges in two languages, more aspect ratios, and a showroom field-shoot day add-on."
  },
  {
    "question": "Can you shoot product promotional videos in your studio?",
    "answer": "Yes. Our Dhaka studio has product staging tables, high-CRI continuous lighting grids, macro lenses and coloured backdrops calibrated for product reveal reels."
  },
  {
    "question": "Do you provide on-screen actors, models or voiceover artists?",
    "answer": "Yes. Depending on scope, we coordinate bilingual voiceover artists in Bangla and English and on-screen presenters or models suited to your brand category."
  },
  {
    "question": "How long does a promotional video project take?",
    "answer": "Simple social promos take 3 to 5 working days from brief to delivery. Comprehensive launch campaigns with multi-ratio deliverables take 1 to 2 weeks. Express 48-hour delivery is available for flash sales at a 25% priority fee."
  },
  {
    "question": "What video formats will we receive?",
    "answer": "High-bitrate masters in 16:9 for YouTube and websites, 1:1 square for social feeds, and 9:16 vertical for Reels, TikTok and Shorts, with burned-in subtitles and SRT files."
  },
  {
    "question": "Do you add Bangla subtitles and offer badges?",
    "answer": "Yes. We animate offer badges, prices and deadlines in Bangla and English, with burned-in subtitles for sound-off mobile browsing."
  },
  {
    "question": "How many revisions are included?",
    "answer": "Revision rounds are set in your written quote for each tier. Review runs through a timestamped cloud link covering the hero and each cutdown before finishing."
  },
  {
    "question": "How do I book and pay?",
    "answer": "Send your offer, launch date and audience by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the dates, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
