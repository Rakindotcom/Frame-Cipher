'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Studio Rental Rates in Dhaka",
  "pricingIntro": "Quiet, powered, ready-to-shoot space at ECB Chattar: room-only from ৳2,000/hour, operated sessions at ৳2,500/hour, half-days at ৳12,000 and full production days at ৳22,000.",
  "tiers": [
    {
      "name": "Hourly Flex",
      "price": "৳2,500/hr",
      "priceNote": "min 2 hours",
      "tag": "Your Crew, Our Stage",
      "cta": "Book Hourly Flex",
      "description": "Bring cameras and crew to a ready stage: lighting grid, backdrops, power backup and assistant included.",
      "features": [
        "Sound-isolated stage with overhead softbox grid",
        "Backdrop of choice rigged before arrival",
        "Generator + IPS backup, high-speed fibre Wi-Fi",
        "Room-only option at ৳2,000/hr with own gear",
        "Makeup vanity, changing area, client lounge",
        "On-site assistant for lighting and facilities"
      ]
    },
    {
      "name": "Half-Day Block",
      "price": "৳12,000",
      "priceNote": "up to 4 hours",
      "tag": "Most Popular",
      "cta": "Book Half-Day Block",
      "popular": true,
      "description": "Half-day production block with operator support: interviews, podcasts, catalogues and YouTube sessions.",
      "features": [
        "4-hour exclusive stage reservation",
        "Camera + operator available within block",
        "Green screen or seamless paper configurations",
        "Teleprompter and live monitoring setup",
        "Styling lounge and refreshment service",
        "Parking beside Eurasia Building included"
      ]
    },
    {
      "name": "Full Production Day",
      "price": "৳22,000",
      "priceNote": "up to 9 hours",
      "tag": "Maximum Output",
      "cta": "Book Full Production Day",
      "description": "Full-day lockout for batch recording, campaign shoots and multi-setup productions with priority support.",
      "features": [
        "9-hour exclusive access with setup evening before",
        "Multiple backdrop changes across the day",
        "Crew catering coordination and rest scheduling",
        "Live-streaming encoder access for hybrid events",
        "Priority rebooking for series productions",
        "Weekend availability at standard rates"
      ]
    }
  ],
  "priceFactors": [
    "Room-only hire versus operated with camera and crew",
    "Hours booked: hourly, half-day or full-day lockout",
    "Backdrop changes and green-screen configurations",
    "Teleprompter, monitoring and streaming encoder needs",
    "After-hours, weekend and overnight scheduling",
    "Overtime past the agreed wrap time"
  ],
  "marketNote": "Dhaka studio rental runs ৳1,000 to 1,500/hour basic (Space Mirpur, Agdum, minimum 2 hours), ৳2,000/hour room-only and ৳2,500/hour with camera and operator (Black Box, Dhaka Digital), ৳3,000/hour premium (Studio89), half-days ৳6,000 to 14,000 and full days ৳15,000 to 25,000. Power backup, acoustic isolation and elevator access separate real studios from rooms with lights: our ECB Chattar facility prices at the equipped middle with backup genuinely included.",
  "costRows": [
    [
      "Room-only, own gear (2h minimum)",
      "৳2,000/hr"
    ],
    [
      "Operated with camera + operator (2h min)",
      "৳2,500/hr"
    ],
    [
      "Half-day exclusive block (4h)",
      "৳12,000"
    ],
    [
      "Full production day lockout (9h)",
      "৳22,000"
    ],
    [
      "Weekend and overnight sessions",
      "standard rates"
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
