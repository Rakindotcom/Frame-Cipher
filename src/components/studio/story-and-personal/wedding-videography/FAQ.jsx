'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does wedding videography cost in Dhaka?",
    "answer": "At FrameCipher Studio, single-event cinema is ৳32,000, a two-event narrative with couple session is ৳68,000, and signature 3 to 4 event celebrations are ৳1,45,000. Drone adds ৳25,000 and 4K delivery ৳15,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "How far in advance should we book our dates?",
    "answer": "Book 1 to 3 months ahead, especially for November, February peak weekends. Off-season and weekday dates often confirm faster: message us the moment your venues firm up."
  },
  {
    "question": "What is the difference between cinematic films and traditional coverage?",
    "answer": "Traditional coverage is a static continuous stage recording. Our cinematic films use narrative structure, candid observation, licensed scoring and feature-grade colour to compress hours of celebration into a story the family replays."
  },
  {
    "question": "When do we receive the teaser and the full film?",
    "answer": "The 60-second teaser arrives within 7 days of the event. Highlight and ceremony films premiere in 3 to 4 weeks through a private family screening link before any public release."
  },
  {
    "question": "Do you travel for destination weddings?",
    "answer": "Yes: Sylhet, Chattogram, Cox’s Bazar and international assignments, with travel quoted transparently and the same creative team across all functions for narrative consistency."
  },
  {
    "question": "Can you fly a drone at our venue?",
    "answer": "Where the venue and permissions allow, drone aerials of the venue and baraat are included on signature tiers or added for ৳25,000. We liaise the permission in advance."
  },
  {
    "question": "Will the crew direct us and our family?",
    "answer": "Candid first, guided only for portraits. Our contractual discretion keeps filming unobtrusive: natural interactions, never forced performances, with direction limited to couple sessions and group portraits."
  },
  {
    "question": "How many revisions are included?",
    "answer": "Structured revision rounds are included in every tier and reviewed through timestamped links. Two-event and signature tiers add a priority edit lane so feedback converges before the premiere."
  },
  {
    "question": "Do we get the raw footage?",
    "answer": "Yes. Raw captures are available within 24 hours on request, and full ceremony documentary edits are standard deliverables on every tier."
  },
  {
    "question": "How do we book and pay?",
    "answer": "Send your dates, venues and functions by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance secures your dates, the balance is due on final delivery, and every payment gets a VAT-compliant invoice."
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
