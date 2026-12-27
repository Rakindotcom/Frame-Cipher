'use client'

import React from 'react'
import { CheckCircle2, ShieldOff, Check, X } from 'lucide-react'

const weControl = [
  'LinkedIn strategy',
  'Audience research',
  'ICP research',
  'Competitor research',
  'Content planning',
  'Company Page management',
  'Executive content',
  'Voice development',
  'Thought leadership',
  'Profile and Page optimization',
  'Publishing workflow',
  'Community management within the agreed scope',
  'Employee advocacy support',
  'Reporting',
  'Testing',
  'Content refinement',
  'Approval workflow',
  'Communication',
  'Project coordination',
]

const weDontGuarantee = [
  'Viral posts',
  'A specific follower count',
  'A fixed number of impressions',
  'A specific engagement rate',
  'Guaranteed leads',
  'Guaranteed sales',
  'Guaranteed revenue',
  'A specific number of connections',
  'Guaranteed algorithmic distribution',
]

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Commit to
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We focus on the parts of LinkedIn management our team can directly control while keeping expectations realistic.
          </p>
        </div>

        {/* 2-Column Comparative Ledger */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* What We Control */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <CheckCircle2
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>

            <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              What We Control
            </h3>
            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              We can control and improve:
            </p>

            <ul className="mt-6 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
              {weControl.map((item) => (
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
          </article>

          {/* What We Don't Guarantee */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <ShieldOff
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>

            <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              What We Don&apos;t Guarantee
            </h3>
            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              We do not guarantee:
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
              {weDontGuarantee.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-normal text-zinc-300"
                >
                  <X
                    className="h-4 w-4 text-rose-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
