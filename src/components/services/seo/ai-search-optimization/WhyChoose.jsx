'use client'

import React from 'react'
import {
  Search,
  Users2,
  Layers,
  Globe,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const reasons = [
  {
    title: 'Evidence-Based AI Visibility Strategy',
    icon: Search,
    speed: 'Empirical',
    tag: 'No Gimmicks',
    score: 'Factual Lift',
    body: 'We do not rely on claims that a specific formatting trick will make an AI platform cite your page. We test relevant queries, examine sources and competitors, review your existing content and entities, then recommend changes based on the evidence available.',
    points: [],
  },
  {
    title: 'SEO + Content + Development in One Team',
    icon: Users2,
    speed: 'Full-Stack',
    tag: 'SEO + Dev',
    score: 'Unified',
    body: 'AI Search Optimization touches more than content.',
    lead: 'It may require:',
    points: [
      'Technical SEO foundations',
      'Content strategy & restructuring',
      'Page development & performance',
      'Structured schema data',
      'Internal linking silos',
      'Entity information modeling',
    ],
    closing: 'Framecipher keeps these areas connected through one in-house workflow.',
  },
  {
    title: 'Entity + Content + Source Strategy',
    icon: Layers,
    speed: 'Tri-Pillar',
    tag: 'Holistic',
    score: 'Graph Model',
    body: 'A strong AI-search strategy cannot rely on one page alone.',
    lead: 'We connect:',
    points: [
      'Content & answers',
      'Entities & authors',
      'Brand information',
      'Third-party sources',
      'Technical accessibility signals',
      'Topical coverage silos',
    ],
    closing: 'This gives the business a more complete AI-search presence.',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    speed: 'Global Exp',
    tag: 'Multi-Market',
    score: 'BD & Global',
    body: 'Framecipher is based in Dhaka and supports businesses in Bangladesh and international markets. We can adapt AI-search research to local, multilingual, international, ecommerce, B2B, professional, and service-business contexts.',
    points: [],
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why Choose Framecipher for AI Search Optimization.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Evidence-driven AI search work that stays connected across content, technical, and brand strategy.
          </p>
        </div>

        {/* 4 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Pillar 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {reason.body}
                  </p>

                  {reason.lead && (
                    <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {reason.lead}
                    </p>
                  )}

                  {reason.points.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {reason.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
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
