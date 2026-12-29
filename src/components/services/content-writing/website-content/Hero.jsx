'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import WebsiteContentHeroVisual from './WebsiteContentHeroVisual'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pt-28 pb-20 text-white sm:px-6 md:px-8 md:pt-36 md:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
        >
          <Link href="/" className="shrink-0 transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <Link href="/services" className="shrink-0 transition-colors hover:text-white">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <Link href="/services/content-writing" className="shrink-0 transition-colors hover:text-white">
            Content Writing
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <span className="shrink-0 font-medium text-purple-600">Website Content Writing</span>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Verbatim Copy + Single Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white">
              Website Content Writing Service{' '}
              <span className="block text-purple-600">in Bangladesh</span>
            </h1>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Your website needs to explain what you do, who you help, why it matters, and what visitors should do next.
              </p>
              <p>
                Framecipher provides Website Content Writing Service in Bangladesh for businesses that need clear, credible, and brand-aligned copy across their core website pages. We write homepage, About, service, and supporting website content for businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.
              </p>
              <p className="text-zinc-300">
                Our approach combines business discovery, audience understanding, messaging strategy, page-specific copywriting, brand voice, SEO-aware structure, and cross-page consistency.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Get a Free Content Consultation
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Interactive Website Copy Interface */}
          <div className="lg:col-span-6">
            <WebsiteContentHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
