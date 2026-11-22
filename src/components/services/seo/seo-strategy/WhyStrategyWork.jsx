'use client'

import React from 'react'
import { AutoLinks } from '../../../seo/AutoLinks'
import PosterButton from '../../../home/PosterButton'
import { Layers, UserCheck, Sliders, RefreshCw, Download, Star, Activity } from 'lucide-react'

const reasons = [
  {
    title: 'Tactics Without a Plan Rarely Compound',
    icon: Layers,
    speed: 'Systemic',
    tag: 'Compounding',
    score: 'High Impact',
    body: 'Random technical fixes, occasional content pieces, and sporadic link building each do a little, but without sequencing and prioritization, the sum is smaller than it should be.',
  },
  {
    title: 'Internal Teams Often Lack Senior SEO Judgment',
    icon: UserCheck,
    speed: 'Advisory',
    tag: 'Judgment',
    score: 'Senior-Led',
    body: 'A capable marketing team can execute well but still lack the strategic experience to know what actually matters most right now.',
  },
  {
    title: "Templates Don't Account for Your Actual Situation",
    icon: Sliders,
    speed: 'Customized',
    tag: 'Tailored',
    score: '100% Fit',
    body: 'A generic best-practices checklist ignores your specific competitive landscape, resource constraints, and business priorities.',
  },
  {
    title: 'Strategy Needs Revisiting, Not Just Writing',
    icon: RefreshCw,
    speed: 'Dynamic',
    tag: 'Quarterly',
    score: 'Evergreen',
    body: 'A roadmap built once and never reviewed again quietly goes stale as algorithms, competitors, and your own business priorities shift.',
  },
]

export default function WhyStrategyWork() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Your Business Needs Real SEO Strategy Work.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Execution without strategy tends to produce a lot of activity and not much direction.
          </p>
        </div>

        {/* 4 Reasons Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Reason 0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    <AutoLinks currentPath="/services/seo/seo-strategy" allowed={['/services/seo/link-building']}>
                      {reason.body}
                    </AutoLinks>
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{reason.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{reason.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{reason.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div>
            <h3 className="font-heading text-xl md:text-2xl font-semibold tracking-tight text-white">
              Start with a strategy session
            </h3>
            <p className="mt-2 max-w-2xl text-sm sm:text-base font-normal text-zinc-400">
              Clarify your biggest organic growth bottlenecks and define a sequenced roadmap before deploying further resources.
            </p>
          </div>
          <div className="mt-6 lg:mt-0 lg:shrink-0">
            <PosterButton href="/contact">
              Start With a Strategy Session &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
