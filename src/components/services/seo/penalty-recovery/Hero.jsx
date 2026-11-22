'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import PenaltyRecoveryVisual from './PenaltyRecoveryVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'A sudden loss of Google visibility can look like a penalty, but the cause is not always a manual action. It could be a Google ranking-system change, technical issue, migration problem, indexing loss, security issue, or another change affecting your search performance. Framecipher starts with diagnosis before recommending recovery work. We investigate what changed, which pages and queries were affected, whether Google has issued a manual action, and what evidence points to the actual cause. Then we build a documented recovery plan for businesses in Bangladesh and international markets.'

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

        {/* Cyber-Luxury Background Grid Overlay */}
        <div className="pointer-events-none absolute inset-0 fc-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />

        <div className="relative mx-auto max-w-7xl">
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
            <span className="shrink-0 whitespace-nowrap text-purple-600 font-medium">Penalty Recovery</span>
          </nav>

          {/* Grid Layout: Left Content, Right Visual (50/50 Proportion) */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols on lg = 50%) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Modality A CLI Command Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#121214] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                <span className="text-purple-600 font-semibold">&gt;_</span>
                <span>fc recovery --mode=forensic-triage --target=unnatural-links-core</span>
              </div>

              {/* Display H1 */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
                Google Penalty Recovery Services{' '}
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Diagnose Before Remediation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-purple-600" />
                  <span>Manual Actions &amp; Core Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Documented Reconsideration</span>
                </div>
              </div>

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

            {/* Right Column (6 cols on lg = 50%) with Transparent Penalty Recovery Visual */}
            <div className="lg:col-span-6">
              <PenaltyRecoveryVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
