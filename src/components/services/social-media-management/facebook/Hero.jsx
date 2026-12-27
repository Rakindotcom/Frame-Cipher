'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import FacebookHeroVisual from './FacebookHeroVisual'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pt-28 pb-20 text-white sm:px-6 md:px-8 md:pt-32 md:pb-28">
      <div className="mx-auto max-w-7xl">
        {/* Clean Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumbs"
          className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
        >
          <Link href="/" className="shrink-0 transition-colors duration-200 hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
          <Link href="/services" className="shrink-0 transition-colors duration-200 hover:text-white">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
          <Link
            href="/services/social-media-management"
            className="shrink-0 transition-colors duration-200 hover:text-white"
          >
            Social Media Management
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
          <span className="shrink-0 text-purple-400">Facebook Management</span>
        </nav>

        {/* Symmetrical 12-Column Display Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Two-Color H1 (Line 1 Pure White, Line 2 Deep Purple, Zero Italics) */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-medium leading-[1.02] tracking-tight text-white">
              <span className="block text-white">Facebook Management</span>
              <span className="block text-purple-600">Service in Bangladesh</span>
            </h1>

            {/* Lead Statement */}
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Your Facebook Page should do more than stay active. It should help people understand your business, trust your brand, ask questions, and take the next step.
            </p>

            {/* Supporting Editorial Copy */}
            <div className="space-y-3.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              <p>
                Framecipher provides Facebook Management Service in Bangladesh for businesses that want consistent, strategic, and professionally managed Facebook presence.
              </p>
              <p>
                We handle Facebook Page optimization, content strategy, creative content, publishing, Reels and Stories, comments, Messenger, reviews, moderation, reporting, and ongoing optimization.
              </p>
              <p>
                Our team supports businesses in Bangladesh, the US, UK, Australia, Canada, and UAE, with content and communication adapted to the market, audience, and business goals.
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <PosterButton href="/contact" variant="primary">
                Get Your Free Page Audit
              </PosterButton>
            </div>
          </div>

          {/* Right Column (6 cols): Preserved 3D Facebook Architecture Visual */}
          <div className="lg:col-span-6">
            <FacebookHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
