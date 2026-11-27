'use client'

import React from 'react'
import {
  Users,
  Sliders,
  CheckCircle,
  Globe,
  BarChart3,
  ShieldCheck,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const standards = [
  {
    title: 'One In-House Team',
    icon: Users,
    body: 'Your social media strategy, content, publishing, and community management are coordinated through one in-house team. This reduces the disconnect that can happen when different parts of your social presence are handled by unrelated freelancers or vendors.',
    telemetry: { speed: 'Single Team', tag: 'Full Control', score: 'P0 Sync' },
  },
  {
    title: 'Platform-Specific Strategy',
    icon: Sliders,
    body: 'We do not treat every platform as the same. Content is planned around each platform\'s audience, format, communication style, and role within your marketing strategy.',
    telemetry: { speed: 'Format Native', tag: 'Tailored Mix', score: 'High Relevancy' },
  },
  {
    title: 'Client Approval Before Publishing',
    icon: CheckCircle,
    body: 'You remain in control of your brand communication. Content is prepared for your review and approval before it is published, so you know what is going live under your brand name.',
    telemetry: { speed: 'Client Gate', tag: 'Pre-Approved', score: '100% Owned' },
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    body: 'We work with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. This allows us to account for differences in audience behavior, language, culture, market positioning, and platform usage. For Bangladeshi businesses, we can also develop Bangla-English content where it fits the audience and brand.',
    telemetry: { speed: 'Global Ready', tag: 'Bilingual', score: 'Cultural Fit' },
  },
  {
    title: 'Transparent Reporting',
    icon: BarChart3,
    body: 'You receive clear performance reporting with context around what the numbers mean. Instead of focusing only on follower counts, we look at the metrics that matter to your selected platforms and business objectives.',
    telemetry: { speed: 'Monthly Cycle', tag: 'Audit Grade', score: 'Actionable' },
  },
  {
    title: 'No Vanity-Metric Promises',
    icon: ShieldCheck,
    body: 'We do not promise a specific follower count, engagement rate, or viral result. Platform algorithms, audience behavior, competition, content quality, offers, and market conditions all influence social performance. Our focus is consistent execution, useful content, active community management, measurement, and continuous improvement.',
    telemetry: { speed: 'Defensible', tag: 'Honest SLA', score: 'Sustainable' },
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why Choose Framecipher for Social Media Management.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Content, publishing, community care, and reporting coordinated by one in-house team rather than passed between separate vendors.
          </p>
        </div>

        {/* 6 Standards Nuxt Module Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((standard, index) => {
            const Icon = standard.icon
            return (
              <article
                key={standard.title}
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
                      Advantage 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {standard.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {standard.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{standard.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{standard.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{standard.telemetry.score}</span>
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
