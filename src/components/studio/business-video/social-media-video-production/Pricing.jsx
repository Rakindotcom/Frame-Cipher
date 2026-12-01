'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Social Video Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Batch-recorded vertical content: 10 finished Reels at ৳32,000, 20-clip packs at ৳62,000, monthly content engines from ৳1,15,000. One half-day session banks weeks of posting.",
  "tiers": [
    {
      "name": "Batch-10 Pack",
      "price": "৳32,000",
      "priceNote": "per session",
      "tag": "Half-Day Bank",
      "cta": "Book Batch-10 Pack",
      "description": "Record 10 scripted verticals in one 4-hour studio visit: 4K vertical, kinetic captions, trending sound design.",
      "features": [
        "4-hour studio session with vertical-composed 4K rig",
        "Pre-shoot hook review for all 10 scripts",
        "Kinetic Bangla/English captions on every clip",
        "Viral SFX, transitions and licensed music beds",
        "Cover frames and posting-order recommendation",
        "Delivery in 3 to 5 days with SRT caption files"
      ]
    },
    {
      "name": "Batch-20 Pack",
      "price": "৳62,000",
      "priceNote": "per session",
      "tag": "Most Popular",
      "cta": "Book Batch-20 Pack",
      "popular": true,
      "description": "A full-day content bank: 20 verticals with B-roll overlays, styling changes and a month of posting calendar.",
      "features": [
        "Full-day session: up to 20 finished 15 to 60s clips",
        "Mid-session styling and backdrop change",
        "B-roll overlays and product insert shots",
        "3 hook variants on your 2 priority topics",
        "30-day posting calendar with caption drafts",
        "Priority edit lane, delivery in 5 to 7 days"
      ]
    },
    {
      "name": "Monthly Engine",
      "price": "৳1,15,000",
      "priceNote": "per month",
      "tag": "Always Posting",
      "cta": "Request Monthly Engine",
      "description": "Never stare at an empty calendar: monthly shoot day, 30+ clips, trend response and performance review.",
      "features": [
        "Monthly studio day + one trend-response pickup slot",
        "30+ finished verticals with captions and covers",
        "Trend-jacking scripts written for your niche",
        "Monthly analytics review: keep, kill, double-down",
        "Community-comment reply clips for engagement",
        "Pause-or-cancel flexibility, no lock-in quarter"
      ]
    }
  ],
  "priceFactors": [
    "Number of clips per batch session",
    "Styling changes and backdrop swaps",
    "B-roll overlays and product insert shots",
    "Hook variants on priority topics",
    "Posting calendar and caption drafts",
    "Turnaround: 48-hour rush lane adds 25%"
  ],
  "marketNote": "Freelance reel editing in Dhaka runs ৳500 to 2,000 per short, while agency monthly content packages span ৳15,000 to 60,000. Shoot-based social ads from studios start at ৳1,50,000, and one planned shoot day typically yields 8 to 20 assets. Batch studio recording compresses the expensive part: shoot time, so per-clip cost falls 40 to 60% versus filming each reel separately.",
  "costRows": [
    [
      "Batch-10: half-day record + edited captioned clips",
      "৳32,000"
    ],
    [
      "Batch-20: full-day bank + posting calendar",
      "৳62,000"
    ],
    [
      "Monthly engine: 30+ clips + trend response",
      "৳1,15,000/mo"
    ],
    [
      "Extra hook variant per priority topic",
      "৳3,500"
    ],
    [
      "Rush 48-hour edit lane",
      "+25%"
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
