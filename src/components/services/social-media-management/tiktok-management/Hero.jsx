'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import TikTokHeroVisual from './TikTokHeroVisual'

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
          <span className="shrink-0 text-purple-400">TikTok Management</span>
        </nav>

        {/* Symmetrical 12-Column Display Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Two-Color H1 (Line 1 Pure White, Line 2 Deep Purple, Zero Italics) */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-medium leading-[1.02] tracking-tight text-white">
              <span className="block text-white">TikTok Management</span>
              <span className="block text-purple-600">Service in Bangladesh</span>
            </h1>

            {/* Lead Statement */}
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              TikTok can help businesses build awareness, reach new audiences, showcase products, and create customer interest. But consistent results require more than posting random videos.
            </p>

            {/* Supporting Editorial Copy */}
            <div className="space-y-3.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              <p>
                Framecipher provides TikTok Management Service for businesses in Bangladesh and international markets. We combine TikTok strategy, audience research, content planning, short-form video production, trend research, search-aware content, publishing, community management, and performance reporting.
              </p>
              <p>
                Our goal is to build a TikTok presence that supports your business goals instead of treating the platform as another content channel to maintain.
              </p>
              <p className="text-zinc-400">
                Content Strategy · Video Production · TikTok SEO · Publishing · Community Management · Reporting
              </p>
            </div>

            {/* Single Primary Action Button */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <PosterButton href="/contact" variant="primary">
                Get Your Free TikTok Audit
              </PosterButton>
            </div>
          </div>

          {/* Right Column (6 cols): Real Sliding TikTok Interface */}
          <div className="lg:col-span-6">
            <TikTokHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
