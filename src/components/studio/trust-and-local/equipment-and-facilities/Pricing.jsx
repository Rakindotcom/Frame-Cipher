'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Facility & Operator Rates",
  "pricingIntro": "Transparent facility economics: room-only ৳2,000/hour, operated ৳2,500/hour, half-day ৳12,000, full-day ৳22,000. Specialist operators (teleprompter, drone, keying artists) quoted per session.",
  "tiers": [
    {
      "name": "Room-Only Access",
      "price": "৳2,000/hr",
      "priceNote": "min 2 hours",
      "tag": "Your Kit, Our Room",
      "cta": "Book Room-Only Access",
      "description": "The isolated stage with grid, backdrops, power and internet: for crews arriving fully equipped.",
      "features": [
        "Acoustic-isolated stage, 6th floor elevator access",
        "Overhead softbox grid with dimming control",
        "Seamless paper: white, black, grey, chroma green",
        "Generator + IPS backup, fibre Wi-Fi, parking",
        "Makeup vanity, changing room, client lounge",
        "Assistant on-site for facilities and power"
      ]
    },
    {
      "name": "Operated Session",
      "price": "৳2,500/hr",
      "priceNote": "min 2 hours",
      "tag": "Most Popular",
      "cta": "Book Operated Session",
      "popular": true,
      "description": "Stage plus camera, operator and technical setup: arrive with ideas, leave with footage.",
      "features": [
        "4K cinema camera with operator and audio kit",
        "Lighting design for your format and backdrop",
        "Teleprompter and live monitoring included",
        "Green-screen key-ready configuration option",
        "Same-day raw handover to your drives",
        "Half-day ৳12,000 / full-day ৳22,000 caps"
      ]
    },
    {
      "name": "Crewed Production Day",
      "price": "৳38,000",
      "priceNote": "full day",
      "tag": "Director + Crew",
      "cta": "Book Crewed Production Day",
      "description": "Full crew day on our stage: director, DOP, gaffer support, sound engineer and finishing handover.",
      "features": [
        "Director + DOP + sound engineer on stage",
        "Multi-camera 4K with switched monitoring",
        "Art styling and tabletop configuration",
        "Casting and makeup coordination available",
        "Dailies graded overnight for review",
        "Post-production scheduled in same pipeline"
      ]
    }
  ],
  "priceFactors": [
    "Room-only hire versus operated sessions",
    "Hours booked and half-day or full-day caps",
    "Camera, audio and teleprompter operator needs",
    "Green-screen, styling and art configuration",
    "Specialist operators: drone, keying, teleprompter",
    "After-hours and weekend scheduling"
  ],
  "marketNote": "Dhaka facility benchmarks: basic rooms ৳1,000 to 1,500/hour, equipped stages ৳2,000 to 3,000/hour, camera-plus-operator bundles at ৳2,500/hour, white-set half/full days ৳8,000 to 25,000. Equipment verification visits are standard practice among serious hirers: ceiling height, grid load, acoustic behaviour, power conditioning and backup cannot be judged from photos. Our 6th-floor ECB Chattar stage welcomes inspection with test recordings.",
  "costRows": [
    [
      "Room-only stage hire",
      "৳2,000/hour (min 2h)"
    ],
    [
      "Operated session with camera + crew",
      "৳2,500/hour (min 2h)"
    ],
    [
      "Half-day / full-day caps",
      "৳12,000 / ৳22,000"
    ],
    [
      "Crewed production day (director + DOP + sound)",
      "৳38,000"
    ],
    [
      "Specialist operators (drone, keying, teleprompter)",
      "quoted per session"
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
