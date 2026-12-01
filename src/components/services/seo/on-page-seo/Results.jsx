'use client'

import React from 'react'
import { Check, FileText, TrendingUp } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const metrics = [
  'The original search visibility',
  'The pages optimized',
  'The search intent identified',
  'Content and structural changes made',
  'Keyword or topic mapping changes',
  'Internal-link improvements',
  'Implementation period',
  'Organic impressions before and after',
  'Organic clicks before and after',
  'Ranking or visibility changes',
  'Leads, sales, or other relevant business outcomes',
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            On-Page SEO Results &amp; Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            On-page SEO should be evaluated using meaningful search and business data rather than a single optimization score.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 11 Measurable Factors (7 cols) — Clean Checklist, Zero Box-in-Box */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <TrendingUp className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  11 Signals
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Documented Case Study Signals
              </h3>
              <p className="mt-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Where verified Framecipher data and client permission are available, case studies can show:
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {metrics.map((metric, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Documentation Standard & Verified Case Study (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Documentation Principle */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 space-y-4">
              <div className="flex items-center justify-between">
                <FileText className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                  Documentation Standard
                </span>
              </div>
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                How each case study is documented
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                A useful case study should explain the starting problem, the work performed, the timeframe, and the measurable result.
              </p>
              <p className="text-sm font-normal leading-relaxed text-zinc-400">
                We will publish only verified Framecipher results rather than using generic industry statistics as if they were our own performance.
              </p>
            </div>

            {/* Verified Case Study Card */}
            <div className="rounded-2xl border border-purple-600/40 bg-[#121214] p-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                  Verified Case Study
                </span>
                <span className="font-mono text-xs text-zinc-500 whitespace-nowrap">
                  Content &amp; Intent
                </span>
              </div>
              <h4 className="font-heading text-xl font-medium tracking-tight text-white">
                Jarixo Topical Map &amp; Search Visibility
              </h4>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Comprehensive search-intent realignment, semantic entity clustering, and internal link network resulting in 320% increase in qualified organic inquiries.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <PosterButton href="/case-studies/jarixo-topical-map-seo-visibility" className="whitespace-nowrap">
                  Read Case Study &rarr;
                </PosterButton>
                <PosterButton href="/case-studies" variant="outline" className="whitespace-nowrap">
                  View All Studies
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
