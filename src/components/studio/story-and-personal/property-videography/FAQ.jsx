'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    "question": "How much does property videography cost in Dhaka?",
    "answer": "At FrameCipher Studio, an apartment walkthrough with vertical reels is ৳28,000 per property. A luxury villa film with host and drone is ৳65,000, and commercial tower showcases start from ৳1,30,000. Every quote is itemised in writing within 48 hours."
  },
  {
    "question": "Can our agent present the property on camera?",
    "answer": "Yes. We mic your agent or developer representative with broadcast wireless audio, direct their delivery on camera, and provide a portable teleprompter on request."
  },
  {
    "question": "Do you fly drones over the property?",
    "answer": "Yes, with licensed operators where permissions allow: a standalone aerial slot is ৳25,000 and we liaise the permission. Restricted zones use elevated gimbal and rooftop coverage instead."
  },
  {
    "question": "How should we prepare the property before the shoot?",
    "answer": "Deep-clean, switch on all interior lights, remove personal clutter, draw curtains to shape natural window light, and arrange staging furniture before the crew arrives. You receive our staging checklist at booking."
  },
  {
    "question": "How fast do we get the video for our listing?",
    "answer": "Tours and reels deliver in 3 to 4 business days after the shoot. An urgent 48-hour listing lane is available at +25% for live portals and campaign launches."
  },
  {
    "question": "Do we get vertical reels and stills as well?",
    "answer": "Yes. Every tier includes 9:16 vertical reels for Facebook and Instagram ads plus architectural still captures graded to match the film."
  },
  {
    "question": "What suits a developer tower or commercial project?",
    "answer": "The Commercial Tower tier: multi-day coverage of units, amenities and surroundings with scripted narrative, testimonials, day-dusk-night exteriors, sales-gallery loops and a stills library for brochures."
  },
  {
    "question": "Which areas of Dhaka do you cover?",
    "answer": "All of Dhaka: Gulshan, Banani, Uttara, Mirpur DOHS, Bashundhara and beyond: plus projects outside the city quoted with travel days. Parking, access and management permissions are confirmed beforehand."
  },
  {
    "question": "How do we book and pay?",
    "answer": "Send your property address, listing date and goal by WhatsApp to +880 1768-146650 or use the form below. You get an itemised quote within 48 hours. A 50% advance locks the shoot date, the balance is due on final sign-off, and every payment gets a VAT-compliant invoice."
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
