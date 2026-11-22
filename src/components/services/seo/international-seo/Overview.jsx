'use client'

import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const journeySteps = [
  'Identify markets with meaningful search demand and commercial opportunity',
  'Research country-specific keywords, terminology, and search intent',
  'Choose a scalable website structure for countries and languages',
  'Connect regional and language versions with the right technical signals',
  'Localize content instead of relying on direct translation',
  'Improve technical performance across target markets',
  'Build relevant authority in priority countries',
  'Track visibility, traffic, leads, and conversions by market',
  'Create a framework that supports future market expansion',
]

export default function Overview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Market Architecture // Expansion Journey
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            International SEO Built for New Markets, Local Search Intent &amp; Sustainable Growth.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            International SEO should connect your business with the right searchers in the right markets. People searching for the same product or service in Bangladesh, the USA, the UK, or the UAE may use different terminology, search with different intent, and expect different information. A strategy that works in one country may not work the same way in another. Framecipher builds international SEO strategies around the complete market journey:
          </p>
        </div>

        {/* 9 Journey Steps Grid - Modality B Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {journeySteps.map((step, index) => (
            <div
              key={index}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    Step {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-purple-600/60 transition-colors duration-200 group-hover:bg-purple-600" />
                </div>
                <p className="mt-6 font-heading text-base sm:text-lg font-medium leading-snug text-white">
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Objective Box */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.14] relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="flex items-start gap-3.5 mb-3">
            <CheckCircle2 className="h-6 w-6 text-purple-600 shrink-0 mt-0.5" />
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              The objective is not simply to rank in more countries.
            </h3>
          </div>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-4xl pl-9">
            It is to build a search presence that remains technically sound, locally relevant, and commercially useful as your international footprint grows.
          </p>
        </div>

        {/* Consultation Callout */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold block">
              See where you stand // Diagnostic Scope
            </span>
            <h3 className="mt-2 font-heading text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-white">
              Start with a free international consultation
            </h3>
            <p className="mt-2 max-w-3xl text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
              We review your current international setup and recommend where the work will have the most impact first.
            </p>
          </div>
          <div className="mt-6 lg:mt-0 lg:shrink-0">
            <PosterButton href="/contact">
              Get Free Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
