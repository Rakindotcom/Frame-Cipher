'use client'

import React from 'react'

const pillars = [
  'Clear answers to real user questions',
  'Strong search intent alignment',
  'Structured and easy-to-understand content',
  'Entity and brand clarity',
  'Topical depth and supporting coverage',
  'Reliable and consistent source information',
  'Strong technical SEO foundations',
  'Competitor and prompt-level visibility analysis',
  'Ongoing measurement and refinement',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Improve Your Visibility Across AI Search &amp; Answer Experiences.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            AI Search Optimization is not about writing content for one specific AI platform.
            It is about making your website, brand, expertise, and supporting sources easier for
            modern search systems to understand, evaluate, and reference.
          </p>
          <p className="text-sm font-medium text-zinc-400 pt-2">
            Framecipher builds AI search strategies around:
          </p>
        </div>

        {/* 9 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((pillar, index) => (
            <div
              key={pillar}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-xs font-semibold text-purple-600 tracking-wider pt-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm sm:text-base font-medium leading-snug text-zinc-200">
                  {pillar}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Callout */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent space-y-3">
          <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
            We look at both your website and the broader information ecosystem around your brand.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
            The goal is to improve your visibility across AI-driven search experiences while
            strengthening the same content, technical, and authority foundations that support
            traditional organic search.
          </p>
        </div>
      </div>
    </section>
  )
}
