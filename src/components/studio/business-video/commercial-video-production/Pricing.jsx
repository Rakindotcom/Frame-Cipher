'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Commercial Video Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "From high-converting digital OVCs at ৳88,000 to broadcast-ready TVCs from ৳3,60,000 and national campaigns above ৳12,50,000. Every tier includes multi-ratio cutdowns for TV, YouTube and paid social.",
  "tiers": [
    {
      "name": "Digital OVC",
      "price": "৳88,000",
      "priceNote": "per commercial",
      "tag": "Meta · YouTube · TikTok",
      "cta": "Book Digital OVC",
      "description": "Performance-built online commercial: hook-first scripting, studio tabletop or lifestyle staging, paid-ad cutdown set.",
      "features": [
        "Hook-first concept and storyboard for 3-second retention",
        "Half-day studio shoot with commercial lighting design",
        "Licensed music, sound design and kinetic typography",
        "15s, 30s and 60s cutdowns plus 9:16 verticals",
        "EBU R128 loudness-ready audio masters",
        "A/B hook variants (3 opening alternatives) included"
      ]
    },
    {
      "name": "Broadcast TVC",
      "price": "৳3,60,000",
      "priceNote": "per commercial",
      "tag": "Most Popular",
      "cta": "Book Broadcast TVC",
      "popular": true,
      "description": "Television-compliant commercial: casting, styling, art direction and broadcast mastering for national channels.",
      "features": [
        "Full casting, wardrobe and on-set makeup artistry",
        "Cinema crew with art direction and set design",
        "High-speed and macro optics for product beauty shots",
        "Broadcast-spec ProRes master, channel-compliant loudness",
        "30s hero plus 15s and 10s reminder versions",
        "Bangla VO recording session in our vocal booth"
      ]
    },
    {
      "name": "National Campaign",
      "price": "৳12,50,000+",
      "priceNote": "scoped quote",
      "tag": "Multi-Film",
      "cta": "Request National Campaign",
      "description": "Multi-film campaign universe: hero TVC, OVC series, retail cutdowns and stills, all under one art direction across everything.",
      "features": [
        "Campaign creative platform and multi-script development",
        "Multi-day production with specialty rigs and locations",
        "Celebrity or influencer talent negotiation support",
        "Full funnel asset library: 10+ platform cutdowns",
        "Stills, key visuals and retail adaptation masters",
        "Media-agency liaison for broadcast traffic and specs"
      ]
    }
  ],
  "priceFactors": [
    "Casting, wardrobe and makeup artistry",
    "Art direction, set design and specialty optics",
    "Number of shoot days and locations",
    "Number of cutdowns, hooks and aspect ratios",
    "Motion graphics, sound design and licensed music",
    "Turnaround: 48 to 72 hour express adds 30%"
  ],
  "marketNote": "Bangladesh TVC production starts at ৳3,50,000 and runs past ৳10,00,000 before airtime, while lean social-first OVCs run ৳60,000 to 2,50,000 and shoot-based OVCs from ৳1,50,000 (Libanza 2026 guides). Premium story-driven OVCs reach ৳8,00,000 to 25,00,000. Our ৳88,000 OVC tier targets the proven middle: real shoot, real grade, engineered for ROAS.",
  "costRows": [
    [
      "Digital OVC with 15s/30s/60s + verticals",
      "৳88,000"
    ],
    [
      "Broadcast TVC with casting + styling",
      "৳3,60,000"
    ],
    [
      "National multi-film campaign",
      "৳12,50,000+"
    ],
    [
      "Celebrity/influencer talent handling",
      "৳50,000 to 2,00,000"
    ],
    [
      "Additional language VO + versioning",
      "৳18,000 to 30,000"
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
