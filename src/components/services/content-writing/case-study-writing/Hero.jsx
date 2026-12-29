'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import CaseStudyHeroVisual from './CaseStudyHeroVisual'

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
          <span className="shrink-0 font-medium text-purple-600">Case Study Writing</span>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Verbatim Copy + Single Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white">
              Case Study Writing Service{' '}
              <span className="block text-purple-600">in Bangladesh</span>
            </h1>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Your best client result deserves more than a vague testimonial.
              </p>
              <p>
                Framecipher provides Case Study Writing Service for businesses in
                Bangladesh and clients across the US, UK, Australia, Canada, UAE, and
                other international markets. We turn real customer experiences into
                detailed case studies built around the problem, process, solution,
                measurable results, and customer perspective.
              </p>
              <p className="text-zinc-300">
                Instead of writing generic praise, we research the story behind the
                result. We interview the people involved, gather the relevant data,
                develop the narrative, verify the details, and coordinate approval before
                delivery.
              </p>
              <p className="text-white font-medium">
                Real story. Real evidence. Clear business impact.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Get Free Consultation
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Modern Editorial Bento Case Study Visual */}
          <div className="lg:col-span-6">
            <CaseStudyHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
