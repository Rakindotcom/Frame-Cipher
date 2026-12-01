'use client'

import React, { useState } from 'react'
import {
  Layers,
  Compass,
  TrendingUp,
  Bot,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const steps = [
  {
    id: 'placements',
    num: '01',
    title: 'Where ChatGPT Ads Appear',
    label: 'Placements & User Interface',
    icon: Layers,
    body: [
      'ChatGPT Ads appear below ChatGPT responses and are clearly identified as advertisements. An ad can include the advertiser name, favicon or logo, headline, description, landing page, and image creative. The advertisement remains separate from the ChatGPT-generated answer.',
      'That distinction matters. Your ad should support the user’s decision without being confused with ChatGPT’s response. The landing page should then deliver the information, offer, proof, product details, or next step promised by the advertisement.',
      'Framecipher plans the ad and landing-page experience together instead of treating the creative as an isolated asset.',
    ],
    metric: 'Ad Clarity & User Trust',
    tail: 'Keeping ad placements clearly distinguishable from AI answers preserves organic trust while directing high-intent users to dedicated landing pages.',
  },
  {
    id: 'targeting',
    num: '02',
    title: 'How Ad Matching & Context Targeting Work',
    label: 'Context Hints & Conversational Intent',
    icon: Compass,
    body: [
      'ChatGPT Ads do not rely on conventional exact-match keywords alone. Advertisers can provide context hints at the ad-group level. These hints describe the situations, customer needs, topics, products, or conversations where an offering may be relevant. OpenAI states that context hints are not exact-match keywords and do not guarantee delivery for specific conversations.',
      'That changes how campaigns should be structured.',
    ],
    listLabel: 'We develop context around:',
    bullets: [
      'What the product or service offers',
      'Who it is designed to help',
      'When the offering becomes useful',
      'Customer problems and decision situations',
      'Relevant use cases and product categories',
      'Geographic or service-area considerations',
    ],
    metric: 'Contextual Relevance & Quality',
    tail: 'The goal is not to create the longest possible keyword list. The goal is to communicate useful context that helps the platform understand when your offering may be relevant.',
  },
  {
    id: 'buying',
    num: '03',
    title: 'ChatGPT Ads Buying & Optimization',
    label: 'Campaign Objectives & Bidding',
    icon: TrendingUp,
    body: [
      'OpenAI Ads Manager currently supports campaign objectives including Views, Clicks, and Conversions. Depending on the campaign setup, advertisers can use impression-based or click-based buying and eligible conversion-optimized campaigns.',
      'We connect the campaign objective to the business outcome:',
    ],
    bullets: [
      'Awareness → build qualified visibility',
      'Traffic → generate relevant website visits',
      'Leads → drive completed enquiry actions',
      'Sales → optimize toward supported purchase events',
    ],
    metric: 'Cost per Conversion / ROAS',
    tail: 'Conversion-focused campaigns can optimize toward supported events such as purchases, registrations, and lead submissions. We monitor delivery, clicks, conversions, costs, creative performance, and other available campaign signals. Where automated bidding is available, we assess whether it fits the campaign objective, conversion volume, budget, and account structure rather than assuming one bidding approach works for every business.',
  },
  {
    id: 'agents',
    num: '04',
    title: 'Sponsored Agents and Emerging Formats',
    label: 'Interactive Conversational Units',
    icon: Bot,
    body: [
      'OpenAI is also testing Sponsored Agents, an advertising format that allows people to start a conversation with an AI representative of a business after interacting with an advertisement. Sponsored Agents are currently available only to selected advertisers in a limited alpha test.',
      'Framecipher monitors emerging formats without building your strategy around features you cannot currently access.',
    ],
    metric: 'Conversational Engagement Depth',
    tail: 'That keeps your advertising plan grounded in what is available today while leaving room to evaluate new opportunities as the platform develops.',
  },
]

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState(0)
  const current = steps[activeTab]
  const Icon = current.icon

  return (
    <section id="how-it-works" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How ChatGPT Ads Work.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ChatGPT Ads require a different approach from traditional keyword-led advertising. The campaign still needs a clear objective, budget, creative, targeting, tracking, and measurement. The difference is that ad delivery operates within a conversational environment where context can play an important role.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="How ChatGPT Ads Work"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {steps.map((st, index) => {
            const TabIcon = st.icon
            const isActive = activeTab === index
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(index)}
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
                <span className="font-mono text-xs text-zinc-500 tabular-nums">{st.num}</span>
                <span>{st.title}</span>
              </button>
            )
          })}
        </div>

        {/* Modality B Active Detail Panel */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 lg:p-10 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
            <Icon
              className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
              {current.num} / 0{steps.length} · {current.label}
            </span>
          </div>

          <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
            {current.title}
          </h3>

          <div className="space-y-4 text-base font-normal leading-relaxed text-zinc-300 max-w-4xl">
            {current.body.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <p className="text-sm sm:text-base text-zinc-400">
              {current.tail}
            </p>
          </div>

          {current.bullets?.length > 0 && (
            <div className="space-y-3 border-t border-white/[0.06] pt-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
                {current.listLabel || 'Key Focus Areas'}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
                {current.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center justify-end border-t border-white/[0.08] pt-5">
            <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
              Consult With Our AI Ads Team &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
