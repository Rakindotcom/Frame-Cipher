'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Video Marketing Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Creative wired to acquisition: funnel starter at ৳55,000, growth sprint at ৳1,25,000, always-on creative retainer from ৳2,40,000 per month with managed testing.",
  "tiers": [
    {
      "name": "Funnel Starter",
      "price": "৳55,000",
      "priceNote": "one-time",
      "tag": "Awareness → Conversion",
      "cta": "Book Funnel Starter",
      "description": "A minimum viable video funnel: one awareness film, one explainer and one conversion ad with distribution map.",
      "features": [
        "Audience research and search-query content roadmap",
        "3-video funnel set (awareness, consideration, conversion)",
        "CTR-engineered scripting with 3 hook variants",
        "YouTube SEO: titles, descriptions, chapters, thumbnails",
        "Meta + YouTube distribution and placement guide",
        "Launch metrics review call at day 30"
      ]
    },
    {
      "name": "Growth Sprint",
      "price": "৳1,25,000",
      "priceNote": "per sprint",
      "tag": "Most Popular",
      "cta": "Book Growth Sprint",
      "popular": true,
      "description": "A 30-day creative testing sprint: 8 assets, weekly hook rotation and spend-backed winners for scaling.",
      "features": [
        "8-asset creative library across funnel stages",
        "Weekly hook rotation driven by thumb-stop data",
        "A/B creative matrix with kill/scale rules",
        "Landing-page video embeds with CRO notes",
        "Retargeting sequences (viewers → leads → buyers)",
        "End-of-sprint scaling playbook for your media team"
      ]
    },
    {
      "name": "Always-On Engine",
      "price": "৳2,40,000",
      "priceNote": "per month",
      "tag": "Retainer",
      "cta": "Request Always-On Engine",
      "description": "Monthly creative supply for scaling accounts: studio days, edit lane and strategist embedded with your team.",
      "features": [
        "2 dedicated studio shoot days per month",
        "12+ finished assets monthly (masters + cutdowns)",
        "Embedded strategist in your media buying loop",
        "Competitor creative monitoring and response briefs",
        "Quarterly funnel rebuild from performance data",
        "Priority turnaround on reactive and seasonal briefs"
      ]
    }
  ],
  "priceFactors": [
    "Number of funnel stages and assets",
    "Number of hook variants and A/B tests",
    "Landing-page embeds and CRO notes",
    "Retargeting sequences and versioning",
    "YouTube SEO packaging per video",
    "Turnaround: 48 to 72 hour express adds 30%"
  ],
  "marketNote": "Dhaka retainers for single-platform social or paid-ads management start around ৳45,000 per month, with full multi-channel engagements at ৳1,20,000 or more per month. Content production retainers for editing alone typically run ৳15,000 to 60,000 per month. Our ৳2,40,000 engine tier reflects the full stack: strategy, studio, crew and edit: for accounts where creative volume is the growth constraint.",
  "costRows": [
    [
      "Funnel starter: 3-video set + distribution map",
      "৳55,000"
    ],
    [
      "Growth sprint: 8 assets + 30-day testing",
      "৳1,25,000"
    ],
    [
      "Always-on engine retainer",
      "৳2,40,000/mo"
    ],
    [
      "YouTube SEO packaging per video",
      "৳8,000 to 12,000"
    ],
    [
      "Landing-page video CRO notes",
      "included in sprint+"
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
