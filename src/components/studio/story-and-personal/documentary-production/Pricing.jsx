'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Documentary Production Rates in Bangladesh",
  "pricingIntro": "Research-led impact storytelling: field shorts from ৳1,85,000, standard NGO and CSR documentaries at ৳3,60,000, feature and series work scoped from ৳7,80,000 with festival masters.",
  "tiers": [
    {
      "name": "Impact Short",
      "price": "৳1,85,000",
      "priceNote": "10 to 12 min",
      "tag": "CSR & Donor",
      "cta": "Book Impact Short",
      "description": "A focused field story: one location arc, character-led interviews and festival-capable finish for donor reporting.",
      "features": [
        "Pre-production research and character identification",
        "Up to 5 field days with self-sufficient crew",
        "HDR cinema capture with drone establishing shots",
        "Ethical consent protocols and dialect translation",
        "Teaser trailer plus 3 social character cutdowns",
        "Bangla/English subtitles, 3 to 5 week delivery"
      ]
    },
    {
      "name": "Standard Documentary",
      "price": "৳3,60,000",
      "priceNote": "15 to 25 min",
      "tag": "Most Popular",
      "cta": "Book Standard Documentary",
      "popular": true,
      "description": "The development-sector standard: multi-location narrative with archival research and international-version masters.",
      "features": [
        "Multi-district fieldwork with fixer coordination",
        "Archival research, licensing and restoration handling",
        "Original score direction and full sound design",
        "Stakeholder review structure for institutional clients",
        "Festival DCP plus broadcast and web masters",
        "Impact measurement cutdowns for campaigns"
      ]
    },
    {
      "name": "Feature & Series",
      "price": "৳7,80,000+",
      "priceNote": "scoped quote",
      "tag": "Festival & Broadcast",
      "cta": "Request Feature & Series",
      "description": "Long-form ambition: extended production windows, multi-season arcs and distribution-grade finishing.",
      "features": [
        "Extended research, treatment and script development",
        "Multi-phase shooting across seasons if needed",
        "International co-production paperwork support",
        "Colour pipeline with cinema-gamut finishing",
        "Trailer, poster stills and press-kit assets",
        "Festival submission strategy and premiere planning"
      ]
    }
  ],
  "priceFactors": [
    "Research depth, treatment and character scouting",
    "Field days, districts and fixer coordination",
    "Archival licensing and restoration volume",
    "Original score, sound design and translation",
    "Version stack: DCP, broadcast, web and social cuts",
    "Review rounds across programme and country offices"
  ],
  "marketNote": "Bangladesh documentary and corporate-AV budgets run ৳1,50,000 for capability showcases, ৳2,00,000 for welfare films, ৳2,50,000 for compliance tours and ৳3,50,000 to 6,00,000 for sustainability documentaries (Libanza 2026 RMG/NGO benchmarks). International fixer-supported productions bill USD 2,000 to 8,000 for logistics alone. Our tiers reflect full production, not fixer-only, with ethical protocols and translation that donor audiences require.",
  "costRows": [
    [
      "Impact short, single-arc field story (10 to 12 min)",
      "৳1,85,000"
    ],
    [
      "Standard documentary, multi-location (15 to 25 min)",
      "৳3,60,000"
    ],
    [
      "Feature / series production",
      "৳7,80,000+"
    ],
    [
      "Archival licensing and restoration",
      "quoted per asset"
    ],
    [
      "Additional language versioning",
      "৳25,000 to 45,000"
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
