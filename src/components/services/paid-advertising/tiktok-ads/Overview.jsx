'use client'

import React from 'react'
import { Video, Flame, Activity, Target } from 'lucide-react'

const pillars = [
  {
    icon: Video,
    title: 'TikTok-Native Creative Testing',
    desc: 'Scripting and producing short-form video variations with high-converting hooks, problem-solution arcs, and organic platform pacing.',
  },
  {
    icon: Flame,
    title: 'Spark Ads & Creator Amplification',
    desc: 'Leveraging authentic creator content and organic posts with full Spark code authorization to retain native social proof and comment threads.',
  },
  {
    icon: Activity,
    title: 'Pixel & Server-Side Events API',
    desc: 'Dual-layer tracking implementation ensuring complete conversion signal capture, robust event deduplication, and CRM attribution.',
  },
  {
    icon: Target,
    title: 'Smart+ & Manual Hybrid Bidding',
    desc: 'Evaluating automated Smart+ campaign workflows alongside manual bid strategies to scale what the commercial data actually validates.',
  },
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* 2-Column Master Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Strategic Thesis & Context (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              TikTok Advertising Built Around Creative, Data, and Business Outcomes.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                TikTok is a creative-led advertising platform, but creativity alone does not make a campaign successful.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                The right campaign needs a clear objective, suitable audience strategy, strong creative variations, reliable conversion tracking, and enough testing to identify what actually works.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                TikTok&apos;s current advertising ecosystem supports both manual campaign control and automated Smart+ workflows, allowing advertisers to choose the level of automation that fits their campaign and account.
              </p>
              <p className="border-l-2 border-purple-600/60 pl-4 text-sm sm:text-base text-zinc-200">
                Framecipher brings these elements together in one unified management service—connecting native video production, Spark Ads, audience signals, and server-side measurement around measurable revenue and pipeline growth.
              </p>
            </div>
          </div>

          {/* Right Column: 4 Modality B Architecture Cards (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
