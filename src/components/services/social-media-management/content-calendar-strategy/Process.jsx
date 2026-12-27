'use client'

import React from 'react'
import { Search, Layers, CalendarDays, ClipboardCheck, Workflow, LineChart, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Business & Content Audit',
    paragraphs: [
      'We begin by reviewing your business goals, existing social presence, current content, active platforms, campaigns, audience, brand direction, and existing planning process.',
      'If you already have a content calendar, we review how it is being used and where coordination can improve.',
    ],
  },
  {
    number: '02',
    icon: Layers,
    title: 'Strategy & Content Pillars',
    paragraphs: ['We establish the strategic foundation for the calendar. This can include:'],
    bullets: [
      'Audience priorities',
      'Content objectives',
      'Content pillars',
      'Messaging themes',
      'Platform roles',
      'Campaign priorities',
      'Content formats',
      'CTA direction',
    ],
    closing: 'The objective is to make the calendar useful for the business, not simply full.',
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Calendar & Campaign Planning',
    paragraphs: ['We translate the strategy into a coordinated publishing plan. The calendar can include:'],
    bullets: [
      'Topics',
      'Platforms',
      'Formats',
      'Dates',
      'Campaigns',
      'Content pillars',
      'CTAs',
      'Asset requirements',
      'Production deadlines',
      'Approval deadlines',
    ],
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Review & Approval',
    paragraphs: [
      'The planned content goes through the agreed review process before production or publishing.',
      'This gives stakeholders an opportunity to review campaign direction, important messages, dates, and content priorities before execution.',
    ],
  },
  {
    number: '05',
    icon: Workflow,
    title: 'Production Coordination',
    paragraphs: [
      'Once the plan is approved, we coordinate the required assets and platform-specific adaptations according to the agreed scope.',
      'This may involve content writing, design, video, repurposing, platform management, or coordination with your internal team.',
    ],
  },
  {
    number: '06',
    icon: LineChart,
    title: 'Performance Review & Optimization',
    paragraphs: [
      'After content is published, relevant performance signals can inform the next planning cycle.',
      'We review what audiences responded to, which content supported the intended objective, what needs improvement, and which ideas may deserve further development.',
    ],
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
              How Our Content Calendar &amp; Strategy Process Works
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Start Your Content Planning Project
            </PosterButton>
          </div>
        </div>

        {/* 6-Step Modality B Process Grid */}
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

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {step.bullets && step.bullets.length > 0 && (
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
                      {step.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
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

                  {step.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.closing}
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
