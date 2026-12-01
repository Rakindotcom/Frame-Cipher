'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Process Timelines & Lanes",
  "pricingIntro": "Standard projects deliver in 5 to 10 working days with 2 revision rounds included. Priority 48 to 72 hour lanes run at +30%; retainer clients hold permanent fast-lane capacity.",
  "tiers": [
    {
      "name": "Standard Lane",
      "price": "5 to 10 days",
      "priceNote": "included",
      "tag": "Most Projects",
      "cta": "Book the Standard Lane",
      "description": "Brief, scope, shoot, post and delivery with two structured revision rounds and cloud approvals.",
      "features": [
        "Written scope with deliverables and milestones",
        "Scheduled shoot with pre-checked setups",
        "Assembly cut → timestamped stakeholder review",
        "2 structured revision rounds included",
        "Grade, sound finish and platform masters",
        "60-day archive with free re-exports"
      ]
    },
    {
      "name": "Priority Lane",
      "price": "48 to 72 hours",
      "priceNote": "+30% fee",
      "tag": "Urgent Deadlines",
      "cta": "Book the Priority Lane",
      "popular": true,
      "description": "Board meetings, launches and news cycles: compressed approvals with dedicated crew and edit.",
      "features": [
        "Same-day scoping and script lock",
        "Dedicated crew pulled from standby roster",
        "Overlapping shoot-and-edit pipeline",
        "Single consolidated approval round structure",
        "Raw captures within 24 hours guaranteed",
        "Available for studio and urgent field work"
      ]
    },
    {
      "name": "Retainer Lane",
      "price": "Monthly",
      "priceNote": "reserved capacity",
      "tag": "Always-On Brands",
      "cta": "Reserve a Retainer Lane",
      "description": "Reserved studio days and edit capacity monthly: briefing to publishing becomes routine, not project.",
      "features": [
        "Standing monthly studio and edit slots",
        "Same crew learning your brand grammar",
        "10 to 20% effective savings vs spot booking",
        "Quarterly content planning workshops",
        "Trend-response pickup slots included",
        "Pause-or-cancel flexibility, no lock-in"
      ]
    }
  ],
  "priceFactors": [
    "Scope size: crew, shoot days and deliverable count",
    "Creative development: scripting and storyboarding weight",
    "Finishing depth: grading, sound design and graphics",
    "Aspect-ratio versions and subtitle languages",
    "Stakeholder count and approval consolidation speed",
    "Lane choice: priority 48 to 72h adds 30%"
  ],
  "marketNote": "Dhaka production timelines cluster at 3 to 7 days for standard edits, 2 to 4 weeks for corporate films and 10 to 14 days for commercial campaigns from storyboard approval. Express 24 to 48 hour turnarounds command 25 to 40% premiums market-wide. Our 5-stage workflow exists to make those numbers reliable: 80% of smooth delivery is preparation, and every delay we have ever post-mortemed traced to skipped briefing or unscoped feedback, and both are structurally prevented here.",
  "costRows": [
    [
      "Standard lane delivery",
      "5 to 10 working days"
    ],
    [
      "Priority lane (48 to 72h)",
      "+30% fee"
    ],
    [
      "Retainer lane effective saving",
      "10 to 20% vs spot"
    ],
    [
      "Structured revision rounds included",
      "2 rounds"
    ],
    [
      "Archive with free re-exports",
      "60 days"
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
