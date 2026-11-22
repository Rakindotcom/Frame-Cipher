'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import EcommerceSearchVisual from './EcommerceSearchVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'Ranking for a product term and selling that product are two different outcomes, and a lot of ecommerce SEO work only chases the first one. Framecipher optimizes product pages, category structure, and site architecture for online stores in Dhaka and clients across the US, UK, Australia, Canada, and UAE, built around the search terms people actually use right before they buy.'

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
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services" className="shrink-0 hover:text-white transition-colors duration-200">
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services/seo" className="shrink-0 hover:text-white transition-colors duration-200">
                SEO
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" aria-hidden="true" />
              <span className="text-purple-400 shrink-0">Ecommerce SEO</span>
            </nav>
          </div>

          {/* Master 12-Column Hero Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (6 cols) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* Display H1 - Two-Color Rule exclusively for H1 */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Ecommerce SEO Service{' '}
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600" />
                  <span>Buyer-Intent Driven Mapping</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-purple-600" />
                  <span>Product Schema &amp; Rich Snippets</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-purple-600" />
                  <span>Scalable Catalog Architecture</span>
                </div>
              </div>

              {/* Action Buttons Pair */}
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <PosterButton href="/contact" variant="primary">
                  Get Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6 cols) with Realistic Google SERP Visual */}
            <div className="lg:col-span-6">
              <EcommerceSearchVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
