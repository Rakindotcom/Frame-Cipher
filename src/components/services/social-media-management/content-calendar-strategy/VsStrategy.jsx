'use client'

import React from 'react'
import { Compass, CalendarDays, GitMerge, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const strategyPoints = [
  'Who you want to reach',
  'What your audience needs',
  'What your brand should communicate',
  'Which topics support your positioning',
  'Which content pillars matter',
  'Which platforms have a role',
  'Which business goals content should support',
  'What actions audiences should take',
  'Which campaigns deserve priority',
]

const calendarPoints = [
  'Topics',
  'Dates',
  'Platforms',
  'Formats',
  'Campaigns',
  'Content pillars',
  'CTAs',
  'Required assets',
  'Production deadlines',
  'Approval stages',
  'Publishing sequence',
]

export default function VsStrategy() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Content Calendar vs. Content Strategy
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Content strategy and content calendars are closely connected, but they serve different purposes.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Content Strategy
            </PosterButton>
          </div>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* What Content Strategy Decides */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Compass
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                What Content Strategy Decides
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Content strategy establishes the direction behind your content. It helps determine:
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
                {strategyPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-200">
                In simple terms, content strategy answers: What should we communicate, to whom, and why?
              </p>
            </div>
          </article>

          {/* What the Content Calendar Organizes */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <CalendarDays
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                What the Content Calendar Organizes
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                The content calendar turns those strategic decisions into an execution plan. It organizes:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {calendarPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-200">
                The calendar answers: What are we publishing, where, and when?
              </p>
            </div>
          </article>
        </div>

        {/* How They Work Together */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <GitMerge className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
          </div>

          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            How They Work Together
          </h3>
          <p className="mt-3 max-w-4xl text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Strategy provides the direction. The calendar provides the execution framework. A useful content system connects both. That means your team is not simply scheduling posts. It is working from a defined content direction that can be reviewed, adjusted, and improved over time.
          </p>
        </div>
      </div>
    </section>
  )
}
