'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Sparkles } from 'lucide-react'

export default function Overview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            SEO That Turns Search Visibility Into Business Growth.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Search Engine Optimization is not simply about getting more visitors. It is about helping the right people find the right page when they are actively searching for a product, service, solution, or business.
          </p>
        </div>

        {/* 12-Column Responsive Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Descriptive Editorial Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <p>
                Framecipher connects technical SEO, search intent, content, website structure, authority, and conversion paths into one SEO strategy. Instead of optimizing isolated pages or chasing rankings without context, we look at how your entire website can attract and convert relevant search demand.
              </p>
              <div className="h-px w-full bg-white/[0.06]" />
              <p>
                We work with startups, SMEs, ecommerce businesses, B2B companies, SaaS businesses, and established brands in Bangladesh and international markets. We begin by identifying the opportunities and limitations that matter most, then prioritize the work based on search potential, business value, and implementation requirements.
              </p>
            </div>
          </div>

          {/* Right Column: Free SEO Audit Action Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] shadow-xl before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Sparkles className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                See Where Your Website Actually Stands
              </h3>

              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We review the factors limiting your organic visibility and identify the search opportunities that matter to your business before any work begins.
              </p>

              <div className="mt-8 border-t border-white/[0.06] pt-6">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                  Get a Free SEO Audit &rarr;
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
