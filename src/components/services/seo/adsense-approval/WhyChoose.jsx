'use client'

import React from 'react'
import {
  ShieldCheck,
  Users2,
  Search,
  Globe,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const reasons = [
  {
    title: 'No Approval Guarantees or Shortcuts',
    icon: ShieldCheck,
    body: 'We do not sell “100% approval,” secret techniques, fixed article-count formulas, or artificial traffic strategies. Google makes the final decision, and its review remains outside any third-party provider’s control.',
    closing:
      'Our role is to prepare your site as thoroughly as possible and give you an honest assessment before you submit.',
    speed: 'Ethical',
    tag: 'White-Hat',
    score: 'Compliant',
  },
  {
    title: 'One In-House SEO, Content & Development Team',
    icon: Users2,
    body: 'AdSense readiness often crosses several disciplines. Content quality, site structure, technical implementation, navigation, and SEO fundamentals can affect the overall condition of a website.',
    closing:
      'Our in-house team can address those areas together instead of treating approval as a single checklist item.',
    speed: 'In-House',
    tag: 'Full Team',
    score: 'Unified',
  },
  {
    title: 'Site-Specific Diagnosis',
    icon: Search,
    body: 'Your rejection may not have the same cause as another publisher’s rejection.',
    closing:
      'We review your actual website, available AdSense feedback, content, structure, and technical setup before recommending changes.',
    speed: 'Tailored',
    tag: 'Specific',
    score: 'Diagnosis',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    body: 'Framecipher is based in Bangladesh and works with businesses and publishers serving both local and international audiences.',
    closing:
      'That allows us to account for different languages, website models, audiences, and market requirements instead of applying one generic publishing template.',
    speed: 'Global Exp',
    tag: 'Multi-Market',
    score: 'BD & Intl',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why Choose Framecipher for AdSense Approval.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The final approval belongs to Google, so the honest value a team can add is a thorough
            review and real fixes.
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
