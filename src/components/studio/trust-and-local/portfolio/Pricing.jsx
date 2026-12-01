'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Project Bands in Our Portfolio",
  "pricingIntro": "Every portfolio piece maps to a real budget band: starter productions ৳25,000 to 80,000, signature work ৳1,00,000 to 3,00,000, flagship campaigns above ৳5,00,000. Ask for the band behind any reel.",
  "tiers": [
    {
      "name": "Starter Productions",
      "price": "৳25,000 to 80,000",
      "priceNote": "band reference",
      "tag": "Interviews & Shorts",
      "cta": "Replicate a Starter Project",
      "description": "Studio interviews, batch shorts, catalogue shoots and event teasers, the efficient end of the portfolio.",
      "features": [
        "Single-session studio recordings and interviews",
        "Batch vertical packs and catalogue banks",
        "Half-day event coverage with 24h teasers",
        "Portfolio pieces tagged with scope and crew",
        "Reference contacts available on request",
        "Fastest to replicate: 3 to 7 day turnarounds"
      ]
    },
    {
      "name": "Signature Work",
      "price": "৳1,00,000 to 3,00,000",
      "priceNote": "band reference",
      "tag": "Most Requested",
      "cta": "Replicate a Signature Project",
      "popular": true,
      "description": "Company profiles, OVCs, documentaries and wedding narratives, where concept and craft visibly compound.",
      "features": [
        "Multi-day productions with creative direction",
        "Before/after grading reels on request",
        "Retention and ROAS case metrics where shared",
        "Industry-matched private showreels via WhatsApp",
        "Crew sheets showing exact roles deployed",
        "Replication timelines quoted per reference"
      ]
    },
    {
      "name": "Flagship Campaigns",
      "price": "৳5,00,000+",
      "priceNote": "band reference",
      "tag": "National Scale",
      "cta": "Scope a Flagship Campaign",
      "description": "TVCs, multi-film campaigns and feature documentaries, the productions that anchor categories.",
      "features": [
        "Broadcast and festival-grade finishing pipelines",
        "Casting, art direction and location portfolios",
        "Media-plan context: where assets ran and why",
        "Full case studies with metrics and testimonials",
        "Executive reference calls for enterprise buyers",
        "Co-production and white-label agency options"
      ]
    }
  ],
  "priceFactors": [
    "Shoot days, locations and crew size on the reference",
    "Creative direction, casting and art department weight",
    "Motion graphics, sound design and licensed music",
    "Number of deliverables and aspect-ratio versions",
    "Talent, wardrobe and location permissions",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Dhaka portfolios rarely disclose budgets, forcing buyers to guess whether a reel cost ৳30,000 or ৳3,00,000. We tag every case with its band: starter (৳25k to 80k), signature (৳1L to 3L), flagship (৳5L+), so expectations calibrate before the first call. Always judge studios on full films in your industry, not trailers; ask for grading before/afters and, where relevant, performance metrics rather than view counts alone.",
  "costRows": [
    [
      "Starter-band productions",
      "৳25,000 to 80,000"
    ],
    [
      "Signature-band productions",
      "৳1,00,000 to 3,00,000"
    ],
    [
      "Flagship-band campaigns",
      "৳5,00,000+"
    ],
    [
      "Private curated showreel",
      "free on request"
    ],
    [
      "Studio walkthrough verification visit",
      "free by appointment"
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
