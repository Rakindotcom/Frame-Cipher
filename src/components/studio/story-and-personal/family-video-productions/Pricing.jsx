'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Family & Legacy Film Rates in Dhaka",
  "pricingIntro": "Heirloom storytelling with patience built in: milestone films at ৳35,000, generational legacy documentaries at ৳75,000, full heritage archives with restoration from ৳1,40,000.",
  "tiers": [
    {
      "name": "Milestone Film",
      "price": "৳35,000",
      "priceNote": "per film",
      "tag": "Anniversaries & Birthdays",
      "cta": "Book Milestone Film",
      "description": "Golden anniversaries and milestone birthdays: gentle interviews, event coverage and photo weaving in one keepsake.",
      "features": [
        "Pre-interview family story consultation",
        "Half-day gentle interview session, home or studio",
        "Anniversary/birthday event coverage included",
        "Up to 30 photographs scanned and restored",
        "15-minute keepsake film with licensed score",
        "Engraved USB box + private cloud archive"
      ]
    },
    {
      "name": "Legacy Documentary",
      "price": "৳75,000",
      "priceNote": "per film",
      "tag": "Most Popular",
      "cta": "Book Legacy Documentary",
      "popular": true,
      "description": "An elder’s life story told properly: multi-session interviews, archive restoration and chaptered documentary edit.",
      "features": [
        "2 to 3 unhurried interview sessions at elder’s pace",
        "Up to 100 photographs, VHS and document digitisation",
        "Family-tree graphics and chapter structuring",
        "Colour restoration of faded vintage photographs",
        "25 to 35 minute documentary with trailer cut",
        "Heirloom box set with copies for siblings"
      ]
    },
    {
      "name": "Heritage Archive",
      "price": "৳1,40,000",
      "priceNote": "per project",
      "tag": "Multi-Generation",
      "cta": "Request Heritage Archive",
      "description": "The complete family record: several elders, business history, properties and a searchable digital vault.",
      "features": [
        "Up to 5 family members interviewed on camera",
        "Business and property history chapters",
        "Unlimited photograph restoration within project",
        "Bilingual narration (Bangla/English) options",
        "Feature-length master plus chaptered viewing cuts",
        "Searchable digital vault with 5-year access"
      ]
    }
  ],
  "priceFactors": [
    "Number of interview sessions and family members",
    "Photograph, VHS and document restoration volume",
    "Home vs studio sessions and event coverage",
    "Family-tree graphics and chapter structuring",
    "Bilingual narration and trailer versions",
    "USB box sets and vault access length"
  ],
  "marketNote": "Bespoke biography and anniversary filmmaking in Dhaka is quoted per scope rather than per hour, with single-session interview edits starting near ৳25,000 to 35,000 and multi-session archive projects reaching ৳1,00,000 to 1,50,000 once restoration volume grows. The cost driver is never the camera: it is interview patience and restoration hours. Our tiers price those honestly: unhurried sessions and real restoration labour, not rushed single-visit edits.",
  "costRows": [
    [
      "Milestone film: interview + event + 30 photos",
      "৳35,000"
    ],
    [
      "Legacy documentary: multi-session + 100 restorations",
      "৳75,000"
    ],
    [
      "Heritage archive: 5 members + vault",
      "৳1,40,000"
    ],
    [
      "Extra photograph restoration batch (50)",
      "৳8,000"
    ],
    [
      "Additional heirloom USB box set",
      "৳3,500"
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
