'use client'

import React from 'react'
import { FilterX, Activity, Layers, MousePointerClick, ShoppingBag, X, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const problems = [
  {
    num: '01',
    icon: FilterX,
    title: 'Irrelevant Search Traffic',
    symptom: 'High click volume, zero phone calls or leads',
    body: 'Not every click is a useful click. We identify search terms that attract traffic without meaningful commercial intent and use negative keywords, match-type strategy, campaign restructuring, and targeting adjustments to reduce avoidable waste.',
    fix: 'Negative keyword mining & exact/phrase match intent isolation',
  },
  {
    num: '02',
    icon: Activity,
    title: 'Inaccurate Conversion Tracking',
    symptom: 'Inflated conversions or total data blackout',
    body: 'A campaign can appear successful or unsuccessful for the wrong reason when conversion data is incomplete, duplicated, misconfigured, or disconnected from the actual customer journey. We audit tracking before making major optimization decisions so the account is working with better signals.',
    fix: 'Server-side GTM audit, deduplication & Enhanced Conversions validation',
  },
  {
    num: '03',
    icon: Layers,
    title: 'Poor Campaign Structure',
    symptom: 'Budgets swallowed by one keyword; no control',
    body: 'Overly broad structures can make it difficult to control budgets and understand performance. Overly fragmented structures can create unnecessary complexity and divide data across too many campaigns. We restructure accounts around meaningful business objectives, search themes, products, services, and markets.',
    fix: 'Theme-based segmentation & controlled budget allocation silos',
  },
  {
    num: '04',
    icon: MousePointerClick,
    title: 'Weak Ad-to-Landing-Page Relevance',
    symptom: 'Low Quality Scores (1-4/10) & high CPC penalty',
    body: 'A relevant ad followed by an unrelated or difficult landing page creates friction. We review the path from search query to ad to landing page to conversion and identify mismatches that can weaken both user experience and campaign efficiency.',
    fix: 'Ad promise alignment, sub-second load times & conversion path optimization',
  },
  {
    num: '05',
    icon: ShoppingBag,
    title: 'Shopping Feed & Product Data Issues',
    symptom: 'Disapproved items, missing GTINs, zero impressions',
    body: 'Incorrect or incomplete product information can affect how products are understood, matched, and advertised. We review Merchant Center data and product-level issues alongside campaign performance so ecommerce optimization is not limited to bid changes.',
    fix: 'Merchant Center feed sanitization, attribute enrichment & margin tiering',
  },
]

export default function ProblemsWeFix() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Modality E: Sticky Diagnostic Anchor (5 cols) + Comparative Problem-to-Fix Ledger (7 cols) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Common Google Ads Problems We Fix.
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Many underperforming accounts are not failing because the offer is weak. They are failing because of structural, targeting, or tracking problems inside the account.
            </p>

            {/* Diagnostic Audit Anchor Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Not sure which problem is draining your budget?
              </h3>
              <p className="text-sm font-normal text-zinc-300 leading-relaxed">
                Every engagement starts with a comprehensive account audit that identifies what is actually happening with your search terms, tracking accuracy, Quality Scores, and ad spend before any changes are made.
              </p>
              <div className="pt-2">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                  Get Your Free Account Audit &rarr;
                </PosterButton>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Structured Problem → Fix Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {problems.map((problem) => {
              const Icon = problem.icon
              return (
                <div
                  key={problem.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-5 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {problem.num}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {problem.title}
                  </h3>

                  <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {problem.body}
                  </p>

                  {/* Comparative Symptom (X) vs Fix (Check) Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                    <div className="flex items-start gap-2.5">
                      <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          Symptom
                        </span>
                        <p className="text-sm font-normal text-zinc-300 leading-snug">
                          {problem.symptom}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          How We Fix It
                        </span>
                        <p className="text-sm font-normal text-zinc-200 leading-snug">
                          {problem.fix}
                        </p>
                      </div>
                    </div>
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
