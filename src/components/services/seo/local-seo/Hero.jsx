'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import BangladeshMapVisual from './BangladeshMapVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'Get found by customers searching for your products or services nearby. Framecipher improves local visibility through Google Business Profile optimization, local website signals, citations, reviews, and location-based search strategy.'

  const quote =
    service?.quote ||
    'A customer searching nearby has already decided to buy something close to now. Losing that click to a competitor with a more complete listing is one of the more avoidable ways to lose business.'

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb Navigation Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <nav
              aria-label="Breadcrumb navigation"
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400 overflow-x-auto whitespace-nowrap scrollbar-none py-1"
            >
              <Link href="/" className="shrink-0 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services" className="shrink-0 hover:text-white transition-colors duration-200">
                Services
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services/seo" className="shrink-0 hover:text-white transition-colors duration-200">
                SEO
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <span className="text-purple-400 shrink-0">Local SEO</span>
            </nav>
          </div>

          {/* Master 12-Column Hero Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (6-col) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* Display H1 - Two-Color Rule exclusively for H1 */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Local SEO Service{' '}
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Secondary Market Context */}
              <p className="max-w-2xl text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
                We help businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.
              </p>

              {/* Action Buttons Pair */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <PosterButton href="/contact" variant="primary">
                  Get Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6-col) - Interactive Map Visual */}
            <div className="relative flex justify-center lg:col-span-6 xl:col-span-6 w-full">
              <div className="relative w-full max-w-[540px]">
                <BangladeshMapVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY QUOTE BANNER */}
      {quote && (
        <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#121214] px-4 py-12 sm:px-6 md:px-8 md:py-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="mx-auto max-w-5xl text-center space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Framecipher Local Search Imperative
            </span>
            <blockquote className="font-heading text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-white leading-relaxed">
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>
        </section>
      )}
    </div>
  )
}
