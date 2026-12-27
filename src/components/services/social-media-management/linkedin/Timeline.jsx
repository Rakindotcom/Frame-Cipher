'use client'

import React from 'react'
import { Search, Mic, Layers, RefreshCw, Check } from 'lucide-react'

const phases = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Audit',
    paragraphs: [
      'We begin with a review of your Company Page, executive profiles, existing content, audience, competitors, and business objectives.',
      'This gives us a clear starting point before publishing new content.',
    ],
  },
  {
    number: '02',
    icon: Mic,
    title: 'Strategy & Voice Development',
    paragraphs: [
      'We develop your LinkedIn positioning, content pillars, audience direction, and content framework.',
      "For executive management, this stage also includes understanding the executive's voice, expertise, experience, preferred topics, and communication style.",
    ],
  },
  {
    number: '03',
    icon: Layers,
    title: 'First Content Cycle',
    paragraphs: [
      'After strategy approval, we develop the first content batch and prepare the publishing workflow.',
      'The first cycle may take additional time if new profile assets, brand materials, executive interviews, or content-production resources are required.',
    ],
  },
  {
    number: '04',
    icon: RefreshCw,
    title: 'Ongoing Management & Optimization',
    paragraphs: [
      'After the initial setup, LinkedIn management continues through an agreed monthly cycle. This can include:',
    ],
    bullets: [
      'Content creation',
      'Publishing',
      'Community engagement',
      'Executive content',
      'Company Page management',
      'Reporting',
      'Performance analysis',
      'Strategy refinement',
    ],
    closing:
      'LinkedIn performance does not follow a guaranteed timetable. Audience response, industry competition, account history, content quality, market, and platform changes can all affect results.',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            LinkedIn Management Timeline
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The exact timeline depends on account condition, business complexity, executive availability, content requirements, approval speed, and production scope.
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
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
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
