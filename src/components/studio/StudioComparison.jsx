'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../home/PosterButton'

const packages = [
  {
    tier: 'Studio Session',
    price: '৳2,000/hr',
    priceNote: 'starting · room only',
    tagline: 'For crews that bring their own cameras and equipment.',
    inclusions: [
      'Sound-isolated studio room',
      'Continuous ceiling softbox lighting grid',
      'Black, white, grey and green screen backdrops',
      'Fibre internet and IPS power backup',
      'Client lounge, styling mirror and changing area',
      'Hourly, half-day and full-day slots',
    ],
    bestFor: 'Production houses, agencies and independent videographers',
    cta: 'Book Space Only',
    featured: false,
  },
  {
    tier: 'Studio + Crew',
    price: '৳8,000',
    priceNote: 'starting · per session',
    badge: 'Most Popular',
    tagline: 'For podcasters, interviewers and founders who want clean raw captures.',
    inclusions: [
      'Everything in Studio Session',
      'Sound engineer and camera operator on site',
      'Multi-mic broadcast audio, podcast ready',
      '4K multi-camera framing with live monitoring',
      'Teleprompter and director guidance',
      'Raw 4K footage and mastered audio within 24 hours',
    ],
    bestFor: 'Podcasters, interviewers and founders',
    cta: 'Book Production Session',
    featured: true,
  },
  {
    tier: 'Full Production',
    price: '৳35,000',
    priceNote: 'starting · per project',
    tagline: 'For brands that want finished, ready-to-publish assets.',
    inclusions: [
      'Concept, script and shot list',
      'Multi-camera directed studio shoot',
      'Colour grade and dialogue cleanup in DaVinci Resolve',
      'EN/BN subtitles, titles and motion graphics',
      '16:9 master plus 9:16 shorts pack',
      '2 revision rounds and a 60-day archive',
    ],
    bestFor: 'Brands and marketing teams',
    cta: 'Request Full Production',
    featured: false,
  },
]

export default function StudioComparison() {
  return (
    <section
      id="packages"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Studio Packages &amp; Inclusions
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Transparent packages tailored to whether you require room-only access, dedicated technical crew, or end-to-end commercial post-production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.tier}
              className={`relative flex h-full flex-col rounded-2xl border p-7 sm:p-8 transition-colors duration-200 ${
                pkg.featured
                  ? 'border-purple-600/60 bg-[#141418] hover:border-purple-500/80'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                  Package 0{idx + 1}
                </span>
                {pkg.badge && (
                  <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-white">
                {pkg.tier}
              </h3>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {pkg.price}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {pkg.priceNote}
                </span>
              </div>

              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                {pkg.tagline}
              </p>

              <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                <div className="flex items-start gap-2 text-xs text-zinc-300">
                  <Users
                    className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Best for: {pkg.bestFor}</span>
                </div>
              </div>

              <ul className="mt-5 mb-7 flex-1 space-y-2.5 border-t border-white/[0.06] pt-5">
                {pkg.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <PosterButton
                href="#booking"
                variant={pkg.featured ? 'primary' : 'outline'}
                className="w-full justify-center"
              >
                {pkg.cta}
              </PosterButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
