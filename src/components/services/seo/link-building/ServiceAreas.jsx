'use client'

import React from 'react'
import { MapPin, Globe2, CheckCircle2 } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const bdFactors = [
  'Bangladeshi business context',
  'Local industry websites',
  'Relevant regional publications',
  'Local directory opportunities',
  'Bangla & English content environments',
  'Customer geography across divisions',
  'Industry-specific professional references',
  'International reach for export-oriented businesses',
]

const intlFactors = [
  'Target country market dynamics (US, UK, CA, AU, UAE)',
  'Customer location and local trust signals',
  'Regional terminology and dialect alignment',
  'Tier-1 industry & sector publications',
  'Market-specific digital media ecosystems',
  'Local business entity references',
  'Geographic audience intent screening',
  'International thought-leadership opportunities',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header - Pure Unobstructed Heading */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Off-Page SEO for{' '}
            <span className="text-purple-600">Bangladesh & International Markets.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Relevant publications and industry ecosystems differ meaningfully by market. We adapt prospecting and outreach to the actual regions and audiences your business serves.
          </p>
        </div>

        {/* Section 13 Continuum Matrix - Shared 1px Hairlines */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-white/[0.08] md:grid-cols-2">
          {/* Bangladesh Domestic Reach */}
          <div className="group relative flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors hover:border-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
                    DOMESTIC_REACH // BANGLADESH
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    Bangladesh Market
                  </h3>
                </div>
                <MapPin className="h-8 w-8 text-purple-600 strokeWidth={1.75} transition-transform duration-300 group-hover:scale-110" />
              </div>

              <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                For Bangladeshi businesses, off-page SEO encompasses relevant local publications, trade bodies, business directories, regional media, and niche websites. Local citation work is handled meticulously so listings remain accurate rather than becoming a mass-submission exercise.
              </p>

              <div className="mt-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap shrink-0">
                  Regional Focus Factors:
                </span>
                <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                  {bdFactors.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* International Global Execution */}
          <div className="group relative flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors hover:border-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
                    GLOBAL_EXECUTION // INTERNATIONAL
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    International Markets
                  </h3>
                </div>
                <Globe2 className="h-8 w-8 text-purple-600 strokeWidth={1.75} transition-transform duration-300 group-hover:scale-110" />
              </div>

              <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                For businesses targeting the US, UK, Australia, Canada, or UAE, publisher selection transforms with each territory. We evaluate audience demographics, regional editorial standards, and industry publications rather than attempting to translate a Bangladesh publisher list.
              </p>

              <div className="mt-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap shrink-0">
                  International Focus Factors:
                </span>
                <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                  {intlFactors.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scope Strip */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <p className="max-w-2xl text-sm sm:text-base text-zinc-300 leading-relaxed">
            Need outreach tailored specifically to your customer geography? We build custom publisher lists reflecting the exact media ecosystem of your target market.
          </p>
          <div className="shrink-0">
            <PosterButton href="/contact">
              Get Free Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
