'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Engagement Routes & Costs",
  "pricingIntro": "Three free ways to start: WhatsApp quote, walkthrough visit, technical scout, then scoped production from ৳2,000/hour hire to ৳12,50,000+ campaigns. Open 24 hours by appointment.",
  "tiers": [
    {
      "name": "WhatsApp Quote",
      "price": "Free",
      "priceNote": "same-day",
      "tag": "Fastest Start",
      "cta": "Start on WhatsApp",
      "description": "Send brief, references and deadline; receive scoping questions within hours and an itemised quote in 48.",
      "features": [
        "Direct line: +880 1768-146650, call or WhatsApp",
        "Reference reels and storyboards accepted",
        "Budget-band guidance before you commit",
        "Technical feasibility verdict in writing",
        "Corporate vendor documentation on request",
        "No fees for quotes or consultations"
      ]
    },
    {
      "name": "Studio Walkthrough",
      "price": "Free",
      "priceNote": "same/next-day",
      "tag": "Verify First",
      "cta": "Book a Walkthrough",
      "popular": true,
      "description": "Test acoustics, inspect the grid, meet the team and record test clips at ECB Chattar before booking.",
      "features": [
        "Acoustic, lighting and power verification",
        "Meet director, DOP and sound engineers",
        "Test recordings on your media",
        "Scope confirmation during the visit",
        "Parking and landmark-guided arrival",
        "Combine with shoot day to save trips"
      ]
    },
    {
      "name": "Reserved Production",
      "price": "From ৳2,000/hr",
      "priceNote": "50% advance",
      "tag": "Locked & Crewed",
      "cta": "Reserve Production",
      "description": "Confirmed calendar, crewed stage, scheduled post and contractual delivery, from hourly hire to campaigns.",
      "features": [
        "Written scope with milestones and timeline",
        "Crew, equipment and post scheduled together",
        "2 revision rounds, 60-day archive",
        "VAT-compliant invoicing, all payment rails",
        "24-hour operation by appointment",
        "Balance only on final sign-off"
      ]
    }
  ],
  "priceFactors": [
    "Session length and crew configuration",
    "Kit, operators and backdrop requirements",
    "Shoot days, locations and deliverable count",
    "Finishing depth and aspect-ratio versions",
    "Timeline pressure and priority scheduling",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Studios are judged on responsiveness before craft: Dhaka buyers report unanswered enquiries and vague quotes as the top hiring friction. Our contact standard is same-day WhatsApp response, 48-hour itemised quotes and next-day walkthroughs: because the studio that communicates precisely before payment produces precisely after it. The 6th-floor ECB Chattar stage operates 24 hours by appointment, serving overnight edits, early call times and international client time zones.",
  "costRows": [
    [
      "WhatsApp consultation and quotes",
      "Free, same-day"
    ],
    [
      "Walkthrough and test recordings",
      "Free by appointment"
    ],
    [
      "Studio hire from",
      "৳2,000/hour"
    ],
    [
      "Productions scoped from brief",
      "48-hour quotes"
    ],
    [
      "Operating hours",
      "24 hours by appointment"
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
