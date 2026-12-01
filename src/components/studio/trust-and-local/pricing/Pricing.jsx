'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Master Rate Card: Dhaka 2026",
  "pricingIntro": "The complete FrameCipher rate framework in one table: hourly hire from ৳2,000, sessions from ৳7,500, signature productions ৳45,000 to 1,85,000, flagship campaigns scoped past ৳5,00,000. VAT-compliant invoices; 50% advance confirms booking.",
  "tiers": [
    {
      "name": "Hourly & Session Hire",
      "price": "৳2,000 to 4,500/hr",
      "priceNote": "facility rates",
      "tag": "Studios & Booths",
      "cta": "Book Hourly Hire",
      "description": "Room, operated and booth hire by the hour: the fastest way to compare our facility costs with any Dhaka studio.",
      "features": [
        "Studio room-only with own gear: ৳2,000/hr (min 2h)",
        "Operated with camera + crew: ৳2,500/hr (min 2h)",
        "Podcast Gold/Platinum bands: ৳2,500 to 4,500/hr",
        "Vocal booth + engineer: ৳1,500/hr",
        "Half-day blocks ৳12,000 to 14,000; full days ৳22,000 to 25,000",
        "Weekend and overnight at standard rates"
      ]
    },
    {
      "name": "Signature Productions",
      "price": "৳45,000 to 1,85,000",
      "priceNote": "fixed scopes",
      "tag": "Most Popular",
      "cta": "Scope a Signature Production",
      "popular": true,
      "description": "The professional middle where most Dhaka brands buy: profile films, OVCs, wedding narratives, catalogue banks.",
      "features": [
        "Company profile: studio + b-roll ৳95,000",
        "Digital OVC with cutdowns ৳88,000",
        "Two-event wedding story ৳68,000",
        "Luxury property + drone ৳65,000",
        "Batch-20 social bank ৳62,000",
        "All with 2 revision rounds, itemised quotes"
      ]
    },
    {
      "name": "Flagship & Campaign",
      "price": "৳2,60,000+",
      "priceNote": "scoped quotes",
      "tag": "Enterprise Scale",
      "cta": "Scope a Flagship Campaign",
      "description": "Multi-film, multi-day and broadcast scopes: TVCs, campaigns, documentaries and summit coverage.",
      "features": [
        "Broadcast TVC from ৳3,60,000; campaigns ৳12,50,000+",
        "Enterprise AV suites from ৳2,60,000",
        "Documentaries ৳1,85,000 to 7,80,000+ by scope",
        "Multi-day summits from ৳1,25,000",
        "Dedicated producers, priority lanes, archives",
        "48-hour written quotes from completed briefs"
      ]
    }
  ],
  "priceFactors": [
    "Hours and crew: room-only versus operated sessions",
    "Shoot days, locations and specialty optics",
    "Scriptwriting, casting and creative direction",
    "Motion graphics, sound design and licensed music",
    "Deliverable count, ratios and subtitle languages",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Cross-checked July 2026: corporate profiles ৳30k to 80k (Brandtics) and AV ৳2.5L to 6L (Libanza); OVC from ৳80k to 1.5L, TVC ৳3.5L to 10L+; wedding ৳8k to 1.4L per event bands to ৳2.5L to 5L signature houses; podcast ৳2.5k to 4.5k/hr; product ৳1k to 1.5k/unit; rental ৳1k to 3k/hr; editing ৳500 to 25k by complexity; VO ৳3k to 5k short reads. Our card sits at the equipped middle of every band: never the cheapest quote in Dhaka, always itemised so you can see what the cheaper quote omitted.",
  "costRows": [
    [
      "Studio hire: room-only / operated",
      "৳2,000 / ৳2,500 per hour"
    ],
    [
      "Podcast session: audio / 4K video / full",
      "৳8,000 / ৳18,000 / ৳35,000"
    ],
    [
      "Catalogue photography",
      "৳1,500 per product"
    ],
    [
      "Signature productions band",
      "৳45,000 to 1,85,000"
    ],
    [
      "Flagship campaigns",
      "৳2,60,000 to 12,50,000+"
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
