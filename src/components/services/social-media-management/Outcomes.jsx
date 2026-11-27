'use client'

import React from 'react'
import {
  Eye,
  MessageSquare,
  ShieldCheck,
  MousePointerClick,
  Target,
  Users,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const outcomes = [
  {
    title: 'Brand Awareness',
    icon: Eye,
    body: 'Consistent, recognizable content helps your business stay visible to relevant audiences over time across targeted discovery feeds.',
    telemetry: { speed: 'Daily Reach', tag: 'Top Funnel', score: 'Impression Lift' },
  },
  {
    title: 'Audience Engagement',
    icon: MessageSquare,
    body: 'Useful and platform-appropriate content encourages conversations, reactions, shares, saves, replies, and other meaningful interactions.',
    telemetry: { speed: 'Real-time', tag: 'Community', score: 'High Retention' },
  },
  {
    title: 'Customer Trust',
    icon: ShieldCheck,
    body: 'Active profiles, useful information, visible customer interactions, and consistent communication help potential customers evaluate your business with confidence.',
    telemetry: { speed: 'Sustained', tag: 'Validation', score: 'Authority Signal' },
  },
  {
    title: 'Website Traffic',
    icon: MousePointerClick,
    body: 'Relevant social content directs interested audiences to your website, product pages, landing pages, blog content, or other useful conversion resources.',
    telemetry: { speed: 'Click Stream', tag: 'Referral', score: 'Qualified Traffic' },
  },
  {
    title: 'Leads & Inquiries',
    icon: Target,
    body: 'Social profiles support customer inquiries through comments, direct messages, profile links, calls to action, and structured conversion paths aligned with your broader sales system.',
    telemetry: { speed: 'Inbound Inquiries', tag: 'Conversion', score: 'Lead Pipeline' },
  },
  {
    title: 'Community & Retention',
    icon: Users,
    body: 'Ongoing interaction helps businesses maintain relationships with existing audiences and gives customers more opportunities to stay connected with the brand.',
    telemetry: { speed: 'Long-Term', tag: 'Retention', score: 'Repeat Value' },
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What Social Media Management Can Help Achieve.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Social media management is not only about follower counts. A well-managed presence supports several parts of your broader marketing and acquisition system.
          </p>
        </div>

        {/* 6 Outcomes Nuxt Module Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon
            return (
              <article
                key={outcome.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Outcome 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {outcome.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {outcome.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{outcome.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{outcome.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{outcome.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
