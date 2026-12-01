'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Video Production Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Fixed-scope packages with crew, studio time and deliverables itemised in writing.",
  "tiers": [
    {
      "name": "Studio Day Essential",
      "price": "৳35,000",
      "priceNote": "per session",
      "tag": "Single Setup",
      "cta": "Book Studio Day Essential",
      "description": "One controlled studio setup for an interview, founder talk or product spotlight, with a clean master export. Best when you have a finished script and need one polished asset.",
      "features": [
        "Up to 4 hours of studio time with a calibrated softbox grid",
        "Single cinema 4K camera and wireless lapel audio kit",
        "Teleprompter and client monitoring screen",
        "Basic edit: pacing, audio levelling and light colour correction",
        "One 16:9 master or one 9:16 export",
        "1 structured revision round, raw files within 24 hours",
        "Delivery in 3 to 5 business days"
      ]
    },
    {
      "name": "Signature Commercial",
      "price": "৳78,000",
      "priceNote": "per project",
      "tag": "Most Popular",
      "cta": "Book Signature Commercial",
      "popular": true,
      "description": "Multi-camera production with concept, storyboard, cinematic grade and social cutdowns, for videos that must persuade people who do not know you yet.",
      "features": [
        "Concept, script polish and storyboard outline",
        "Multi-camera 4K with three-point softbox lighting design",
        "DaVinci Resolve colour grade and audio sweetening",
        "Licensed music, animated titles and lower thirds",
        "16:9 master plus 2 vertical 9:16 shorts",
        "Bangla and English subtitles, 2 revision rounds"
      ]
    },
    {
      "name": "Flagship Brand Film",
      "price": "from ৳1,85,000",
      "priceNote": "scoped quote",
      "tag": "Full Turnkey",
      "cta": "Request Flagship Brand Film",
      "description": "A full brand film with creative direction, multi-day filming and multi-ratio masters. Choose Flagship when the story needs multiple locations, casting or broadcast deliverables.",
      "features": [
        "Creative direction, scriptwriting and casting support",
        "Multi-day filming with a cinema crew and specialty optics",
        "Motion graphics packaging and custom sound design",
        "Masters in 16:9, 1:1, 9:16 and 4:5",
        "Dedicated creative director and a priority delivery lane",
        "Uncompressed archive and raw footage handover"
      ]
    }
  ],
  "priceFactors": [
    "Number of shoot days and locations",
    "Crew size, specialty optics and casting",
    "Scriptwriting, storyboard and creative direction",
    "Motion graphics, sound design and licensed music",
    "Number of deliverables and aspect ratios",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Video production prices in Dhaka vary widely with crew size, equipment, locations and edit complexity. A single cameraman with a basic edit costs far less than a directed multi-camera commercial, and the two are not like-for-like. When you compare quotes, ask each studio whether these are included: crew roles, studio or location hire, backup power, revision rounds, music licensing, subtitles, aspect-ratio versions and file archiving. Our written quotes list every one.",
  "costRows": [
    [
      "Studio interview, single setup with clean edit",
      "৳35,000"
    ],
    [
      "Multi-camera commercial with grade and 2 shorts",
      "৳78,000"
    ],
    [
      "Brand film, multi-day with motion graphics",
      "From ৳1,85,000"
    ],
    [
      "Vertical cutdown pack, 3 captioned 9:16 clips",
      "৳12,000 to ৳18,000"
    ],
    [
      "48-hour priority turnaround",
      "+30%"
    ]
  ]
}

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title={DATA.pricingTitle}
      description={DATA.pricingIntro}
      packages={DATA.tiers}
      costRows={DATA.costRows}
      priceFactors={DATA.priceFactors}
      marketNote={DATA.marketNote}
    />
  )
}
