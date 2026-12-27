'use client'

import React from 'react'
import { Search, Users, CalendarDays, Film, Upload, LineChart, Check } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Channel & Business Audit',
    body: 'We start by understanding your current channel and business. Our review can cover:',
    bullets: [
      'Existing content',
      'Channel structure',
      'Branding',
      'Topics',
      'Titles',
      'Thumbnails',
      'SEO',
      'Audience',
      'Analytics',
      'Competitors',
      'Conversion opportunities',
    ],
  },
  {
    number: '02',
    icon: Users,
    title: 'Audience & Competitor Research',
    body: 'We research the people you want to reach and the content already competing for their attention. This helps identify:',
    bullets: [
      'Audience questions',
      'Content gaps',
      'Search opportunities',
      'Competitor topics',
      'Content formats',
      'Packaging patterns',
      'Market opportunities',
    ],
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Strategy & Content Planning',
    body: 'We turn the research into an actionable content plan. This can include:',
    bullets: [
      'Content pillars',
      'Topics',
      'Video formats',
      'Publishing cadence',
      'Shorts opportunities',
      'Long-form opportunities',
      'CTAs',
      'Content priorities',
    ],
  },
  {
    number: '04',
    icon: Film,
    title: 'Production & Approval',
    body: 'Content moves through an organized production workflow. Depending on the scope, this can include:',
    bullets: [
      'Brief',
      'Script',
      'Production',
      'Editing',
      'Thumbnail',
      'SEO',
      'Client Review',
      'Approval',
    ],
    closing: 'Client approval remains part of the process where required by the service agreement.',
  },
  {
    number: '05',
    icon: Upload,
    title: 'Publishing & Optimization',
    body: 'Approved videos are prepared and published according to the agreed schedule. We manage relevant upload elements, including:',
    bullets: [
      'Titles',
      'Descriptions',
      'Thumbnails',
      'Playlists',
      'Chapters',
      'End screens',
      'Publishing settings',
      'Related content connections',
    ],
  },
  {
    number: '06',
    icon: LineChart,
    title: 'Reporting & Continuous Improvement',
    body: 'Each reporting cycle turns performance data into practical next steps. We review:',
    bullets: [
      'What performed well',
      'What underperformed',
      'Which topics attracted viewers',
      'Where retention changed',
      'How packaging performed',
      'Which formats generated stronger response',
      'What should be tested next',
    ],
    closing: 'The strategy evolves as meaningful channel data becomes available.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Our YouTube Management Process Works
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A structured workflow keeps content aligned with your business goals and makes performance easier to evaluate.
          </p>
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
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

                  {step.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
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
