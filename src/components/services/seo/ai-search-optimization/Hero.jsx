'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import AiSearchVisual from './AiSearchVisual'

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'Get your brand discovered, understood, and referenced across AI-powered search. Framecipher helps businesses improve visibility across ChatGPT, Gemini, Perplexity, Google AI search, and other answer experiences through AEO, GEO, entity optimization, content strategy, technical SEO, and AI visibility tracking. We turn real customer queries into clearer answers, stronger brand signals, and a measurable AI search strategy.'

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
            <span className="shrink-0 whitespace-nowrap text-purple-600">AI Search Optimization</span>
          </nav>

          {/* Grid Layout: Left Content, Right Visual */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Modality A CLI Command Pill */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-xs font-mono text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-pulse" />
                  <span className="text-purple-600 font-semibold">fc</span>
                  <span className="text-zinc-500">//</span>
                  <span>aeo --target=llm-citations --engine=claude-gemini-gpt</span>
                </div>
              </div>

              {/* Display H1 */}
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-medium leading-[1.0] tracking-tight text-white break-normal hyphens-none">
                Best AI Search Optimization Service{' '}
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
                  <span>ChatGPT, Gemini &amp; Perplexity Citations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>Knowledge Graph &amp; Entity Clarity</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>Google AI Overview Positioning</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact">
                  Request an AI Search Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6 cols) with Interactive AI Search Visual */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <AiSearchVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
