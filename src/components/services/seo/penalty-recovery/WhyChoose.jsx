'use client'

import React from 'react'
import {
  Search,
  Users2,
  FileCheck,
  Globe,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const reasons = [
  {
    title: 'Diagnosis Before Action',
    icon: Search,
    body: 'We do not start by removing content, deleting backlinks, or making large-scale changes simply because traffic dropped.',
    closing: 'We first establish what happened and why.',
    speed: 'Triage First',
    tag: 'Root Cause',
    score: 'Zero Guess',
  },
  {
    title: 'One In-House SEO, Content & Development Team',
    icon: Users2,
    body: 'Penalty and traffic-drop recovery can cross several disciplines.',
    closing:
      'Our in-house SEO, content, technical, and development capabilities allow us to investigate the website as a whole rather than treating every problem as a backlink or content issue.',
    speed: 'In-House',
    tag: 'Full Team',
    score: 'Unified',
  },
  {
    title: 'Evidence-Based Remediation',
    icon: FileCheck,
    body: 'Every major recommendation should have a reason behind it.',
    closing:
      'We connect findings to affected pages, data, Search Console evidence, policy requirements, technical conditions, or SERP observations so you understand what is being changed and why.',
    speed: 'Defensible',
    tag: 'Data-Backed',
    score: 'Documented',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    body: 'Framecipher is based in Bangladesh and supports businesses serving both local and international markets.',
    closing:
      'That includes websites targeting Bangladesh, English-speaking markets, multilingual audiences, and multi-country search demand.',
    speed: 'Global Exp',
    tag: 'Multi-Market',
    score: 'BD & Global',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why Choose Framecipher for Google Penalty Recovery.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The quality of a recovery depends on who structures the diagnosis and who executes the work. Four reasons clients trust ours.
          </p>
        </div>

        {/* 4 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Pillar 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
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
