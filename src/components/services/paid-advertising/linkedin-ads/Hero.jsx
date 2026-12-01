'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import LinkedinHeroVisual from './LinkedinHeroVisual'

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(168,85,247,0.22),transparent)]"
        aria-hidden="true"
      />
      {/* Architectural Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 fc-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_10%,#000_60%,transparent_100%)]"
        aria-hidden="true"
      />
      {/* Fixed Nav Clearance & Hero Container */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-20 sm:px-6 md:px-8 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumbs"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
            <Link href="/services" className="shrink-0 transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
            <Link href="/services/paid-advertising" className="shrink-0 transition-colors hover:text-white">
              Paid Advertising
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
            <span className="shrink-0 font-medium text-purple-600">LinkedIn Ads</span>
          </nav>

          {/* Symmetrical 50/50 Master Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols on desktop) */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              {/* Two-Color Display H1 (Exclusive to H1, Zero Italics) */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.96] tracking-[-0.03em] text-white break-normal hyphens-none">
                Best LinkedIn Ads Management{' '}
                <span className="block text-purple-600">Service in Bangladesh.</span>
              </h1>

              {/* Hero Narrative Paragraphs */}
              <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                <p>
                  LinkedIn Ads can help B2B businesses reach decision-makers, generate qualified leads, build demand, and support longer sales cycles. The value is not simply reaching more professionals. It is reaching the right companies and people with a message that fits their business needs and buying stage.
                </p>
                <p>
                  Framecipher provides LinkedIn Ads Management Service in Bangladesh for B2B businesses targeting specific industries, companies, job functions, seniority levels, and buying committees. We manage LinkedIn campaigns for businesses in Bangladesh and global markets, with strategy built around your ideal customer profile, sales process, conversion goals, and pipeline economics.
                </p>
                <p className="border-l-2 border-purple-600/60 pl-4 text-sm sm:text-base text-zinc-200">
                  Your LinkedIn Campaign Manager account remains under your ownership. You retain access to your campaigns, advertising data, audiences, spend, and performance information.
                </p>
              </div>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                  Get a Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="#campaigns" variant="outline" className="whitespace-nowrap">
                  Explore LinkedIn Campaigns &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Animated LinkedIn Hero Visual (6 cols on desktop) */}
            <div className="flex w-full justify-center lg:col-span-6">
              <LinkedinHeroVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
