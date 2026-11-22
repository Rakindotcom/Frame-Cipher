'use client'

import React from 'react'
import {
  ListFilter,
  FileCheck2,
  Sliders,
  Calendar,
  Presentation,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const deliverables = [
  {
    title: 'Prioritized Findings',
    icon: ListFilter,
    lead: "We don't present every issue as equally important. Each significant finding is prioritized according to:",
    points: [
      'Likely SEO impact',
      'Affected pages or templates',
      'Business importance',
      'Search visibility opportunities',
      'Implementation complexity',
      'Urgency of remediation',
    ],
    summary: 'Helps your team focus on high-yield fixes that move the needle first.',
    telemetry: { speed: 'Severity Tier', tag: 'Impact First', score: 'P01' },
  },
  {
    title: 'Evidence & Impact Analysis',
    icon: FileCheck2,
    lead: 'Every important recommendation has clear reasoning behind it. Findings include:',
    points: [
      'What we found & where we found it',
      'Raw data & supporting evidence',
      'Why it matters to search engines',
      'Which exact URLs/templates are affected',
      'Potential SEO and revenue impact',
    ],
    summary: 'Makes findings actionable for marketers, developers, and founders alike.',
    telemetry: { speed: 'Raw Telemetry', tag: 'URL Scoped', score: 'P01' },
  },
  {
    title: 'Effort & Implementation Guidance',
    icon: Sliders,
    lead: 'Not every fix requires the same engineering resources. We separate:',
    points: [
      'Quick wins (hours to deploy)',
      'Medium-effort optimizations',
      'Technical infrastructure projects',
      'Content team assignments',
      'Developer-heavy code changes',
      'Ongoing authority opportunities',
    ],
    summary: 'Written clearly enough for any in-house developer or partner to execute.',
    telemetry: { speed: 'Dev Tasks', tag: 'Quick Wins', score: 'P02' },
  },
  {
    title: '30/60/90-Day Action Roadmap',
    icon: Calendar,
    lead: 'A long audit can become difficult to execute without a sequence. We organize recommendations into:',
    points: [
      'First 30 Days: Critical technical errors & crawl stabilization',
      'Next 60 Days: Content intent, internal linking & cannibalization',
      'Next 90 Days: Authority growth, topical expansion & AI search scaling',
    ],
    summary: "Roadmap is customized to your site's actual condition, not a rigid template.",
    telemetry: { speed: 'Roadmap', tag: 'Quarterly', score: 'P01' },
  },
  {
    title: 'Findings Walkthrough',
    icon: Presentation,
    lead: 'We review the core audit findings directly with your team in a live walkthrough covering:',
    points: [
      'What matters most vs what can wait',
      'Which fixes require engineering coordination',
      'Tasks content writers can execute immediately',
      'Opportunities with highest commercial potential',
      'Clear, definitive next steps',
    ],
    summary: 'Ensures total alignment before implementation begins.',
    telemetry: { speed: 'Live Video', tag: 'Handover', score: 'P01' },
  },
]

export default function Deliverables() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What We Deliver in an SEO Audit.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            An SEO audit is only valuable when the output can guide real decisions.
          </p>
        </div>

        {/* 5 Deliverables Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Deliverable 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4 space-y-3">
                  <p className="font-mono text-[11px] text-zinc-400 leading-relaxed">
                    <span className="text-purple-600 mr-1.5 font-bold">→</span>{item.summary}
                  </p>

                  {/* Modality B Nuxt Module Telemetry Footer (§21.8 & §22.2) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Tag">
                        <Star className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Priority">
                        <Activity className="h-3 w-3 text-purple-600" />
                        <span>{item.telemetry.score}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                      <span>&gt;_</span>
                    </div>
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
