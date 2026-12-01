'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'How much does it cost to rent a podcast studio in Dhaka?',
    a: 'Studio hire at FrameCipher Studio starts from ৳2,000 per hour for the room only. A session with a sound engineer and camera operator starts from ৳8,000 per session. Podcast production with 4K video is ৳18,000 and full production is ৳35,000 on the rate card.',
  },
  {
    q: 'Does studio hire include a camera operator or editing?',
    a: 'No. The Studio Session package is the space only. A camera operator and sound engineer come with the Studio + Crew package, and editing is part of Full Production or can be added as a separate scope.',
  },
  {
    q: 'Can I bring my own crew and equipment?',
    a: 'Yes. Studio Session is designed for production houses, agencies and videographers with their own gear. You get the room, lighting grid, backdrops, internet and power backup.',
  },
  {
    q: 'What equipment do you use?',
    a: 'Camera bodies, lenses, microphones, audio interfaces, lights and monitors are listed with photos on our equipment and facilities page; every quote also states exactly which kit your session includes.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard projects are delivered in 5 to 10 working days. Priority delivery in 48 to 72 hours adds 30%. Raw 4K footage and mastered audio from a Studio + Crew session are handed over within 24 hours.',
  },
  {
    q: 'How many revision rounds are included?',
    a: 'Full Production includes 2 revision rounds and a 60-day archive of your files. Other scopes state their revision policy in the written quote.',
  },
  {
    q: 'Do you add Bangla subtitles?',
    a: 'Yes. We produce English and Bangla subtitles, plus kinetic lower thirds and titles.',
  },
  {
    q: 'Do you shoot product photos for Daraz and Shopify?',
    a: 'Yes. We shoot white-background catalogue images from ৳1,500 per product, and we deliver platform-compliant assets for Daraz, Shopify and websites.',
  },
  {
    q: 'How do I book the studio and how does payment work?',
    a: 'Send your date, setup and goal on WhatsApp to +880 1768-146650, or use the booking form. You receive an itemised quote within 48 hours. A 50% advance locks the dates, and the balance is due on final sign-off. All payments get VAT-compliant invoices.',
  },
  {
    q: 'Is the studio protected against power cuts?',
    a: 'Yes. The studio has IPS and generator power backup.',
  },
  {
    q: 'Where exactly is the studio?',
    a: 'We are on the 6th floor of Eurasia Building, beside Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206. There is an elevator and nearby parking.',
  },
]

export default function StudioFaq() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      subtitle="Pricing, gear, turnaround, revisions, and booking details for FrameCipher Studio in Dhaka."
      faqs={faqs}
      ctaText="Ask a Studio Producer"
      ctaHref="/contact"
    />
  )
}
