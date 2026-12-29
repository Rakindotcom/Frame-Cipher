'use client'

import React from 'react'
import { TrendingUp, MousePointerClick, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const salesCopyPoints = [
  'Focuses on the persuasive argument',
  'Can work across multiple formats',
  'Covers offers, proof, objections and sales messaging',
  'Can support B2B and consumer sales',
  'Can become a proposal, script or sales document',
]

const landingPagePoints = [
  'Focuses on the landing-page experience',
  'Built specifically for a landing page',
  'Covers page structure, message flow and CTA hierarchy',
  'Usually tied to a specific page and traffic context',
  'Remains a page-based deliverable',
]

export default function VsLandingPage() {
  return (
    <section
      id="vs-landing-page"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Sales Copy vs Landing Page Copywriting
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              These services overlap, but they are not identical. Landing Page Copywriting is a format. Sales Copywriting is the persuasion argument. The two services can also work together.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/services/content-writing/landing-page-copy" variant="outline">
              Explore Landing Page Copywriting
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Sales Copywriting
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
              {salesCopyPoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <MousePointerClick className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Landing Page Copywriting
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
              {landingPagePoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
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
