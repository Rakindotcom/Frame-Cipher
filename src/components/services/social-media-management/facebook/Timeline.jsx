'use client'

import React from 'react'
import { Search, Wrench, RefreshCw, Check } from 'lucide-react'

const phases = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Page Audit',
    paragraphs: [
      'We review your Page, business information, existing content, audience, competitors, and current performance.',
      'The initial audit typically takes a few business days after receiving the required access and information.',
    ],
  },
  {
    number: '02',
    icon: Wrench,
    title: 'First-Month Setup',
    paragraphs: ['The first month focuses on establishing:'],
    bullets: [
      'Page improvements',
      'Content pillars',
      'Content calendar',
      'Brand voice',
      'Creative direction',
      'Publishing workflow',
      'Community process',
      'Reporting structure',
    ],
    closing:
      'Depending on scope and approval speed, initial setup and content preparation can take approximately 1–2 weeks.',
  },
  {
    number: '03',
    icon: RefreshCw,
    title: 'Ongoing Management & Optimization',
    paragraphs: [
      'Facebook management is an ongoing process.',
      'Each month, we publish, monitor, report, learn, and refine the strategy based on available data and business priorities.',
    ],
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Facebook Management Timeline
          </h2>
        </div>

        {/* 3-Column Modality B Timeline Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      Phase {phase.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {phase.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {phase.bullets && phase.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {phase.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {phase.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {phase.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
