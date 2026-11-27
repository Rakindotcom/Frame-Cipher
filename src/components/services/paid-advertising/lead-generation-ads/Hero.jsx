'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import LeadGenHeroVisual from './LeadGenHeroVisual'

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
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
            <span className="shrink-0 text-purple-400 font-medium">Lead Generation Ads</span>
          </nav>

          {/* Symmetrical 50/50 Master Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols on desktop) */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              {/* H1 Display Headline */}
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-medium leading-[1.0] tracking-tight text-white break-normal hyphens-none">
                Best Lead Generation Ads Service
                <span className="text-purple-600 block mt-2">in Bangladesh.</span>
              </h1>

              {/* Hero Narrative Paragraphs */}
              <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                <p>
                  Generate Qualified Leads, Not Just Form Fills.
                </p>
                <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                  Framecipher provides Lead Generation Ads Service for businesses in Bangladesh and international markets. We build campaigns across Google, Meta, LinkedIn, and other relevant channels around qualified inquiries, CRM tracking, and measurable sales outcomes.
                </p>
                <p className="text-xs sm:text-sm font-mono text-zinc-300 flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>We look beyond clicks and form submissions. We engineer the entire path from ad to qualified lead, CRM routing, sales follow-up, and closed-won revenue.</span>
                </p>
              </div>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact" variant="primary">
                  Get a Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="#services" variant="outline">
                  Explore Lead Gen Ads &rarr;
                </PosterButton>
              </div>

              {/* Technical Trust Meta Indicators */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                <span>Quality-Weighted Bidding</span>
                <span className="text-zinc-700">|</span>
                <span>Automated CRM Lead Sync</span>
                <span className="text-zinc-700">|</span>
                <span>Downstream Opportunity Tracking</span>
              </div>
            </div>

            {/* Right Column: Animated 3D Lead Generation Funnel Visual (6 cols on desktop, centered) */}
            <div className="flex w-full justify-center lg:col-span-6">
              <LeadGenHeroVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
