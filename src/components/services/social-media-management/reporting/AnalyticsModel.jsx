'use client'

import React from 'react'
import { Activity, HelpCircle, Brain, RefreshCw, Check } from 'lucide-react'

const layers = [
  {
    title: 'What Happened?',
    icon: Activity,
    intro: ['The first layer is performance data.'],
    listHeading: 'Key questions:',
    items: [
      'What changed this month?',
      'What increased?',
      'What declined?',
      'Which content performed differently?',
    ],
    closing: [],
  },
  {
    title: 'Why Did It Happen?',
    icon: HelpCircle,
    intro: ['The second layer is interpretation.'],
    listHeading: 'Was the change connected to:',
    items: [
      'Content format?',
      'Topic?',
      'Campaign?',
      'Audience?',
      'Publishing pattern?',
      'Paid activity?',
      'Seasonality?',
      'External events?',
      'Platform-specific conditions?',
    ],
    closing: [
      'Not every change has one provable cause, so analysis should distinguish evidence from interpretation.',
    ],
  },
  {
    title: 'What Does It Mean?',
    icon: Brain,
    intro: ['A metric becomes useful when it changes your understanding of the account.'],
    listHeading: 'For example:',
    items: [
      'A post receiving high reach may show strong distribution but weak conversion intent.',
      'A smaller post with fewer views may generate more meaningful clicks or inquiries.',
    ],
    closing: ['The right conclusion depends on the business objective.'],
  },
  {
    title: 'What Should Change Next?',
    icon: RefreshCw,
    intro: ['The final layer is action.'],
    listHeading: 'The report should help determine what to:',
    items: ['Continue', 'Improve', 'Test', 'Reduce', 'Replace', 'Investigate'],
    closing: ['That is the difference between reporting and analytics.'],
  },
]

export default function AnalyticsModel() {
  return (
    <section
      id="analytics-model"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Good Social Media Analytics Actually Tells You
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A useful report should move through four questions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {layers.map((layer, idx) => {
            const Icon = layer.icon
            return (
              <article
                key={layer.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      Layer 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {layer.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {layer.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-4 font-mono text-xs text-zinc-400">
                    {layer.listHeading}
                  </p>

                  <ul className="mt-3 space-y-2 border-t border-white/[0.06] pt-4">
                    {layer.items.map((item) => (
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

                  {layer.closing.length > 0 && (
                    <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {layer.closing.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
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
