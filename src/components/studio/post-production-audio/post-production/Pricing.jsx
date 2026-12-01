'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Post-Production Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Fixed-scope finishing with intake, grade, sound and deliverables itemised in writing. External footage welcome via SSD or cloud.",
  "tiers": [
    {
      "name": "Essential Finish",
      "price": "৳12,000",
      "priceNote": "up to 5 min",
      "tag": "Clean & Correct",
      "cta": "Book Essential Finish",
      "description": "Assembly, dialogue cleanup, balanced grade and loudness-safe master for straightforward footage.",
      "features": [
        "Narrative assembly with dead-air removal",
        "iZotope dialogue cleanup: hiss, hum, room echo",
        "Balanced DaVinci colour correction (Rec.709)",
        "Lower thirds and basic title cards",
        "SRT subtitles in Bangla or English",
        "ProRes + MP4 masters, 1 revision round"
      ]
    },
    {
      "name": "Commercial Grade",
      "price": "৳45,000",
      "priceNote": "up to 10 min",
      "tag": "Most Popular",
      "cta": "Book Commercial Grade",
      "popular": true,
      "description": "Broadcast-adjacent finishing: cinematic grade, full sound design, motion graphics and multi-ratio versioning.",
      "features": [
        "Cinema-gamut colour pipeline with shot matching",
        "Full sound design: SFX, beds, loudness compliance",
        "Logo animation and kinetic typography package",
        "LOG profile handling: S-Log3, C-Log, BRAW, REDCODE",
        "Multi-ratio versioning (16:9, 1:1, 9:16, 4:5)",
        "Timestamped cloud review, 2 revision rounds"
      ]
    },
    {
      "name": "Feature Finish",
      "price": "৳1,25,000+",
      "priceNote": "scoped quote",
      "tag": "Long-Form & Series",
      "cta": "Request Feature Finish",
      "description": "Documentary, course and series finishing: conform, VFX cleanup, stems and archival masters.",
      "features": [
        "Multi-episode conform and colour continuity",
        "Rotoscoping, object removal and beauty cleanup",
        "Dialogue, music and effects stem delivery",
        "DCP/projection and broadcast compliance masters",
        "Archive-grade uncompressed preservation copies",
        "Dedicated finishing producer and priority lane"
      ]
    }
  ],
  "priceFactors": [
    "Total runtime and volume of raw footage to conform",
    "LOG profiles, multi-camera sync and rescue work needed",
    "Motion graphics, VFX cleanup and custom sound design",
    "Number of deliverables, aspect ratios and subtitle languages",
    "Revision rounds beyond the included structured cycles",
    "Turnaround: 48 to 72 hour priority adds 30%"
  ],
  "marketNote": "Dhaka post-production splits by complexity: corporate profile edits ৳5,000 to 25,000, heavy-graphics YouTube work ৳5,000 to 15,000, per-minute editing benchmarks ৳2,000 basic to ৳20,000+ for commercial finishing (Nexteio 2026; MultimediaGen; Bangladhol). The premium reflects calibrated monitoring, LOG colour science and sound restoration that laptop edits cannot replicate. Sending externally shot footage for professional finishing typically costs less than reshooting it.",
  "costRows": [
    [
      "Essential finish, up to 5 minutes",
      "৳12,000"
    ],
    [
      "Commercial grade, up to 10 minutes",
      "৳45,000"
    ],
    [
      "Feature / series finishing",
      "৳1,25,000+"
    ],
    [
      "Subtitling per 10 minutes (Bangla/English)",
      "৳3,000"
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
