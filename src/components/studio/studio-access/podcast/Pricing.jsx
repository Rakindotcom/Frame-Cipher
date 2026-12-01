'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const DATA = {
  "pricingTitle": "Podcast Studio Rates in Dhaka",
  "pricingIntro": "Acoustic multi-mic recording with 4K video: audio sessions at ৳8,000, full video podcasts at ৳18,000, turnkey production with editing and clips at ৳35,000 per episode.",
  "tiers": [
    {
      "name": "Audio Podcast Session",
      "price": "৳8,000",
      "priceNote": "per session",
      "tag": "Audio Only",
      "cta": "Book Audio Podcast Session",
      "description": "Broadcast audio in acoustic isolation: up to 4 mics, engineer monitoring and mastered loudness-normalised delivery.",
      "features": [
        "Up to 2 hours studio time, 4 Shure/RØDE dynamics",
        "Acoustic isolation from Dhaka traffic and hum",
        "Engineer-monitored gain and level riding",
        "Multi-track 24-bit 48kHz WAV exports",
        "Levelling and loudness normalisation included",
        "Raw handover same day, mastered in 48 hours"
      ]
    },
    {
      "name": "4K Video Podcast Session",
      "price": "৳18,000",
      "priceNote": "per session",
      "tag": "Most Popular",
      "cta": "Book 4K Video Podcast Session",
      "popular": true,
      "description": "YouTube-ready video podcast: 3 cinema 4K angles, ceiling grid lighting and live-switched monitoring.",
      "features": [
        "Up to 3 hours: host, guest and wide 4K angles",
        "Broadcast mics for up to 4 speakers",
        "Softbox ceiling grid with backdrop styling",
        "Technical director with live switching monitor",
        "Raw 4K angles + synced multi-track audio",
        "Teleprompter and show-format guidance"
      ]
    },
    {
      "name": "Full Production Suite",
      "price": "৳35,000",
      "priceNote": "per episode",
      "tag": "Turnkey Hands-Off",
      "cta": "Book Full Production Suite",
      "description": "Record to published: multicam edit, cinematic grade, subtitles, vertical clips and YouTube packaging.",
      "features": [
        "Complete 4K multi-camera recording session",
        "Full multicam edit with pacing and switching",
        "DaVinci colour grade and audio sweetening",
        "Bangla and English subtitle authoring",
        "3 hook-driven vertical clips for Reels/Shorts",
        "Thumbnail design and RSS-ready metadata"
      ]
    }
  ],
  "priceFactors": [
    "Number of speakers and microphones required",
    "Audio-only recording versus 3-angle 4K video",
    "Session length and number of episodes batched",
    "Editing, grading, subtitles and thumbnail packaging",
    "Number of vertical cutdowns per episode",
    "Turnaround: 48-hour priority adds 30%"
  ],
  "marketNote": "Dhaka podcast studios charge ৳2,500/hour (Gold, 2-person) to ৳4,500/hour (Platinum) with 2-hour minimums at Black Box Aftabnagar; Desh Shamachar lists ৳3,500 to 8,000 session packages; Genesis Mirpur DOHS offers 2-camera at ৳3,000 to 5,000/hour with editing at ৳5,000 to 9,000 per episode. Our ৳8,000 audio and ৳18,000 video sessions align with premium operated tiers: engineer, isolation and 4K multi-cam included rather than added.",
  "costRows": [
    [
      "Audio session: 2h, 4 mics, mastered WAV/MP3",
      "৳8,000"
    ],
    [
      "4K video session: 3h, 3 cameras, raw handover",
      "৳18,000"
    ],
    [
      "Full production: edit, grade, subs, 3 clips",
      "৳35,000"
    ],
    [
      "Extra vertical clip with captions",
      "৳2,500"
    ],
    [
      "Weekly show retainer (4 episodes)",
      "from ৳1,20,000/mo"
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
