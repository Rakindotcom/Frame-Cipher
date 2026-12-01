'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Corporate Video Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Board-ready corporate films with executive teleprompter support and confidential handling. Interviews from ৳48,000, full company profiles at ৳95,000, enterprise AV suites scoped from ৳2,60,000.",
  "tiers": [
    {
      "name": "Executive Interview",
      "price": "৳48,000",
      "priceNote": "per session",
      "tag": "Leadership",
      "cta": "Book Executive Interview",
      "description": "Polished single-speaker executive interview: teleprompter, corporate lighting design and LinkedIn-ready highlight reel.",
      "features": [
        "Half-day studio session with executive teleprompter operator",
        "Corporate lighting design for skin tone and authority",
        "Dual-camera 4K (wide master + tight editorial angle)",
        "Conversational directing for first-time on-camera leaders",
        "60 to 90 second LinkedIn highlight reel included",
        "English and Bangla subtitles, 2 revision rounds"
      ]
    },
    {
      "name": "Company Profile Film",
      "price": "৳95,000",
      "priceNote": "per project",
      "tag": "Most Popular",
      "cta": "Book Company Profile Film",
      "popular": true,
      "description": "The complete capability story: studio interviews plus office and facility b-roll, motion graphics and investor-grade finish.",
      "features": [
        "Script consultation and B2B message structuring",
        "Studio interview day + one location b-roll day",
        "Direct venue soundboard capture for facility audio",
        "Logo animation, kinetic data graphics, brand-grade colour",
        "2 to 5 minute master plus 60-second and 30-second cuts",
        "ProRes + high-bitrate MP4, SRT files, 5 to 7 day delivery"
      ]
    },
    {
      "name": "Enterprise AV Suite",
      "price": "৳2,60,000+",
      "priceNote": "scoped quote",
      "tag": "Board & Investor",
      "cta": "Request Enterprise AV Suite",
      "description": "Multi-film suites for AGMs, investor decks and employer branding: several leaders, locations, languages and versions.",
      "features": [
        "Multi-executive filming schedule with confidentiality protocol",
        "Multiple locations: HQ, plant, showroom, event coverage",
        "Bilingual voiceover and subtitle versioning",
        "Annual-report graphics, charts and archive integration",
        "Board-meeting 48-hour priority lane available",
        "Dedicated producer and 60-day secure archive"
      ]
    }
  ],
  "priceFactors": [
    "Number of shoot days and locations",
    "Number of executives and interview schedules",
    "Scriptwriting, message structuring and teleprompter direction",
    "Motion graphics, data visualisation and logo animation",
    "Bilingual voiceover and subtitle versioning",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Dhaka company-profile videos typically cost ৳30,000 to 80,000 for a basic crew, while corporate AV with scripted storytelling across locations runs ৳2,50,000 to 6,00,000 (Libanza Films 2026 guide). Premium cinematic corporate productions with cinema cameras and full departments reach ৳70,000 to 4,00,000+ (Brandtics). Our ৳95,000 profile tier sits at the professional mid-point: real pre-production and grade, without the agency overhead that doubles enterprise quotes.",
  "costRows": [
    [
      "Executive interview + LinkedIn highlight reel",
      "৳48,000"
    ],
    [
      "Company profile: studio + b-roll + motion graphics",
      "৳95,000"
    ],
    [
      "Enterprise multi-film AV suite",
      "৳2,60,000+"
    ],
    [
      "Additional language version (VO + subtitles)",
      "৳15,000 to 25,000"
    ],
    [
      "48-hour board-meeting priority delivery",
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
