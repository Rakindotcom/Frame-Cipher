'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Wedding Videography Rates in Dhaka",
  "pricingIntro": "Narrative wedding films, not static stage recordings: single-event cinema at ৳32,000, two-event stories at ৳68,000, signature multi-day celebrations at ৳1,45,000 with teaser in 7 days.",
  "tiers": [
    {
      "name": "Single Event Cinema",
      "price": "৳32,000",
      "priceNote": "per event",
      "tag": "Holud / Wedding / Reception",
      "cta": "Book Single Event Cinema",
      "description": "One function filmed cinematically: candid coverage, highlight film and social teaser with feature-grade colour.",
      "features": [
        "Up to 6 hours with lead cinematographer + assistant",
        "3 to 5 minute cinematic highlight film",
        "60-second Instagram teaser within 7 days",
        "Full ceremony documentary edit included",
        "Licensed emotional score, studio sound master",
        "Feature-film colour grade, 4K delivery ready"
      ]
    },
    {
      "name": "Two-Event Story",
      "price": "৳68,000",
      "priceNote": "two events",
      "tag": "Most Popular",
      "cta": "Book Two-Event Story",
      "popular": true,
      "description": "Holud plus wedding (or wedding plus reception) woven into one narrative with couple-session portraits.",
      "features": [
        "Two full functions with consistent creative team",
        "Pre-event couple portrait session included",
        "Unified narrative edit across both events",
        "Teaser + highlight + full ceremony films",
        "Family interview snippets woven into story",
        "Priority edit lane, heirloom USB presentation box"
      ]
    },
    {
      "name": "Signature Celebration",
      "price": "৳1,45,000",
      "priceNote": "3 to 4 events",
      "tag": "Multi-Day Heirloom",
      "cta": "Request Signature Celebration",
      "description": "The complete celebration: Holud, wedding, reception with multi-cinematographer coverage and premiere edit.",
      "features": [
        "3 to 4 functions, 2 cinematographers throughout",
        "Drone aerials of venue and baraat (where permitted)",
        "Same-week teaser, 3 to 4 week heirloom premiere",
        "Parents’ story chapter with legacy interview",
        "Premium grade + custom score direction",
        "Private screening link for family before release"
      ]
    }
  ],
  "priceFactors": [
    "Number of functions and hours per event",
    "Cinematographer count and consistent team",
    "Couple portrait session and interview chapters",
    "Drone aerials, permissions and 4K delivery",
    "Score licensing and premium grade direction",
    "Teaser speed and premiere edit lane"
  ],
  "marketNote": "Dhaka wedding videography spans ৳8,000 to 25,000 per event for single-operator coverage, ৳30,000 to 60,000 for standard two-crew cinematic packages, ৳1,00,000 to 1,40,000 for premium multi-crew productions and ৳2,50,000 to 5,00,000 for signature storytelling houses (Chitrogolpo, weddingpixbd, BD Event Management 2025 to 26). Drone adds ~৳25,000 and 4K delivery ~৳15,000 to 25,000 market-wide. Our bands sit at the cinematic middle: narrative craft without signature-house premiums.",
  "costRows": [
    [
      "Single-event cinematic film + teaser",
      "৳32,000"
    ],
    [
      "Two-event narrative + couple session",
      "৳68,000"
    ],
    [
      "Signature 3 to 4 event celebration",
      "৳1,45,000"
    ],
    [
      "Drone aerial add-on (permission liaised)",
      "৳25,000"
    ],
    [
      "4K master delivery add-on",
      "৳15,000"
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
