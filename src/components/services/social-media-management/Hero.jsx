'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Check } from 'lucide-react'
import PosterButton from '../../home/PosterButton'
import SocialMediaHeroVisual from './SocialMediaHeroVisual'

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Fixed Nav Clearance & Hero Container */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-20 sm:px-6 md:px-8 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumbs (§2.3 Clearance Standard) */}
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
            <span className="shrink-0 text-purple-400 font-medium">Social Media Management</span>
          </nav>

          {/* Symmetrical 50/50 Master Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Master Display Headline (Directive 1 & 3: Two-color display strictly reserved for H1 alone) */}
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-medium leading-[1.0] tracking-tight text-white break-normal hyphens-none">
                Social Media Management
                <span className="text-purple-600 block mt-2">Services in Bangladesh.</span>
              </h1>

              {/* Running Description */}
              <div className="space-y-3 text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-2xl">
                <p>
                  Social media should do more than keep your profiles active. Framecipher manages content, publishing, community engagement, and performance across the platforms that matter to your business. We build platform-specific strategies for businesses in Bangladesh and international markets, with one in-house team managing your social presence from planning to reporting.
                </p>
                <p className="text-zinc-400">
                  Get a free social audit and see what is working, what is missing, and where your social presence can improve.
                </p>
              </div>

              {/* Symmetrical 52px Button Pair (§4 Standard) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PosterButton href="/contact" variant="primary">
                  Get Your Free Social Audit &rarr;
                </PosterButton>
                <PosterButton href="/contact" variant="outline">
                  Talk to Our Social Team &rarr;
                </PosterButton>
              </div>

              {/* Technical Trust Meta Indicators */}
              <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
                  <span>One In-House Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
                  <span>Client Approval Gate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
                  <span>Domestic &amp; Global</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Pure Kinetic Animated Visual (Zero BG, Zero Text, 6 cols) */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <SocialMediaHeroVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
