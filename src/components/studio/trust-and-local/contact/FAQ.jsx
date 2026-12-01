'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "What is the studio phone number and fastest contact channel?",
    "answer": "Call or WhatsApp +880 1768-146650 for same-day replies. Email teamframecipher@gmail.com for briefs and vendor documentation. The booking form below routes into the same queue."
  },
  {
    "question": "What are your operating hours?",
    "answer": "Open 24 hours: every session runs by advance reservation, covering overnight edits, early call times and international client time zones."
  },
  {
    "question": "How quickly can we schedule a walkthrough visit?",
    "answer": "Same day or next day by WhatsApp appointment. Test the acoustics, inspect the lighting grid and power backup, meet the director and engineers, and record test clips on your media."
  },
  {
    "question": "Can we send reference reels or storyboards before booking?",
    "answer": "Yes. Share references, moodboards or script outlines over WhatsApp for an immediate technical assessment, budget-band guidance and an itemised quote within 48 hours."
  },
  {
    "question": "What should our first message include?",
    "answer": "The content type, publishing destination, preferred date and hard deadline. Those four lines let us reply with scoping questions the same day instead of a week of back-and-forth."
  },
  {
    "question": "How do quotes, advances and invoices work?",
    "answer": "Itemised written quotes within 48 hours, a 50% advance to lock dates, balance only on final sign-off, and VAT-compliant invoices on every payment: bKash, Nagad, bank, cheque or cash."
  },
  {
    "question": "Can we reschedule after confirming?",
    "answer": "Yes. Rescheduling is free with at least 48 hours notice to any available slot: no penalties and no lost advance."
  },
  {
    "question": "Where is the studio and where do we park?",
    "answer": "6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206: off the Mirpur DOHS, Banani access road with dedicated parking beside the building and elevator to the stage."
  },
  {
    "question": "How fast is standard delivery once we book?",
    "answer": "Standard projects deliver in 5 to 10 working days with 2 structured revision rounds. Raw captures arrive within 24 hours and express 48-hour delivery adds 30%."
  },
  {
    "question": "Do you work with agencies and corporate procurement?",
    "answer": "Yes. Corporate vendor documentation, formal scopes of work and VAT-compliant invoicing are standard, with white-label and co-production options for agencies."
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
