'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does a commercial video cost in Dhaka?",
    "answer": "At FrameCipher Studio, a performance-built digital OVC with 15s, 30s and 60s cutdowns plus verticals is ৳88,000. A broadcast TVC with casting, styling and art direction starts from ৳3,60,000, and national multi-film campaigns start from ৳12,50,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "What pushes a quote from ৳88,000 toward ৳3,60,000?",
    "answer": "Casting and talent fees, wardrobe and makeup artistry, art direction and set design, specialty optics, more shoot days and locations, motion graphics, and broadcast compliance mastering."
  },
  {
    "question": "Do you produce television-compliant commercials (TVC)?",
    "answer": "Yes. We deliver commercials formatted and mastered to the technical and audio loudness specifications required by Bangladesh television broadcast networks and cinema screens."
  },
  {
    "question": "What aspect ratios and formats do you deliver for digital advertising?",
    "answer": "Custom exports in 16:9 for TV and YouTube, 1:1 square for Facebook feeds, and 9:16 vertical for Reels and TikTok ads, with safe-zone margin calibration on every version."
  },
  {
    "question": "How does FrameCipher handle casting, actors and styling?",
    "answer": "We manage complete talent casting, wardrobe coordination and professional on-set makeup artistry tailored to your brand persona and target demographic, each line itemised in the quote."
  },
  {
    "question": "What is the standard production timeline for a commercial?",
    "answer": "Commercial campaigns typically take 7 to 10 working days from storyboard approval to final masters. Express 48 to 72-hour delivery is available at a 30% priority fee, and raw captures are available within 24 hours."
  },
  {
    "question": "Do you add Bangla voiceovers and subtitles?",
    "answer": "Yes. The broadcast tier includes a Bangla voiceover recording session in our vocal booth, and subtitled versions in Bangla and English are available on every tier."
  },
  {
    "question": "How many revisions are included?",
    "answer": "Revision rounds are set in your written quote for each tier. Review runs through a timestamped cloud link covering the hero cut and each cutdown before finishing."
  },
  {
    "question": "Can one shoot cover both TV and digital campaigns?",
    "answer": "Yes. We produce integrated TVC-plus-OVC packages from a single production, with one art direction across the broadcast master and every digital cutdown."
  },
  {
    "question": "How do I book and pay?",
    "answer": "Send your offer, placements and deadline by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the dates, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
