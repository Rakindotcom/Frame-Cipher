'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Video Editing Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Fixed-scope editing with grade, sound, cutdowns and captions itemised in writing. External footage welcome via SSD or cloud.",
  "tiers": [
    {
      "name": "Shorts Pack ×5",
      "price": "৳9,500",
      "priceNote": "5 verticals",
      "tag": "Reels & Shorts",
      "cta": "Book Shorts Pack ×5",
      "description": "Five high-retention verticals from your footage or our studio captures: captions, SFX and trend pacing.",
      "features": [
        "Jump-cut pacing with zoom punches and B-roll",
        "Kinetic captions in Bangla or English + SRT",
        "Sound-effect design and licensed music beds",
        "Hook-first restructuring of weak openings",
        "Cover frames sized per platform",
        "48-hour delivery available on request"
      ]
    },
    {
      "name": "Creator Edit",
      "price": "৳22,000",
      "priceNote": "up to 15 min",
      "tag": "Most Popular",
      "cta": "Book Creator Edit",
      "popular": true,
      "description": "YouTube and commercial edits with narrative flow: multi-cam sync, graphics, grade and search-ready packaging.",
      "features": [
        "Multi-camera and audio-track synchronisation",
        "Retention pacing with graphics and callouts",
        "Cinematic colour grade + dialogue mastering",
        "Intro/outro, lower thirds, animated titles",
        "2 vertical cutdowns extracted per edit",
        "Thumbnail concept + 2 revision rounds"
      ]
    },
    {
      "name": "Studio Suite",
      "price": "৳48,000",
      "priceNote": "up to 30 min",
      "tag": "Commercial & Course",
      "cta": "Book Studio Suite",
      "description": "Commercial and course finishing: long-form assembly, chaptering, motion package and full version stack.",
      "features": [
        "Long-form assembly with chapter architecture",
        "Full motion-graphics and data-visualisation package",
        "Advanced cleanup: reverb, hiss, exposure rescue",
        "Multi-ratio masters plus audiogram versions",
        "Course-lesson splitting with metadata sheets",
        "Priority lane with dedicated editor"
      ]
    }
  ],
  "priceFactors": [
    "Total runtime and volume of raw footage to ingest",
    "Multi-camera sync, LOG rescue and audio repair needed",
    "Motion graphics, captions and thumbnail packaging",
    "Number of cutdowns, aspect ratios and subtitle languages",
    "Revision rounds beyond the included structured cycles",
    "Turnaround: 48 to 72 hour priority adds 30%"
  ],
  "marketNote": "Dhaka editing rates run ৳500 to 2,000 per captioned short, ৳1,500 to 5,000 for simple 8 to 15 minute YouTube edits, ৳5,000 to 15,000 with heavy graphics, ৳5,000 to 25,000 for corporate highlights and ৳15,000 to 60,000 monthly for weekly output (Nexteix 2026; paikaribaba from ৳800/video). Per-minute benchmarks span ৳500 basic to ৳10,000+ commercial. Our tiers bundle the extras: grade, sound, cutdowns: that itemised freelancers add later.",
  "costRows": [
    [
      "Shorts pack: 5 captioned verticals",
      "৳9,500"
    ],
    [
      "Creator edit: up to 15 min + 2 cutdowns",
      "৳22,000"
    ],
    [
      "Studio suite: up to 30 min + motion package",
      "৳48,000"
    ],
    [
      "Monthly weekly-output retainer",
      "৳35,000 to 60,000"
    ],
    [
      "24-hour express edit lane",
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
