'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      {/* Subtle Atmospheric Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-purple-600/10 via-blue-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-12 md:p-16 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left Column (8 cols): Title & Description */}
            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.98] tracking-[-0.03em] text-white">
                Get SEO Strategy That Fits Your Team.
              </h2>

              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Not every business needs an agency executing every task, and not every internal team needs full-time outside staffing. Framecipher provides high-leverage strategy and fractional leadership for businesses that need clear direction, an unvetted second opinion, or a sequenced 30/60/90-day roadmap their team can actually execute.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PosterButton href="/contact">
                  Talk to Our SEO Team &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (4 cols): Asymmetrical Big Graphic Arrow / Direct Link */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/contact"
                className="group flex h-28 w-28 sm:h-36 sm:w-36 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#16161A] text-zinc-300 transition-colors duration-200 hover:border-purple-500/60 hover:bg-purple-600 hover:text-white"
                aria-label="Contact Framecipher for SEO Strategy"
              >
                <ArrowUpRight className="h-12 w-12 sm:h-16 sm:w-16 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
