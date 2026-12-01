'use client'

import React, { useState } from 'react'
import { Check, Search, ShoppingBag, Sparkles, Video, RefreshCw } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const campaigns = [
  {
    id: 'search',
    title: 'Google Search Ads',
    label: 'Capture commercial intent',
    icon: Search,
    body: [
      'Google Search campaigns target people actively searching for products, services, solutions, or information related to your offer.',
      'We structure Search campaigns around commercial intent, relevant keyword themes, geographic targeting, negative keywords, ad messaging, and conversion goals.',
    ],
    listLabel: 'Our Search campaign management includes',
    bullets: [
      'Keyword and search-intent research',
      'Match-type strategy',
      'Negative keyword management',
      'Responsive Search Ads',
      'Ad asset optimization',
      'Location targeting',
      'Audience observation and targeting where appropriate',
      'Bid and budget management',
      'Search-term analysis',
      'Conversion-focused landing-page alignment',
    ],
    tail: 'The objective is not to generate the largest possible volume of traffic. It is to increase the amount of relevant traffic that has a realistic path to conversion.',
    metric: 'High Commercial Intent',
  },
  {
    id: 'shopping',
    title: 'Google Shopping Ads',
    label: 'Built around your product data',
    icon: ShoppingBag,
    body: [
      'Google Shopping campaigns are built around product information rather than traditional keyword-based ad copy alone.',
      'For ecommerce businesses, we manage the relationship between product data, Merchant Center, Google Ads, campaign structure, and the buying experience.',
    ],
    listLabel: 'Our Shopping management can include',
    bullets: [
      'Merchant Center setup and review',
      'Product feed management',
      'Product title and attribute optimization',
      'Product categorization',
      'Feed error and disapproval review',
      'Product segmentation',
      'Shopping campaign structure',
      'Budget allocation',
      'Conversion-value optimization',
      'Landing-page and product-page relevance',
    ],
    tail: 'Accurate product data matters because Google uses information such as product titles, prices, images, availability, and other attributes to understand and match products to relevant searches.',
    metric: 'Direct Product Visuals',
  },
  {
    id: 'pmax',
    title: 'Performance Max Campaigns',
    label: 'Goal-based automation',
    icon: Sparkles,
    body: [
      'Performance Max is a goal-based campaign type that uses automation to access Google’s advertising inventory across multiple surfaces, including Search, YouTube, Display, Discover, Gmail, and Maps. It is designed around defined conversion or conversion-value goals rather than operating as a traditional keyword-only campaign.',
    ],
    listLabel: 'We manage Performance Max with attention to the inputs that influence performance',
    bullets: [
      'Conversion goals',
      'Campaign structure',
      'Asset groups',
      'Creative assets',
      'Product feeds where relevant',
      'Audience signals',
      'Budget allocation',
      'Location and market targeting',
      'Conversion values',
      'Performance analysis',
    ],
    tail: 'Performance Max is not something we switch on simply because it is automated. We assess whether it fits the account, what role it should play alongside Search, and which business outcomes the campaign should optimize toward.',
    metric: 'Multi-Surface AI Reach',
  },
  {
    id: 'display-youtube',
    title: 'Display & YouTube Ads',
    label: 'Support the journey',
    icon: Video,
    body: [
      'Display and YouTube campaigns can support different parts of the customer journey, from brand exposure and consideration to remarketing and conversion activity.',
    ],
    listLabel: 'Depending on your goals, we can manage',
    bullets: [
      'Audience targeting',
      'Remarketing',
      'Video campaigns',
      'Display creative',
      'Geographic targeting',
      'Frequency considerations',
      'Conversion tracking',
      'Creative testing',
      'Landing-page alignment',
    ],
    tail: 'These campaigns are particularly useful when your customers need more than one interaction before they are ready to purchase or enquire.',
    metric: 'Visual Brand Recall',
  },
  {
    id: 'remarketing',
    title: 'Remarketing Campaigns',
    label: 'Reconnect with interested visitors',
    icon: RefreshCw,
    body: [
      'Not every visitor converts during their first session. Remarketing helps you reconnect with people who have already interacted with your website, products, content, or other digital touchpoints.',
    ],
    listLabel: 'We can structure remarketing around actions such as',
    bullets: [
      'Viewed a product but did not purchase',
      'Visited a service page',
      'Started but did not complete a form',
      'Added products to cart',
      'Engaged with key website content',
      'Previously became a lead or customer',
    ],
    tail: 'Remarketing strategy depends on the audience, buying cycle, privacy requirements, and business objective. We focus on useful audience segmentation rather than repeatedly showing the same ad to everyone.',
    metric: 'Second-Chance Conversions',
  },
]

export default function Campaigns() {
  const [activeTab, setActiveTab] = useState(campaigns[0].id)
  const activeIndex = campaigns.findIndex((c) => c.id === activeTab)
  const currentCampaign = campaigns[activeIndex] || campaigns[0]
  const IconComponent = currentCampaign.icon

  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Google Ads Campaigns We Manage.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Different campaign types solve different advertising problems. We select campaign types based on your business model, buying journey, conversion data, product catalog, and market.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="Google Ads Campaign Types"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {campaigns.map((camp, idx) => {
            const isActive = camp.id === activeTab
            const TabIcon = camp.icon
            return (
              <button
                key={camp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(camp.id)}
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer select-none ${
                  isActive
                    ? 'border-purple-600/70 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#18181B] hover:text-white'
                }`}
              >
                <TabIcon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{idx + 1}</span>
                <span>{camp.title}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage (Zero Nested Box-in-Box) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Card: Narrative & Strategy Focus (6 cols) */}
          <div className="lg:col-span-6 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <IconComponent
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  0{(activeIndex >= 0 ? activeIndex : 0) + 1} / 0{campaigns.length} · {currentCampaign.label}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {currentCampaign.title}
              </h3>

              <div className="space-y-4 text-base font-normal leading-relaxed text-zinc-300">
                {currentCampaign.body.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Execution Checklist & CTA (6 cols) */}
          <div className="lg:col-span-6 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <h4 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  {currentCampaign.listLabel}
                </h4>
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  {currentCampaign.bullets.length} Signals
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {currentCampaign.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-end border-t border-white/[0.08] pt-5">
              <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                Audit this campaign &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
