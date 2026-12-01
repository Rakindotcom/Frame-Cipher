'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Live Streaming Rates in Dhaka",
  "pricingIntro": "Broadcast-grade streaming with redundancy built in: single-camera streams from ৳18,000, multi-camera productions at ৳45,000, full summit command at ৳95,000 with simulcast and highlight edit.",
  "tiers": [
    {
      "name": "Single-Cam Live",
      "price": "৳18,000",
      "priceNote": "per stream",
      "tag": "Webinars & Launches",
      "cta": "Book Single-Cam Live",
      "description": "Reliable one-camera stream with pro audio, branded graphics and bonded internet for small launches and webinars.",
      "features": [
        "Up to 2 hours live with dedicated operator",
        "Broadcast lapel + room audio engineering",
        "Lower thirds, logo bug and holding slates",
        "Fibre + cellular bonding redundancy hardware",
        "Single-platform 1080p60 broadcast + full recording",
        "Slide and remote-guest (Zoom/Meet) integration"
      ]
    },
    {
      "name": "Multi-Cam Broadcast",
      "price": "৳45,000",
      "priceNote": "per event",
      "tag": "Most Popular",
      "cta": "Book Multi-Cam Broadcast",
      "popular": true,
      "description": "Three-camera switched production with director, audience mics and simulcast for conferences and brand events.",
      "features": [
        "3 broadcast cameras with hardware switcher + director",
        "Soundboard XLR feed + wireless audience mics",
        "Animated stingers, polls, Q&A and countdown timers",
        "Simulcast to YouTube, Facebook, LinkedIn simultaneously",
        "Up to 4 hours continuous with recording backup",
        "Edited highlight recap delivered within 72 hours"
      ]
    },
    {
      "name": "Summit Command",
      "price": "৳95,000",
      "priceNote": "per day",
      "tag": "Conferences & Expos",
      "cta": "Request Summit Command",
      "description": "Full-day conference streaming: 4 cameras, roaming gimbal, multi-room feeds and same-day social teasers.",
      "features": [
        "4-camera coverage plus roaming gimbal unit",
        "Multi-room and breakout session capture",
        "Remote keynote speaker pipeline with rehearsal",
        "Same-day 60-second social teaser for PR",
        "On-site streaming engineer + audio technician",
        "Full multi-track archive for on-demand publishing"
      ]
    }
  ],
  "priceFactors": [
    "Number of cameras and switched vs single-feed direction",
    "Stream duration and continuous hours on air",
    "Venue recce, rehearsal and multi-room feeds",
    "Graphics, slides, polls and remote-guest integration",
    "Simulcast platforms and recording backup scope",
    "Highlight recap turnaround: 72-hour standard, same-day adds crew"
  ],
  "marketNote": "Dhaka live-streaming market rates run ৳15,000 for a basic single-HD-camera 4-hour Facebook stream, ৳25,000 for two cameras with switching, and ৳50,000 for four-camera broadcast productions (GOCON published rates). Dedicated streaming services quote around ৳20,000 per event (BackspaceX). Our ৳18,000 entry matches the market floor while adding bonded redundancy and pro audio that budget streams skip, the two failure points that ruin reputations.",
  "costRows": [
    [
      "Single-camera stream, pro audio + graphics (2h)",
      "৳18,000"
    ],
    [
      "Multi-camera switched broadcast + simulcast (4h)",
      "৳45,000"
    ],
    [
      "Full-day summit command, 4 cams + teasers",
      "৳95,000"
    ],
    [
      "Extra streaming hour with crew",
      "৳8,000"
    ],
    [
      "Same-day highlight teaser edit",
      "৳12,000"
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
