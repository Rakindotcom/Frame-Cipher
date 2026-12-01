'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Property Videography Rates in Dhaka",
  "pricingIntro": "Cinematic tours that sell space: apartment walkthroughs at ৳28,000, luxury villa films with drone at ৳65,000, commercial tower showcases from ৳1,30,000 with agent hosting options.",
  "tiers": [
    {
      "name": "Apartment Tour",
      "price": "৳28,000",
      "priceNote": "per property",
      "tag": "Listings That Move",
      "cta": "Book Apartment Tour",
      "description": "A polished 2 to 3 minute walkthrough with balanced interiors, gimbal flow and vertical reels for portals and social.",
      "features": [
        "Half-day on-site with ultra-wide cinema lenses",
        "Motorised gimbal walkthrough mimicking real visits",
        "Window-balancing exposure (no blown-out skies)",
        "Vertical 9:16 reels for Facebook and Instagram ads",
        "Architectural still captures for listings",
        "Delivery in 3 to 4 business days"
      ]
    },
    {
      "name": "Luxury Villa + Drone",
      "price": "৳65,000",
      "priceNote": "per property",
      "tag": "Most Popular",
      "cta": "Book Luxury Villa + Drone",
      "popular": true,
      "description": "High-end presentation: host-led tour, aerial neighbourhood context and twilight-grade luxury finishing.",
      "features": [
        "Full-day shoot with host/agent presentation direction",
        "Licensed drone aerials of property and neighbourhood",
        "Interior lighting balancing with practical accents",
        "Luxury fittings callouts: materials, smart features",
        "Cinematic grade with day-to-dusk colour timing",
        "Teaser, full tour and vertical ads set"
      ]
    },
    {
      "name": "Commercial Tower",
      "price": "৳1,30,000",
      "priceNote": "per project",
      "tag": "Developers & REITs",
      "cta": "Request Commercial Tower",
      "description": "Developer-grade showcase: multi-unit coverage, amenity films and investor-ready architectural narrative.",
      "features": [
        "Multi-day coverage: units, amenities, surroundings",
        "Scripted architectural narrative with graphics",
        "Tenant and buyer testimonial integration",
        "Day, dusk and night exterior sequences",
        "Sales-gallery loop and agent briefing versions",
        "Stills library for brochures and hoardings"
      ]
    }
  ],
  "priceFactors": [
    "Property size, units and shoot days on-site",
    "Host or agent presentation direction",
    "Drone aerials, permissions and dusk sequences",
    "Lighting design for interiors and luxury fittings",
    "Deliverable count: tours, reels, stills and loops",
    "Turnaround: 48-hour listing lane adds 25%"
  ],
  "marketNote": "Dhaka property marketing typically separates interior walkthroughs (৳25,000 to 40,000), drone aerial slots (৳25,000 standalone, or ৳40,000 to 80,000 as part of larger shoots; dedicated drone days from ৳1,50,000) and luxury presentation films that double those bands with hosting and grading. Our ৳28,000 apartment tier exists because gimbal-and-grade walkthroughs: without drone or host: cover most resale and rental listings completely.",
  "costRows": [
    [
      "Apartment walkthrough + vertical reels",
      "৳28,000"
    ],
    [
      "Luxury villa with host + drone aerials",
      "৳65,000"
    ],
    [
      "Commercial tower multi-day showcase",
      "৳1,30,000"
    ],
    [
      "Standalone drone aerial slot",
      "৳25,000"
    ],
    [
      "Urgent 48-hour listing delivery",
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
