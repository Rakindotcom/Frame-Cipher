'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Green Screen Studio Packages and Prices in Dhaka (BDT)",
  "pricingIntro": "Fixed-scope chroma sessions with stage, crew, keying and deliverables itemised in writing: shot and composited in one building.",
  "tiers": [
    {
      "name": "Chroma Session",
      "price": "৳3,500/hr",
      "priceNote": "min 2 hours",
      "tag": "Space + Crew",
      "cta": "Book Chroma Session",
      "description": "Pre-lit green stage with operator: walk in, present, leave with clean keyable footage the same day.",
      "features": [
        "Seamless chroma stage with zero-hot-spot grid",
        "Camera operator + correctly distanced framing",
        "Real-time hardware key preview on monitors",
        "Wardrobe check against green-spill risks",
        "Flat-profile high-bitrate footage handover",
        "Teleprompter available for presenters"
      ]
    },
    {
      "name": "Virtual Half-Day",
      "price": "৳19,000",
      "priceNote": "up to 4 hours",
      "tag": "Most Popular",
      "cta": "Book Virtual Half-Day",
      "popular": true,
      "description": "Presentations with finished backgrounds: shoot plus keying and compositing into newsroom, classroom or brand sets.",
      "features": [
        "Everything in Chroma Session, extended time",
        "Custom virtual set design in your brand style",
        "In-house keying with spill suppression",
        "Slide and screen-capture compositing",
        "Lower thirds and chapter graphics",
        "Finished composite master + transparent ProRes"
      ]
    },
    {
      "name": "VFX Production Day",
      "price": "৳39,000",
      "priceNote": "up to 8 hours",
      "tag": "Full Compositing",
      "cta": "Request VFX Production Day",
      "description": "Effects-heavy production: multi-subject keys, 3D environments, tracking and broadcast-grade compositing.",
      "features": [
        "Full-day stage with gaffer and keying artist",
        "Multi-subject and moving-camera keys",
        "3D virtual environments and camera tracking",
        "Rotoscoping for difficult edges (hair, glass)",
        "Colour matching subjects to virtual light",
        "Priority compositing lane, 5 to 7 day delivery"
      ]
    }
  ],
  "priceFactors": [
    "Stage hours and number of presenters or subjects",
    "Custom virtual set design versus stock backgrounds",
    "Multi-subject keys, moving cameras and 3D tracking",
    "Rotoscoping for difficult edges like hair and glass",
    "Slide compositing, graphics and aspect-ratio versions",
    "Turnaround: 48 to 72 hour priority adds 30%"
  ],
  "marketNote": "Dhaka studio rental with green screen runs ৳1,500 to 3,000/hour room-only (Agdum, Studio89, Space Mirpur), with operated sessions at ৳2,500/hour and keying/compositing billed as post-production (৳5,000 to 25,000 by complexity). Bad green screens: uneven light, spill, ragged edges: cost more in rescue compositing than a proper stage saves. Our pre-lit grid exists to make keying a non-event.",
  "costRows": [
    [
      "Chroma session, operated (2h minimum)",
      "৳7,000"
    ],
    [
      "Virtual half-day with compositing",
      "৳19,000"
    ],
    [
      "VFX production day with 3D environments",
      "৳39,000"
    ],
    [
      "Custom virtual set design",
      "from ৳8,000"
    ],
    [
      "Additional compositing minute",
      "৳2,000"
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
