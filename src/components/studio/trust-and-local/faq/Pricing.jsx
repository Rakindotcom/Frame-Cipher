'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Consultation & Booking Costs",
  "pricingIntro": "Answers are free; quotes are free; walkthroughs are free. You only pay when cameras roll: sessions from ৳2,000/hour, productions scoped and itemised, 50% advance to confirm dates.",
  "tiers": [
    {
      "name": "Ask Anything",
      "price": "Free",
      "priceNote": "same-day replies",
      "tag": "WhatsApp First",
      "cta": "Ask on WhatsApp",
      "description": "Quotes, technical questions, availability and reference matching: answered on WhatsApp within hours.",
      "features": [
        "Same-day response on +880 1768-146650",
        "Itemised written quotes within 48 hours",
        "Reference and portfolio matching free",
        "Technical feasibility assessments free",
        "Rescheduling guidance with 48h notice",
        "No consultation or estimation fees ever"
      ]
    },
    {
      "name": "Verify In Person",
      "price": "Free",
      "priceNote": "by appointment",
      "tag": "Walkthrough Visit",
      "cta": "Book a Walkthrough",
      "popular": true,
      "description": "Inspect acoustics, lighting, backdrops and monitoring at ECB Chattar with test recordings on your media.",
      "features": [
        "Same-day/next-day walkthrough slots",
        "Clap-test acoustics, inspect grid and power",
        "Test recordings on request",
        "Meet director, DOP and engineers",
        "Parking and landmark-guided arrival",
        "Scope confirmation before you leave"
      ]
    },
    {
      "name": "Confirmed Booking",
      "price": "50% advance",
      "priceNote": "balance on delivery",
      "tag": "Locked Calendar",
      "cta": "Confirm a Booking",
      "description": "Written scope, locked dates, crewed stage and scheduled post: production with contractual certainty.",
      "features": [
        "Itemised scope with milestones and timeline",
        "VAT-compliant invoice for every payment",
        "bKash, Nagad, bank, cheque and cash rails",
        "2 revision rounds and 60-day archive",
        "Free rescheduling with 48-hour notice",
        "Balance only on final sign-off"
      ]
    }
  ],
  "priceFactors": [
    "Session length and crew configuration",
    "Kit and operator requirements",
    "Shoot days, locations and deliverable count",
    "Finishing depth and aspect-ratio versions",
    "Stakeholder approvals and timeline pressure",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Dhaka studios vary most in booking discipline: some demand full advance with no rescheduling; others confirm verbally and double-book dates. Our structure: free consultation and verification, 50% to confirm, balance on delivery, free 48-hour rescheduling: mirrors professional production practice internationally. The policy that protects you most is written scope before payment, which we observe without exception.",
  "costRows": [
    [
      "Consultation, quotes, walkthroughs",
      "Free"
    ],
    [
      "Studio sessions",
      "from ৳2,000/hour"
    ],
    [
      "Booking confirmation advance",
      "50%"
    ],
    [
      "Rescheduling with 48h notice",
      "Free"
    ],
    [
      "Balance payment timing",
      "On final sign-off"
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
