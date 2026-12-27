'use client'

import React from 'react'
import { Search, CalendarDays, PenTool, Send, LineChart, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Page Audit & Business Discovery',
    body: 'We begin by understanding your business before creating a content plan.',
    listLabel: 'We review:',
    bullets: [
      'Current Page setup',
      'Business information',
      'Existing content',
      'Audience',
      'Competitors',
      'Content performance',
      'Customer questions',
      'Reviews',
      'Messaging patterns',
      'Local or international market',
      'Existing content assets',
      'Business goals',
    ],
    closing: 'We then identify the highest-priority opportunities.',
  },
  {
    number: '02',
    icon: CalendarDays,
    title: 'Strategy & Content Planning',
    body: 'We turn the findings into a practical Facebook strategy.',
    listLabel: 'This may define:',
    bullets: [
      'Content pillars',
      'Posting cadence',
      'Content formats',
      'Brand voice',
      'Audience themes',
      'Promotional opportunities',
      'Educational topics',
      'Seasonal opportunities',
      'Community opportunities',
      'Customer questions',
      'Calls to action',
    ],
    closing: 'Your monthly content calendar gives the team a clear publishing direction.',
  },
  {
    number: '03',
    icon: PenTool,
    title: 'Content Creation & Client Approval',
    body: 'We create the agreed content and creative assets.',
    listLabel: 'Depending on your package, this can include:',
    bullets: [
      'Graphics',
      'Carousels',
      'Captions',
      'Reels',
      'Short-form videos',
      'Stories',
      'Promotional creatives',
    ],
    closing: 'Your approval workflow is built into the process where required.',
  },
  {
    number: '04',
    icon: Send,
    title: 'Publishing & Community Management',
    body: 'Once approved, content is scheduled and published according to the agreed calendar.',
    listLabel: 'We also monitor relevant:',
    bullets: [
      'Comments',
      'Messages',
      'Reviews',
      'Community interactions',
      'Customer questions',
      'Moderation issues',
    ],
    closing: 'Urgent or sensitive matters are escalated according to the agreed process.',
  },
  {
    number: '05',
    icon: LineChart,
    title: 'Reporting & Ongoing Optimization',
    body: 'At the end of each reporting period, we review what happened.',
    listLabel: 'We identify:',
    bullets: [
      'What performed well',
      'What underperformed',
      'Which formats worked',
      'Which topics generated interaction',
      'What customers asked about',
      'Where engagement improved or declined',
      'What should change next',
    ],
    closing: 'The next content cycle is informed by these findings.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              How Our Facebook Management Process Works
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Start Your Facebook Management Plan
            </PosterButton>
          </div>
        </div>

        {/* 5-Step Modality B Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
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
                      Phase {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <p className="mb-3 font-mono text-xs text-zinc-400">{step.listLabel}</p>
                    <ul className="space-y-2">
                      {step.bullets.map((bullet) => (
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
                  </div>

                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.closing}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
