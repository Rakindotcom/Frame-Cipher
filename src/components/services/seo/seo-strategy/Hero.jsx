'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, CheckCircle2, Zap, Terminal } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import SeoStrategyVisual from './SeoStrategyVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    "Not every business wants an agency running every task, some already have a team that can execute, and just need someone who's actually done this before to point them in the right direction. Framecipher provides SEO strategy and consulting for businesses in Dhaka and clients across the US, UK, Australia, Canada, and UAE who need a roadmap, a second opinion, or expert direction, whether their own team handles the work or ours does."

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background radial ambient glow (identical to HomeHero §21.2) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(168,85,247,0.22),transparent)]"
        aria-hidden="true"
      />

      {/* Cyber-luxury grid overlay (identical to HomeHero §21.2) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 fc-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_10%,#000_60%,transparent_100%)]"
        aria-hidden="true"
      />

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
            <span className="shrink-0 whitespace-nowrap text-purple-600 font-medium">SEO Strategy</span>
          </nav>

          {/* Grid Layout: Left Content, Right Visual */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Display H1 */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
                Best SEO Strategy &amp; Consulting Service{' '}
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>Custom Strategy, Not a Template</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>Works With Your Existing Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>Honest About What&apos;s Realistic</span>
                </div>
              </div>

              {/* CLI Command Pill (§22.2 Modality A) */}
              <div className="pt-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#121214] px-3.5 py-1.5 font-mono text-xs text-zinc-400 shadow-xs">
                  <Terminal className="h-3.5 w-3.5 text-purple-600" />
                  <span>fc strategy --model=fractional --roadmap=30-60-90</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PosterButton href="/contact">
                  Get Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6 cols) with Interactive SEO Strategy Visual */}
            <div className="lg:col-span-6">
              <SeoStrategyVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
