'use client'

import React from 'react'
import { Target, Users, FilterX, Sparkles, Unlink, Layers, Activity } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const problemIcons = [Target, Users, FilterX, Sparkles, Unlink, Layers, Activity]

const problems = [
  {
    title: 'Poor ICP Definition',
    body: [
      'A LinkedIn campaign cannot target the right professional audience if the business has not clearly defined whom it wants to acquire. We translate the sales team’s understanding of the ideal customer into practical targeting criteria.',
    ],
  },
  {
    title: 'Overly Broad Professional Targeting',
    body: [
      'Adding more job titles, industries, and company sizes does not automatically produce a better audience. We review whether targeting reflects the actual customer profile and buying committee without creating unnecessary audience fragmentation.',
    ],
  },
  {
    title: 'High Lead Volume but Low Lead Quality',
    body: [
      'A large number of submissions can hide a weak campaign. We evaluate leads against the business’s actual qualification criteria so reporting can distinguish between form volume and commercially relevant prospects.',
    ],
  },
  {
    title: 'Weak B2B Creative & Messaging',
    body: [
      'Professional audiences still need a reason to engage. We identify whether the campaign clearly communicates the problem, value, proof, differentiation, and next step for the audience being targeted.',
    ],
  },
  {
    title: 'Campaigns Disconnected From Sales',
    body: [
      'Stopping measurement at the form submission makes it difficult to understand whether advertising is producing useful opportunities. Where CRM or qualified-lead data is available, we connect campaign measurement with the downstream sales process.',
    ],
  },
  {
    title: 'Fragmented Account Structure',
    body: [
      'Too many campaigns or narrow audience segments can divide budget and make performance harder to interpret. We consolidate or restructure campaigns where the available data and objectives support a simpler account structure.',
    ],
  },
  {
    title: 'Weak Conversion & Attribution Measurement',
    body: [
      'Incomplete tracking can lead to misleading reporting and weaker optimization signals. We review the Insight Tag, conversion definitions, CRM or CAPI connections, UTM structure, and data flow where applicable.',
    ],
  },
]

export default function ProblemsWeFix() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Modality E: Sticky Diagnostic Anchor (5 cols) + Problem Cards (7 cols) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Common LinkedIn Ads Problems We Fix.
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Underperforming LinkedIn accounts are usually not failing because the platform is weak. They are failing because of targeting, creative, structure, or measurement problems inside the account.
            </p>

            {/* Diagnostic Audit Anchor Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Not sure which problem your account has?
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Every engagement starts with an account review that identifies what is actually happening before any changes are made.
              </p>
              <div className="pt-2">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                  Get Your Account Reviewed &rarr;
                </PosterButton>
              </div>
            </div>
          </div>

          {/* Right Column: 7 Structured Problem Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {problems.map((problem, index) => {
              const Icon = problemIcons[index % problemIcons.length]
              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {problem.title}
                  </h3>
                  <div className="space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {problem.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
