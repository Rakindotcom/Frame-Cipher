'use client'

import React from 'react'
import { ShieldCheck, ShieldAlert, Check, X } from 'lucide-react'

const qualityStandards = [
  'Clear',
  'Useful',
  'Well structured',
  'Audience-focused',
  'Natural to read',
  'Aligned with its purpose',
  'Consistent with the agreed brand voice',
  'Properly researched for the agreed scope',
  'Free from unnecessary filler',
  'Ready for the intended publishing environment',
]

const notGuaranteed = [
  'A specific Google ranking',
  'A specific amount of organic traffic',
  'A specific conversion rate',
  'A specific number of leads',
  'A specific sales volume',
  'Viral performance',
  'AI search visibility',
  'A specific ROI',
]

export default function QualityStandard() {
  return (
    <section
      id="quality-standard"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Our Content Quality Standard
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* What We Control */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <ShieldCheck
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                What We Control
              </h3>

              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We control the writing process, research approach within the agreed scope, structure, readability, brand alignment, SEO requirements where included, editing, and agreed revisions. We aim to deliver content that is:
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
                {qualityStandards.map((item) => (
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
            </div>
          </article>

          {/* What We Don't Guarantee */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <ShieldAlert
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                What We Don&apos;t Guarantee
              </h3>

              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Content can support search visibility, engagement, leads, and sales, but writing alone does not control the final outcome. We do not guarantee:
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
                {notGuaranteed.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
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
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
