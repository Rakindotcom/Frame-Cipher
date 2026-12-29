'use client'

import React from 'react'
import { Check, Clock, RefreshCw, ShieldCheck } from 'lucide-react'

const timelineFactors = [
  'Customer availability',
  'Interview scheduling',
  'Data availability',
  'Number of stakeholders',
  'Revision requirements',
  'Client approval',
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Timeline, Revisions &amp; Approval
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A standard case study typically takes 2–3 weeks from initial scoping to final
            delivery. Multi-case-study projects usually require additional time because
            each story involves separate research and approval.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Clock
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                2–3 Weeks
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              What Affects the Timeline
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              The exact timeline depends on:
            </p>

            <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
              {timelineFactors.map((factor) => (
                <li
                  key={factor}
                  className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{factor}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <RefreshCw
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                02
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              Revisions
            </h3>
            <div className="mt-3 space-y-4 text-sm font-normal leading-relaxed text-zinc-300">
              <p>
                The agreed number of revision rounds should be defined in the project
                scope before work begins.
              </p>
              <p>
                Additional revisions or substantial changes in scope may require a revised
                timeline or quotation.
              </p>
            </div>
          </article>

          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <ShieldCheck
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                03
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              Approval
            </h3>
            <div className="mt-3 space-y-4 text-sm font-normal leading-relaxed text-zinc-300">
              <p>
                We can coordinate the approval process with your team and, where required,
                the featured customer. Customer approval can also affect the final
                delivery date. We plan for that review stage rather than treating approval
                as an afterthought.
              </p>
              <p>
                The final publication should only use customer information, quotes, and
                results that have the appropriate permission.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
