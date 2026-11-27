'use client'

import React, { useState } from 'react'
import {
  Layers,
  Compass,
  TrendingUp,
  Bot,
  Check,
  ChevronRight,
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
    <section id="how-it-works" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.98] tracking-[-0.03em] text-white">
            How ChatGPT Ads Work.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ChatGPT Ads require a different approach from traditional keyword-led advertising. The campaign still needs a clear objective, budget, creative, targeting, tracking, and measurement. The difference is that ad delivery operates within a conversational environment where context can play an important role.
          </p>
        </div>

        {/* Master Y-Axis Tabbed Layout: Left Sidebar + Right Display Panel */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Vertical Y-Axis Navigation Tabs (4 cols on desktop) */}
          <div className="flex flex-col space-y-2 lg:col-span-4">
            <div className="mb-2 hidden lg:flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <span>Select Dimension</span>
              <span>04 Pillars</span>
            </div>

            {steps.map((st, index) => {
              const TabIcon = st.icon
              const isActive = activeTab === index

              return (
                <button
                  key={st.id}
                  onClick={() => setActiveTab(index)}
                  className={`group relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${isActive
                    ? 'border-purple-600 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#151518] hover:text-white'
                    }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${isActive
                        ? 'border-purple-600 bg-purple-600/10 text-purple-600'
                        : 'border-white/[0.08] bg-[#09090B] text-zinc-500 group-hover:text-white'
                        }`}
                    >
                      <TabIcon className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-purple-600 font-semibold">
                          {st.num}
                        </span>
                        <span className="truncate text-xs font-mono uppercase tracking-wider text-zinc-400">
                          {st.label}
                        </span>
                      </div>
                      <p className="truncate font-heading text-sm font-medium text-white mt-0.5">
                        {st.title}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${isActive ? 'text-purple-600 translate-x-0.5' : 'text-zinc-600 group-hover:text-zinc-400'
                      }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Column: Display Surface Panel (8 cols on desktop) */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-black text-purple-600">
                  <Icon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                    Pillar 0{activeTab + 1}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {current.title}
                  </h3>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-[#09090B] px-3.5 py-1.5 font-mono text-xs text-zinc-300 flex items-center gap-1.5 self-start sm:self-auto">
                <span className="text-purple-600 font-semibold">Focus:</span>
                <span>{current.metric}</span>
              </div>
            </div>

            <div className="space-y-3 text-base font-normal leading-relaxed text-zinc-300">
              {current.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {current.bullets?.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block">
                  {current.listLabel || 'Key Focus Areas:'}
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {current.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-white/[0.06] bg-[#09090B] p-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {current.tail}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/[0.06]">
              <span className="font-mono text-xs text-zinc-400">
                Ready to configure this campaign architecture?
              </span>
              <PosterButton href="/contact" variant="primary">
                Consult With Our AI Ads Team &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
