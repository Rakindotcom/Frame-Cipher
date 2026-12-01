'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Voice Over Studio Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Fixed-scope VO with booth, engineer, talent coordination and mastering itemised in writing: in Bangla and English.",
  "tiers": [
    {
      "name": "Short Read",
      "price": "৳4,500",
      "priceNote": "up to 2 min",
      "tag": "IVR & Explainers",
      "cta": "Book Short Read",
      "description": "IVR prompts, short explainers and social VO: directed session plus de-breathed, levelled broadcast master.",
      "features": [
        "Directed session in isolated vocal booth",
        "Male/female Bangla and English talent roster",
        "De-breathing, de-essing, EQ and compression",
        "24-bit 48kHz WAV broadcast master + MP3",
        "Live in-person or Zoom direction included",
        "24 to 48 hour standard turnaround"
      ]
    },
    {
      "name": "Commercial VO",
      "price": "৳9,500",
      "priceNote": "per commercial",
      "tag": "Most Popular",
      "cta": "Book Commercial VO",
      "popular": true,
      "description": "TVC and brand-film narration with performance direction, timing to picture and multilingual options.",
      "features": [
        "Performance direction for emotional delivery",
        "Timing and sync to locked picture",
        "Shuddho Bangla, conversational or neutral English",
        "British/American accent options on request",
        "Raw + processed stems for post flexibility",
        "Usage-rights documentation for broadcast"
      ]
    },
    {
      "name": "Series & Course",
      "price": "৳28,000",
      "priceNote": "per 60 min",
      "tag": "E-Learning & Docs",
      "cta": "Request Series & Course",
      "description": "Long-form narration at consistent quality: documentary, audiobook and course modules with session continuity.",
      "features": [
        "Multi-session scheduling with voice continuity",
        "Pronunciation glossaries for technical terms",
        "Chaptered delivery with metadata sheets",
        "Pickups and corrections window included",
        "Mixing and mastering to course platforms’ specs",
        "Dedicated engineer across all sessions"
      ]
    }
  ],
  "priceFactors": [
    "Finished audio minutes and script word count",
    "Talent profile and commercial usage rights required",
    "Languages: Bangla, English or bilingual delivery",
    "Timing and sync to locked picture versus audio-only",
    "Pickup sessions and pronunciation correction rounds",
    "Turnaround: 48 to 72 hour priority adds 30%"
  ],
  "marketNote": "Dhaka voice-over benchmarks run ৳3,000 to 5,000 for short reads up to 10 minutes, with studio rental at ৳1,500/hour and mixing/mastering around ৳6,000 (Bangladhol published rates). Talent fees for commercial usage add ৳5,000 to 20,000 depending on artist profile. Our tiers bundle booth, engineer, talent coordination and mastering, the four line items that fragmented bookings multiply.",
  "costRows": [
    [
      "Short read up to 2 min + mastered WAV",
      "৳4,500"
    ],
    [
      "Commercial VO with direction + rights",
      "৳9,500"
    ],
    [
      "Series/course narration per 60 min",
      "৳28,000"
    ],
    [
      "Booth + engineer rental (own artist)",
      "৳1,500/hr"
    ],
    [
      "Mixing and mastering standalone",
      "৳6,000"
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
