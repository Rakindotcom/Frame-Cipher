'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does voice over recording cost in Dhaka?",
    "answer": "At FrameCipher Studio, a Short Read up to 2 minutes is ৳4,500. A Commercial VO with direction, timing to picture and usage rights is ৳9,500, and series or course narration runs ৳28,000 per 60 minutes. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "Do you have native Bangla and English voice artists?",
    "answer": "Yes. The roster covers male and female voices in shuddho Bangla, conversational Bangla, neutral English and British or American accent options, matched to your script before the session."
  },
  {
    "question": "Can we direct the talent live during recording?",
    "answer": "Yes. Direct in person from our studio lounge or remotely over Zoom or Google Meet, giving inflection and pacing guidance while the talent performs."
  },
  {
    "question": "What pushes a quote from ৳4,500 toward ৳9,500?",
    "answer": "Longer scripts, higher-profile talent, commercial broadcast usage rights, bilingual delivery, timing and sync to locked picture, and priority turnaround."
  },
  {
    "question": "What should we send before the session?",
    "answer": "The final script as editable text with pronunciations for brand names and technical terms marked, tone references, and: for sync work, the locked video with timecodes."
  },
  {
    "question": "Are recordings delivered broadcast-ready?",
    "answer": "Yes. Masters are 24-bit 48kHz WAV files with de-breathing, de-essing, EQ, compression and loudness matching. Raw unprocessed tracks are available on request."
  },
  {
    "question": "Can the narration be synced to our video?",
    "answer": "Yes. Commercial VO includes timing the performance to your locked picture, and we can deliver a finished synced video track alongside the audio masters."
  },
  {
    "question": "How fast can you deliver?",
    "answer": "Short reads deliver in 24 to 48 hours from script confirmation. Commercial VO follows your picture-lock schedule, and series narration runs on agreed multi-session calendars. Priority lanes add 30%."
  },
  {
    "question": "What if a line needs re-recording?",
    "answer": "Pickup and correction windows are included on full scopes, re-recorded in the same booth setup so replacement lines match seamlessly. Masters are archived for 60 days."
  },
  {
    "question": "How do we book and pay?",
    "answer": "Send your script, language and deadline by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the session, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
