'use client'

import React from 'react'
import { Sparkles, Check, TrendingUp, Layers, Target, Activity } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const fourPillars = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Creative Strategy',
    desc: 'Earn attention in high-velocity social feeds and communicate the value proposition within the first 3 seconds.',
    tag: 'Stop The Scroll',
  },
  {
    num: '02',
    icon: TrendingUp,
    title: 'Irresistible Offer',
    desc: 'Give users a compelling, friction-free commercial reason to click, enquire, or purchase on the spot.',
    tag: 'Commercial Value',
  },
  {
    num: '03',
    icon: Activity,
    title: 'Conversion Data',
    desc: 'Feed Meta’s AI algorithms with accurate Pixel and Conversions API signals to bid on buyers, not lurkers.',
    tag: 'Signal Resilience',
  },
  {
    num: '04',
    icon: Layers,
    title: 'Funnel Alignment',
    desc: 'Connect the ad promise with fast mobile landing pages or seamless WhatsApp/Messenger chat checkout flows.',
    tag: 'Post-Click CRO',
  },
]

const supportedOutcomes = [
  'Ecommerce sales & revenue scaling',
  'Qualified B2B lead generation',
  'Local service inquiries & walk-ins',
  'Appointment & consultation bookings',
  'Direct incoming phone calls',
  'Click-to-Messenger sales flows',
  'Click-to-WhatsApp direct commerce',
  'Catalog & dynamic product purchases',
  'Full-funnel custom retargeting',
  'International customer acquisition',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Meta Ads Management Built Around Creative, Conversion Data &amp; Buyer Behavior.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Meta advertising differs from search advertising because users are usually not searching for your product or service when your ad appears. The campaign has to earn attention, communicate the offer quickly, create enough interest to continue the journey, and give Meta useful signals about which users are more likely to take the desired action.
          </p>
        </div>

        {/* 4 Pillars Modality B Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {fourPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.num}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      {pillar.num} · {pillar.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-zinc-300">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* 10 Supported Outcomes Ledger & Advantage+ AI Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          {/* Left Column: 10 Core Business Outcomes (7 cols) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <Target className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  Outcomes We Build Around
                </h3>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                10 Core Outcomes
              </span>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              We build campaigns around the outcome that matters to your business, whether that means purchases, qualified leads, calls, messages, bookings, or another measurable commercial action:
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-sm font-normal text-zinc-200">
              {supportedOutcomes.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Advantage+ Automation & Strategic Levers (5 cols) */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Why Automation Requires Stronger Strategy
            </h3>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              Meta&apos;s current Advantage+ tools use AI and automation across areas such as audience, placements, budget, creative, and end-to-end sales or lead campaigns. That makes accurate conversion signals and strong creative inputs increasingly important to campaign management.
            </p>

            <ul className="space-y-2.5 border-t border-white/[0.08] pt-5 text-sm font-normal text-zinc-200">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>Creative Strategy</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>Conversion Data</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>Advantage+ Tuning</span>
              </li>
            </ul>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Get a Free Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
