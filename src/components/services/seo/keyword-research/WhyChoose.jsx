'use client'

import React from 'react'
import { Target, Compass, Code2, Globe2, Download, Star, Activity } from 'lucide-react'

const reasons = [
  {
    number: '01',
    icon: Target,
    speed: 'Feasibility First',
    tag: 'Honest Ranking',
    score: 'High Win-Rate',
    title: 'Realistic Ranking Potential',
    description:
      'We do not build strategies around thousands of high-volume terms simply because a tool says they have demand. We evaluate the competitive environment, your domain authority, and the actual effort required to compete. The result is a practical, defensible keyword strategy for established and growing websites alike.',
  },
  {
    number: '02',
    icon: Compass,
    speed: 'Intent First',
    tag: 'SERP Analysis',
    score: 'Zero Waste',
    title: 'Search Intent Before Search Volume',
    description:
      'Search volume tells you how often a term is queried; it never tells you what the searcher expects. We evaluate live SERP layouts and user intent before assigning page targets, preventing costly situations where world-class content is written for the wrong intent.',
  },
  {
    number: '03',
    icon: Code2,
    speed: 'Full-Stack',
    tag: 'SEO + Dev',
    score: 'Zero Friction',
    title: 'SEO + Content + Development in One Team',
    description:
      'Keyword decisions directly govern URL architecture, faceted navigation, internal linking graphs, and technical template schemas. Framecipher integrates SEO, content writing, and web engineering under one roof so research seamlessly converts into code and copy.',
  },
  {
    number: '04',
    icon: Globe2,
    speed: 'Dual Context',
    tag: 'Global / Local',
    score: '20+ Countries',
    title: 'Bangladesh & International Research Experience',
    description:
      'Headquartered in Dhaka and active across global markets (US, UK, Australia, Canada, UAE), we adapt research to local, national, multilingual, and international search landscapes instead of blindly projecting Western search assumptions onto every market.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why Choose Framecipher for Keyword Research.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Keyword research is only valuable when it is rigorously honest about ranking opportunity, anchored in commercial intent, and structured for immediate implementation.
          </p>
        </div>

        {/* 2x2 Grid of Advantage Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Advantage {reason.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {reason.description}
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
      </div>
    </section>
  )
}
