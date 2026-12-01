'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import AdsenseApprovalVisual from './AdsenseApprovalVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    "Getting rejected by Google AdSense can be frustrating, especially when the notice does not clearly explain which part of your site needs attention. Framecipher provides Google AdSense approval service for websites that need a clear readiness assessment, targeted fixes, and practical support before applying or reapplying. We review your content, navigation, site structure, policy compliance, technical setup, traffic sources, and publisher eligibility against Google's current guidance for publishers and businesses in Bangladesh and across international markets."

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Cyber-Luxury Ambient Glow & Grid Overlay */}
      <div className="absolute inset-0 fc-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-purple-600/15 via-blue-500/10 to-transparent blur-3xl pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumbs"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <Link href="/services" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <Link href="/services/seo" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              SEO
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <span className="shrink-0 whitespace-nowrap text-purple-600">AdSense Approval</span>
          </nav>

          {/* Grid Layout: Left Content, Right 3D Visual */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Display H1 */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
                Google AdSense Approval Service{' '}
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              {/* Subtitle / Combined Lead Paragraph */}
              <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact">
                  Get Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6 cols) with Interactive 3D Google Visual */}
            <div className="lg:col-span-6">
              <AdsenseApprovalVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
