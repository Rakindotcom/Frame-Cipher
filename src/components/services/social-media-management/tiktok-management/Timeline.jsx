'use client'

import React from 'react'
import { Search, Wrench, Clapperboard, RefreshCw, Clock, Check } from 'lucide-react'

const phases = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Audit',
    intro: 'We review:',
    bullets: [
      'TikTok account',
      'Business',
      'Audience',
      'Competitors',
      'Existing content',
      'Performance',
      'Goals',
    ],
    closing: 'We also collect the information required to build the first strategy.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Strategy & Content Setup',
    intro: 'We establish:',
    bullets: [
      'Content pillars',
      'Brand voice',
      'Creative direction',
      'Content calendar',
      'Initial topics',
      'Production requirements',
      'Approval workflow',
      'Reporting framework',
    ],
  },
  {
    number: '03',
    icon: Clapperboard,
    title: 'First Content Cycle',
    paragraphs: [
      'We create, review, approve, and publish the first batch of content.',
      'This establishes an initial performance baseline and gives the team early information about content response.',
    ],
  },
  {
    number: '04',
    icon: RefreshCw,
    title: 'Ongoing Management & Optimization',
    paragraphs: [
      'We continue with: Create → Publish → Measure → Learn → Improve.',
      'Performance patterns inform future topics, formats, hooks, creative directions, and content priorities.',
    ],
  },
]

const workflowSchedule = [
  { window: 'Week 1', detail: 'Account audit, business discovery, audience and competitor research' },
  { window: 'Week 1–2', detail: 'Strategy, content pillars, brand voice, content calendar, initial concepts' },
  { window: 'Week 2 onward', detail: 'Production, approval, publishing, and community management' },
  { window: 'Monthly', detail: 'Reporting, performance review, testing, and next-cycle optimization' },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            TikTok Management Timeline
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            TikTok management is an ongoing process rather than a one-time setup. The exact timeline depends on content volume, approval speed, production requirements, and account complexity.
          </p>
        </div>

        {/* 4-Card Modality B Timeline Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

                  {phase.intro && (
                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {phase.intro}
                    </p>
                  )}

                  {phase.paragraphs && (
                    <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {phase.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}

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

        {/* Typical Initial Workflow Ledger */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <h3 className="font-heading text-xl font-medium tracking-tight text-white">
              Typical Initial Workflow
            </h3>
            <Clock className="h-6 w-6 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSchedule.map((item) => (
              <div
                key={item.window}
                className="rounded-xl border border-white/[0.06] bg-[#18181B] p-4"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-purple-400 tabular-nums">
                  {item.window}
                </span>
                <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-200">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
