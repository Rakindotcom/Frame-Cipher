'use client'

import React from 'react'
import { Check, Calendar, Compass } from 'lucide-react'

const calendarItems = [
  'What will be published',
  'When it will be published',
  'Which format will be used',
  'Who may be responsible',
  'Which campaigns or dates it supports',
]

const strategyItems = [
  'Who the content is for',
  'What the business needs it to accomplish',
  'Which topics matter',
  'Which topics should come first',
  'How topics connect',
  'Which audience stage they support',
  'What should be created, updated, consolidated, or skipped',
  'How success will be measured',
]

export default function VsCalendar() {
  return (
    <section
      id="vs-calendar"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Content Strategy vs. Content Calendar
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The two are related, but they are not the same. Strategy creates the
            direction. The calendar turns that direction into action.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            A business can have a full calendar and still publish content that does not
            build toward a clear outcome. A strong strategy gives every important content
            decision a reason.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Calendar
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                Execution Tool
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              A Calendar Answers “When”
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              A content calendar organizes production. It tells your team:
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5 flex-1">
              {calendarItems.map((item) => (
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

            <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal text-zinc-300">
              A calendar keeps execution organized.
            </p>
          </article>

          <article className="group flex h-full flex-col rounded-2xl border border-purple-600/40 bg-[#141418] p-7 sm:p-8 transition-colors duration-200 hover:border-purple-500/60">
            <div className="flex items-center justify-between">
              <Compass
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-purple-400 tabular-nums">
                Strategic System
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              A Strategy Answers “Why, What &amp; For Whom”
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              A content strategy determines:
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5 flex-1">
              {strategyItems.map((item) => (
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

            <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal text-zinc-200">
              The calendar is therefore one output of the strategy, not the strategy
              itself.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
