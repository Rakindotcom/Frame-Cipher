'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does a family legacy film cost in Dhaka?",
    "answer": "At FrameCipher Studio, a milestone film is ৳35,000, a multi-session legacy documentary is ৳75,000, and a full heritage archive is ৳1,40,000. Extra restoration batches are ৳8,000 per 50 photographs. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "Can interviews happen at our family home?",
    "answer": "Yes. We bring portable softbox lighting, acoustic blankets and quiet audio gear to your residence anywhere in Dhaka, so elders stay relaxed in familiar surroundings. Studio sessions at ECB Chattar are available for controlled quiet."
  },
  {
    "question": "Which milestones do family films usually cover?",
    "answer": "Golden anniversaries, 70th and 80th birthdays, generational business biographies, wedding story chapters and memorial tribute archives celebrating elders’ lives."
  },
  {
    "question": "How do you handle camera-shy elders and children?",
    "answer": "With conversational interviews, not interrogation. Our director chats casually at the elder’s pace with breaks whenever needed, so stories unfold naturally and with dignity."
  },
  {
    "question": "Can you restore old photos, VHS tapes and documents?",
    "answer": "Yes. High-resolution scanning with dust cleanup and colour restoration for vintage photographs, plus VHS and document digitisation: woven into the film alongside the interviews."
  },
  {
    "question": "Do you offer Bangla and English versions?",
    "answer": "Yes. Bilingual narration options are standard on heritage tiers, so grandchildren abroad and elders at home each hear the story in their language."
  },
  {
    "question": "How long does a family film take?",
    "answer": "Delivery runs 5 to 10 working days after the final session. Legacy and heritage tiers with heavy restoration follow the schedule in your written quote."
  },
  {
    "question": "Can each sibling get a copy?",
    "answer": "Yes. Heirloom box sets include copies for the family, and additional engraved USB sets are ৳3,500 each: planned at the brief stage so every household receives one."
  },
  {
    "question": "How do we book and pay?",
    "answer": "Send your milestone, elders and timeline by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance confirms sessions, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
