'use client'

import React from 'react'
import Link from 'next/link'
import { Clock, Users, Wrench, Film, Palette, Zap, ArrowRight } from 'lucide-react'
import { hubRateCard } from '../../data/studioPackages'

const rateLinks = {
  0: '/studio/rental/',
  1: '/studio/podcast/',
  2: '/studio/product-photography/',
  3: '/studio/social-media-video-production/',
  4: '/studio/promotional-video-production/',
  5: '/studio/corporate-video-production/',
  6: '/studio/commercial-video-production/',
  7: '/studio/commercial-video-production/',
  8: '/studio/event-video-production/',
  9: '/studio/live-streaming/',
  10: '/studio/wedding-videography/',
  11: '/studio/property-videography/',
  12: '/studio/documentary-production/',
  13: '/studio/voice-over/',
  14: '/studio/video-editing/',
}

const serviceAnchors = {
  0: 'studio rental in Dhaka',
  1: 'podcast studio in Dhaka',
  2: 'product photography in Dhaka',
  3: 'social media video production',
  4: 'promotional video production',
  5: 'corporate video production',
  6: 'commercial video production',
  7: 'TVC production in Dhaka',
  8: 'event videography in Dhaka',
  9: 'live streaming service in Dhaka',
  10: 'wedding videography in Dhaka',
  11: 'property videography in Dhaka',
  12: 'documentary production in Bangladesh',
  13: 'voice-over studio in Dhaka',
  14: 'video editing services in Dhaka',
}

const quoteFactors = [
  { factor: 'Session duration', why: 'Longer shoots reserve more studio hours and support.', icon: Clock },
  { factor: 'Crew', why: 'Directors, sound recordists, gaffers or prompters add coverage.', icon: Users },
  { factor: 'Equipment and set staging', why: 'Multi-mic setups, custom backdrops or product styling tables add prep time.', icon: Wrench },
  { factor: 'Number of deliverables', why: 'One 16:9 master costs less than a master plus ten vertical clips.', icon: Film },
  { factor: 'Editing complexity', why: 'Grading, multicam switching, kinetic captions and motion graphics set edit hours.', icon: Palette },
  { factor: 'Turnaround', why: 'Standard delivery is 5 to 10 working days. Priority delivery in 48 to 72 hours adds 30%.', icon: Zap },
]

function RateCardTable() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
      <div className="hidden grid-cols-[1.3fr_0.7fr_0.4fr] gap-4 border-b border-white/[0.08] bg-[#18181B] px-6 py-4 font-mono text-xs uppercase tracking-wider text-zinc-300 md:grid">
        <span>Production Discipline</span>
        <span>Indicative Baseline Rate</span>
        <span className="text-right">Details</span>
      </div>
      <div className="divide-y divide-white/[0.06]">
        {hubRateCard.map(([service, rate], i) => (
          <Link
            key={i}
            href={rateLinks[i] || '/studio/'}
            className="group grid grid-cols-1 gap-2 p-5 transition-colors duration-150 hover:bg-white/[0.03] md:grid-cols-[1.3fr_0.7fr_0.4fr] md:items-center md:gap-4 md:px-6 md:py-4"
          >
            <span className="font-heading text-sm font-medium text-white">
              {service}
            </span>
            <span className="font-mono text-sm text-zinc-200 tabular-nums whitespace-nowrap">
              {rate}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-purple-400 md:justify-end whitespace-nowrap transition-colors duration-150 group-hover:text-white">
              <span>{serviceAnchors[i] || 'Studio service'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function QuoteFactorsGrid() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {quoteFactors.map((item, i) => {
        const Icon = item.icon
        return (
          <article
            key={i}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
          >
            <div>
              <div className="flex items-center justify-between">
                <Icon
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                {item.factor}
              </h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                {item.why}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default function StudioPricing() {
  return (
    <section id="pricing" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Studio Rates &amp; Pricing Parameters
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Transparent baseline fees across all studio and post-production disciplines. Every shoot receives an itemised written quotation before confirmation.
          </p>
        </div>

        {/* Architectural Rate Card Table */}
        <RateCardTable />

        {/* Quote Variables Headline */}
        <div className="mt-16 mb-6">
          <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Six Variables That Determine Your Final Investment
          </h3>
        </div>

        {/* Discrete Cards Grid for Factors */}
        <QuoteFactorsGrid />
      </div>
    </section>
  )
}
