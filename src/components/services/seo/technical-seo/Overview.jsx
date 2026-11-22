'use client'

import React from 'react'
import { Terminal, ShieldAlert, Cpu } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

export default function Overview() {
  return (
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Technical SEO That Fixes What Holds Rankings Back
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Strong content cannot perform to its full potential when technical problems prevent search engines from accessing, rendering, or indexing important pages.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Full Verbatim Paragraphs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-zinc-300">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-5 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <p>
                We start by identifying the issues that matter most to your website instead of applying the same checklist to every project. Our technical SEO work connects website infrastructure with search visibility, user experience, and long-term SEO performance.
              </p>
              <p className="text-zinc-400">
                From crawl and indexation problems to Core Web Vitals, structured data, JavaScript rendering, and technical migrations, we focus on practical fixes that can be implemented and verified.
              </p>
            </div>

            {/* Quick architectural signals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="group relative rounded-xl border border-white/[0.08] bg-[#121214] p-5 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-400">
                  <ShieldAlert className="h-4 w-4 text-purple-600" aria-hidden="true" />
                  <span>Evidence-Based Fixes</span>
                </div>
                <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                  Every recommendation is backed by real server, crawl, or rendering data rather than arbitrary checklist scores.
                </p>
              </div>

              <div className="group relative rounded-xl border border-white/[0.08] bg-[#121214] p-5 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-400">
                  <Cpu className="h-4 w-4 text-purple-600" aria-hidden="true" />
                  <span>Direct Developer Handoff</span>
                </div>
                <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                  We write the code or deliver pull requests directly to your repo, closing the gap between audit and live deployment.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Diagnosis Card (5 cols) */}
          <div className="lg:col-span-5 relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-purple-400">
              <Terminal className="h-4 w-4 text-purple-600" aria-hidden="true" />
              <span>Full Technical Audit</span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white leading-snug">
              See what is actually blocking your rankings
            </h3>

            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              We review crawlability, indexation, performance, and architecture to identify the technical issues holding back your organic visibility before any work begins.
            </p>

            <div className="border-t border-white/[0.08] pt-6">
              <PosterButton href="/contact" variant="primary">
                Get Free Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
