'use client'

import React, { useState } from 'react'
import {
  TrendingUp,
  Target,
  ShoppingBag,
  Film,
  RotateCcw,
  MessageCircle,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const campaigns = [
  {
    id: 'sales',
    num: '01',
    title: 'Sales & Advantage+ Sales Campaigns',
    label: 'Ecommerce & Direct Response',
    icon: ShoppingBag,
    body: [
      'For ecommerce and other businesses where the desired outcome is a purchase or measurable sales action, we build campaigns around conversion and value signals.',
      'We use Advantage+ sales campaigns where the account and catalog structure support it, alongside structured testing for creative angles, product sets, and seasonal promotions.',
    ],
    listLabel: 'Sales & Advantage+ Core Capabilities:',
    bullets: [
      'Advantage+ shopping & manual sales campaigns',
      'Catalog & dynamic product ads (DPA)',
      'Multi-variant creative angle testing',
      'High-intent purchase & value optimization',
      'Target ROAS & cost-per-acquisition bidding',
      'Seasonal sale & promotional event structures',
    ],
    metric: 'Purchase ROAS / Cost per Acquisition',
    tail: 'Structured specifically around high-value customer journeys and profitable return on ad spend.',
  },
  {
    id: 'leads',
    num: '02',
    title: 'Lead Generation Campaigns',
    label: 'Qualified Inquiries & Pipeline',
    icon: Target,
    body: [
      'When the goal is inquiries, consultation requests, quotes, or business leads, we focus on lead quality rather than raw volume alone.',
      'We test Meta instant forms, landing-page lead funnels, qualification questions, and follow-up paths to reduce spam and keep the sales pipeline relevant.',
    ],
    listLabel: 'Lead Generation Core Capabilities:',
    bullets: [
      'Meta Instant Forms with custom qualifying logic',
      'Direct landing page lead capture funnels',
      'Intent-filtering questionnaire workflows',
      'CRM & Zapier instant webhook integrations',
      'High-intent B2B & professional targeting',
      'Low-quality lead disqualification rules',
    ],
    metric: 'Cost per Qualified Lead / Pipeline Velocity',
    tail: 'Engineered to reduce tire-kickers and feed your sales team prospects ready for a commercial conversation.',
  },
  {
    id: 'catalog',
    num: '03',
    title: 'Catalog & Product Ads',
    label: 'Inventory Synchronization',
    icon: TrendingUp,
    body: [
      'For businesses with a product catalog, catalog ads can automatically present relevant products to prospective buyers based on what they viewed, added to cart, or might be interested in.',
      'We structure catalog campaigns around product categories, inventory priorities, and audience behavior to maintain relevance and efficiency.',
    ],
    listLabel: 'Catalog & Product Core Capabilities:',
    bullets: [
      'Real-time Meta Commerce Manager feed sync',
      'Dynamic product sets categorized by margins',
      'Automated out-of-stock product exclusions',
      'Custom catalog creative overlays & frames',
      'Viewed-not-purchased dynamic recovery',
      'Cross-sell & up-sell algorithmic recommendations',
    ],
    metric: 'Catalog Conversion Rate / Add-to-Cart Value',
    tail: 'Ensures your entire inventory is represented dynamically without manual individual ad uploads.',
  },
  {
    id: 'creative',
    num: '04',
    title: 'Reels, Stories & Feed Creative Campaigns',
    label: 'Attention & Visual Storytelling',
    icon: Film,
    body: [
      'Creative is one of the most important performance levers on Meta. We structure campaigns around assets designed for how users consume content across Feed, Stories, and Reels.',
      'That includes static ads, carousels, short-form video concepts, benefit-led hooks, customer proof, and offer variations built for mobile attention.',
    ],
    listLabel: 'Creative Testing Core Capabilities:',
    bullets: [
      '9:16 vertical video & UGC style scripts',
      'High-CTR 3-second hook variations',
      'Carousel feature & product storyboards',
      'Direct-response visual offer styling',
      'Placement-tailored aspect ratio exports',
      'Weekly creative fatigue & drop-off monitoring',
    ],
    metric: '3-Sec Hook Rate / Hold Rate / Outbound CTR',
    tail: 'Engineered to stop the endless scroll and communicate your unique value proposition in the first three seconds.',
  },
  {
    id: 'retargeting',
    num: '05',
    title: 'Retargeting & Remarketing Campaigns',
    label: 'First-Party Audience Recovery',
    icon: RotateCcw,
    body: [
      'People rarely buy the first time they see an ad. We build retargeting campaigns around website visits, video engagement, social interactions, cart abandonment, and customer lists.',
      'The objective is not to show the same ad repeatedly, but to answer the objections that prevented someone from converting the first time.',
    ],
    listLabel: 'Retargeting Core Capabilities:',
    bullets: [
      'Cart & checkout abandoner dynamic sequences',
      'High-engagement video viewer follow-ups',
      'Objection-handling & social proof creatives',
      'Customer list VIP & win-back campaigns',
      'Strict frequency capping to avoid burn-out',
      'First-party server-side CAPI matched lists',
    ],
    metric: 'Win-Back ROAS / Frequency / Re-Engagement',
    tail: 'Delivers the exact missing proof needed to close hesitant visitors without annoying them.',
  },
  {
    id: 'messaging',
    num: '06',
    title: 'Messenger & WhatsApp Campaigns',
    label: 'Conversational Commerce',
    icon: MessageCircle,
    body: [
      'In markets like Bangladesh and for many international service categories, direct conversations convert better than forms or web checkouts.',
      'We build click-to-WhatsApp and click-to-Messenger campaigns with automated qualifying prompts and clear conversation flows.',
    ],
    listLabel: 'Conversational Core Capabilities:',
    bullets: [
      'Click-to-WhatsApp Business direct routing',
      'Automated Messenger interactive icebreakers',
      'Lead qualification conversational scripts',
      'Local payment & cash-on-delivery flows',
      'Team conversation tagging & handoff',
      'Cost-per-messaging-conversation optimization',
    ],
    metric: 'Cost per Started Chat / Conversation-to-Sale %',
    tail: 'Transforms social interactions into immediate two-way sales discussions directly on WhatsApp and Messenger.',
  },
]

export default function Campaigns() {
  const [activeTab, setActiveTab] = useState(campaigns[0].id)
  const activeIndex = campaigns.findIndex((c) => c.id === activeTab)
  const currentCampaign = campaigns[activeIndex] || campaigns[0]
  const IconComponent = currentCampaign.icon

  return (
    <section id="campaigns" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Meta Ads Campaigns We Manage.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We select campaign types around your business objective rather than forcing every account into the same structure.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="Meta Ads Campaign Types"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {campaigns.map((camp) => {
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
                <span className="font-mono text-xs text-zinc-500 tabular-nums">{camp.num}</span>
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
                  {currentCampaign.num} / 0{campaigns.length} · {currentCampaign.label}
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
                  {currentCampaign.bullets.length} Core Levers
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