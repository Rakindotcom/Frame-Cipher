'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Promotional Video Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "High-energy launch and offer videos from ৳28,000, full campaign packs at ৳58,000, seasonal blitz coverage at ৳1,25,000. Express 48-hour delivery available for flash sales.",
  "tiers": [
    {
      "name": "Launch Cut",
      "price": "৳28,000",
      "priceNote": "per video",
      "tag": "Single Offer",
      "cta": "Book Launch Cut",
      "description": "One punchy 30 to 60 second promo: hook, product demo, kinetic price tag and hard call to action.",
      "features": [
        "Direct-response script structure (hook, demo, offer, CTA)",
        "Half-day studio product staging with gel lighting",
        "Kinetic price and offer typography animation",
        "Licensed upbeat track with risers and impact SFX",
        "Master plus 9:16 story cutdown with captions",
        "48-hour express lane available for flash sales"
      ]
    },
    {
      "name": "Campaign Pack",
      "price": "৳58,000",
      "priceNote": "per campaign",
      "tag": "Most Popular",
      "cta": "Book Campaign Pack",
      "popular": true,
      "description": "A coordinated promo set: hero video, two hook variants and teaser cuts sized for every feed.",
      "features": [
        "Hero 60s promo + 2 alternative-hook versions",
        "15s teaser and 6s bumper for retargeting",
        "Talent or presenter direction with teleprompter",
        "Animated offer badges in Bangla and English",
        "Platform pack: 16:9, 1:1, 9:16 with safe zones",
        "Thumbnail frames and ad-copy headline suggestions"
      ]
    },
    {
      "name": "Seasonal Blitz",
      "price": "৳1,25,000",
      "priceNote": "per season",
      "tag": "Eid · Puja · 11.11",
      "cta": "Book Seasonal Blitz",
      "description": "Full seasonal coverage: multi-product promos, daily story drops and retail-screen versions for the peak rush.",
      "features": [
        "Up to 4 product promos under one seasonal art direction",
        "Daily story-format drops for the campaign flight",
        "In-store and retail screen versions (landscape/portrait)",
        "Showroom or outlet field-shoot day included",
        "Priority edit lane with same-week turnarounds",
        "Performance review call to feed winning hooks back"
      ]
    }
  ],
  "priceFactors": [
    "Number of hook variants and teaser cuts",
    "Presenter, talent or voiceover direction",
    "Animated offer badges in Bangla and English",
    "Number of aspect ratios and platform versions",
    "Showroom or outlet field-shoot day add-on",
    "Turnaround: 48-hour flash-sale express adds 25%"
  ],
  "marketNote": "Dhaka social promos from freelancers run ৳5,000 to 15,000 per clip, while agency-built conversion assets with strategy, grade and versioning sit at ৳80,000 to 1,50,000 per video. Short-form social content from studios runs ৳80,000 to 150,000 per video with cutdowns (Public Pulse 2026). The gap is creative engineering: hook testing, kinetic offer design and platform-native exports. Our ৳28,000 to 58,000 band exists to give SMEs agency-grade conversion craft without enterprise overhead.",
  "costRows": [
    [
      "Single launch promo (30 to 60s + story cut)",
      "৳28,000"
    ],
    [
      "Campaign pack: hero + 2 hooks + teasers",
      "৳58,000"
    ],
    [
      "Seasonal blitz: 4 promos + daily drops",
      "৳1,25,000"
    ],
    [
      "Showroom field-shoot day add-on",
      "৳18,000"
    ],
    [
      "48-hour flash-sale express delivery",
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
