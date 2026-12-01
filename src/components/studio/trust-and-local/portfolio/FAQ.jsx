'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "What did the portfolio pieces actually cost to produce?",
    "answer": "Starter productions sit at ৳25,000 to 80,000, signature work at ৳1,00,000 to 3,00,000, and flagship campaigns above ৳5,00,000. Ask for the band behind any reel and we attach the scope that produced it."
  },
  {
    "question": "Can we see raw versus colour-graded comparisons?",
    "answer": "Yes. We share DaVinci Resolve before-and-after reels demonstrating captured dynamic range and the applied grade, so you see both halves of image quality."
  },
  {
    "question": "Can you share full films in our industry, not just trailers?",
    "answer": "Yes. Message us on WhatsApp at +880 1768-146650 with your industry and we send a curated private showreel of complete pieces matched to your format."
  },
  {
    "question": "Do you share performance metrics like retention or ROAS?",
    "answer": "Where clients permit, we share retention, watch-time and ROAS context alongside the creative. Metrics belong to clients, so we only publish what each brand approves."
  },
  {
    "question": "How do we verify the studio behind the work?",
    "answer": "Book a free walkthrough at our 6th-floor ECB Chattar stage: clap-test the acoustics, inspect the lighting grid and power backup, and meet the director and engineers."
  },
  {
    "question": "How fast can you replicate a reference project?",
    "answer": "Starter replications deliver in 3 to 7 days. Signature and flagship timelines are set in the written quote. Express 48-hour delivery adds 30%."
  },
  {
    "question": "How many revisions come with a replication?",
    "answer": "Two structured revision rounds through a timestamped cloud review link, with 60-day archiving and free re-exports to new aspect ratios."
  },
  {
    "question": "Where is the studio located?",
    "answer": "6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206: reachable from Mirpur DOHS, Banani and Airport Road, with parking beside the building."
  },
  {
    "question": "How do I book and pay?",
    "answer": "Send your reference, date and deadline by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the dates, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
