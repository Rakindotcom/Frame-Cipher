'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Product Photography Rates in Dhaka",
  "pricingIntro": "Marketplace-ready stills with honest per-product math: catalogue sets at ৳1,500 per product, half-day studio banks around 10 products at ৳14,000, lifestyle and model days from ৳34,000.",
  "tiers": [
    {
      "name": "Catalogue Five",
      "price": "৳7,500",
      "priceNote": "5 products",
      "tag": "৳1,500 / product",
      "cta": "Book Catalogue Five",
      "description": "Daraz/Shopify-ready catalogue: pure-white sets, 3 retouched angles per product, marketplace-ratio exports.",
      "features": [
        "5 products, 3 retouched photos each (15 images)",
        "Pure-white RGB 255 compliant backgrounds",
        "Reflection and glare control for tricky materials",
        "Dust cleanup, colour correction, background clipping",
        "Square and vertical ad-format exports",
        "Extra products at ৳1,500, extra angles ৳300"
      ]
    },
    {
      "name": "Half-Day Bank",
      "price": "৳14,000",
      "priceNote": "approx 10 products",
      "tag": "Most Popular",
      "cta": "Book Half-Day Bank",
      "popular": true,
      "description": "Volume catalogue day: around 10 products with styling, macro detail and transparent PNG cuts.",
      "features": [
        "4-hour studio block with crew and tabletop styling",
        "Approx 10 products, 3 retouched photos each",
        "Macro texture and label detail shots",
        "Transparent-background PNG cuts included",
        "360° multi-angle coverage sets",
        "Raw handover same day, retouched in 3 to 4 days"
      ]
    },
    {
      "name": "Lifestyle + Model Day",
      "price": "৳34,000",
      "priceNote": "full day",
      "tag": "Campaign Visuals",
      "cta": "Book Lifestyle + Model Day",
      "description": "Advertising-grade storytelling: styled scenes, hand/face models, campaign stills plus product reels.",
      "features": [
        "Full-day styled tabletop and lifestyle scenes",
        "Hand/face model direction for cosmetics and gadgets",
        "Creative direction matching campaign identity",
        "Campaign hero stills plus social ad formats",
        "Short product reel add-on available",
        "Priority retouching lane for launch deadlines"
      ]
    }
  ],
  "priceFactors": [
    "Number of products and angles per product",
    "White-background catalogue versus styled lifestyle scenes",
    "Models, props and location-level art direction",
    "Macro, jewellery and reflective-material labour",
    "Retouching depth and transparent PNG cutouts",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Dhaka product photography runs ৳1,000 to 1,500 per product (3 retouched photos, minimum 5) at Black Box, ৳3,000 per-product / ৳6,000 indoor / ৳12,000 outdoor packages at Studio89, and ৳8,000 to 14,000 half-day room rates, with full days at ৳14,000 to 25,000. Macro, jewellery and reflective materials command premiums for reflection-control labour. Our ৳1,500/product catalogue tier matches the honest market middle with retouching genuinely included.",
  "costRows": [
    [
      "Catalogue set: 5 products × 3 retouched photos",
      "৳7,500"
    ],
    [
      "Half-day bank: ~10 products, crew + styling",
      "৳14,000"
    ],
    [
      "Lifestyle + model campaign day",
      "৳34,000"
    ],
    [
      "Extra retouched angle",
      "৳300"
    ],
    [
      "Product reel add-on per product",
      "৳2,500"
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
