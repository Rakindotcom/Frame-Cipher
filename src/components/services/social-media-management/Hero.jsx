'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../home/PosterButton'
import SocialMediaHeroVisual from './SocialMediaHeroVisual'

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(168,85,247,0.18),transparent)]"
        aria-hidden="true"
      />
      {/* Architectural Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 fc-grid-pattern opacity-35 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_10%,#000_60%,transparent_100%)]"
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
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
            <Link href="/services" className="shrink-0 transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
            <span className="shrink-0 font-medium text-purple-600">Social Media Management</span>
          </nav>

          {/* Symmetrical 50/50 Master Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Master Display Headline */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.96] tracking-tight text-white break-normal hyphens-none">
                <span className="block">Social Media Management</span>
                <span className="block text-purple-600">Services in Bangladesh.</span>
              </h1>

              {/* Running Description */}
              <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-2xl">
                <p>
                  Social media should do more than keep your profiles active. Framecipher manages content, publishing, community engagement, and performance across the platforms that matter to your business. We build platform-specific strategies for businesses in Bangladesh and international markets, with one in-house team managing your social presence from planning to reporting.
                </p>
                <p className="border-l-2 border-purple-600/60 pl-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Get a free social audit and see what is working, what is missing, and where your social presence can improve.
                </p>
              </div>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                  Get Your Free Social Audit &rarr;
                </PosterButton>
                <PosterButton href="/contact" variant="outline" className="whitespace-nowrap">
                  Talk to Our Social Team &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Pure Kinetic Animated Visual (6 cols) */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <SocialMediaHeroVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
