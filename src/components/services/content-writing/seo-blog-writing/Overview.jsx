'use client'

import React from 'react'
import { Search, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const pillars = [
  "Match the searcher's actual intent",
  'Provide genuinely useful, reliable information',
  'Communicate clearly for people first',
  'Fit cleanly into your wider website architecture',
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              SEO Content Built to Be Found, Understood, and Useful
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Ranking is only part of the job.
              </p>
              <p>
                A page needs to match the searcher&apos;s intent, provide useful information, communicate clearly, and fit into the wider structure of your website.
              </p>
              <p className="text-zinc-300">
                Google&apos;s current guidance emphasizes helpful, reliable, people-first content rather than content created primarily to manipulate search rankings. SEO works best when it supports that goal instead of replacing it.
              </p>
              <p className="text-zinc-200">
                That is the approach behind our SEO and blog writing service.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your SEO Content Needs
              </PosterButton>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Search className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">People-First SEO</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                What every SEO article is built to do
              </h3>

              <ul className="mt-6 space-y-3.5 border-t border-white/[0.06] pt-6">
                {pillars.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
