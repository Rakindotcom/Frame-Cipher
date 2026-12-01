'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Event Videography Rates in Dhaka",
  "pricingIntro": "Conference and celebration coverage that moves fast: half-day crews from ৳25,000, full-day multi-camera at ৳48,000, multi-day summit coverage from ৳1,25,000 with 24-hour teaser delivery.",
  "tiers": [
    {
      "name": "Half-Day Cover",
      "price": "৳25,000",
      "priceNote": "up to 4 hours",
      "tag": "Launches & Panels",
      "cta": "Book Half-Day Cover",
      "description": "Agile single-crew coverage: keynote capture, audience energy and a social-ready highlight teaser.",
      "features": [
        "1 cinematographer + gimbal and monopod coverage",
        "Direct soundboard audio feed for clean speeches",
        "Keynote and panel full-length recordings",
        "60-second highlight teaser within 24 hours",
        "Candid networking and branding detail shots",
        "Ideal for launches, seminars and award evenings"
      ]
    },
    {
      "name": "Full-Day Crew",
      "price": "৳48,000",
      "priceNote": "up to 9 hours",
      "tag": "Most Popular",
      "cta": "Book Full-Day Crew",
      "popular": true,
      "description": "Two-camera conference coverage with photographer-grade stills discipline and cinematic aftermovie.",
      "features": [
        "2 videographers: locked stage + roaming audience",
        "Wireless lavaliers for VIPs plus board feed",
        "Exhibition booth and sponsor branding coverage",
        "2 to 4 minute cinematic aftermovie + 24h teaser",
        "Interview corner for delegate testimonials",
        "Drone slot coordination where venue permits"
      ]
    },
    {
      "name": "Multi-Day Summit",
      "price": "৳1,25,000+",
      "priceNote": "2 to 3 days",
      "tag": "Expos & Conferences",
      "cta": "Request Multi-Day Summit",
      "description": "Summit-scale documentation across halls and days, with daily social drops and a flagship recap film.",
      "features": [
        "3-person crew across parallel halls and sessions",
        "Daily 60-second social drops during the event",
        "Speaker interview series with branded backdrop",
        "Sponsor deliverable sets for post-event reporting",
        "Travel-ready crew for Cox’s Bazar, Sylhet, Chattogram",
        "Flagship 4-minute recap plus full session archive"
      ]
    }
  ],
  "priceFactors": [
    "Coverage hours and number of event days",
    "Crew size and camera count on the floor",
    "Venue recce, AV coordination and multi-hall feeds",
    "Drone slot, permissions and interview setups",
    "Teaser speed: 24-hour standard vs same-day edit",
    "Aftermovie length, grade and vertical cutdown count"
  ],
  "marketNote": "Dhaka event filming runs ৳20,000 to 50,000 per day for seminars and launches including highlight reels (Brandtics 2025), with premium multi-day conference crews priced by headcount and turnaround. Same-day edits command 25 to 40% premiums market-wide. Our 24-hour teaser is standard, not a surcharge: because post-event PR windows close within a day and late highlights lose most of their earned-media value.",
  "costRows": [
    [
      "Half-day single crew + 24h teaser",
      "৳25,000"
    ],
    [
      "Full-day two-camera + aftermovie",
      "৳48,000"
    ],
    [
      "Multi-day summit, 3 crew + daily drops",
      "৳1,25,000+"
    ],
    [
      "Licensed drone aerial slot (permission liaised)",
      "৳25,000"
    ],
    [
      "Same-day edit (evening delivery)",
      "+30%"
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
