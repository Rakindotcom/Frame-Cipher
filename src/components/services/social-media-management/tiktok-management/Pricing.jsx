'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Standard TikTok Management',
    price: '৳25,000/month',
    bestFor: 'Consistent brand presence',
    scope: '8 videos/month with TikTok strategy, Basic TikTok SEO, Basic community management, and monthly reporting',
    features: [
      'TikTok Strategy & Content Pillar Planning',
      'TikTok Video Production: 8 videos/month',
      'Video Editing & Trend Research',
      'TikTok SEO & Discoverability: Basic',
      'Captions & Hashtag Strategy',
      'Publishing & Scheduling',
      'Community Management: Basic',
      'Performance Reporting: Monthly',
      'Content Optimization',
    ],
    highlight: false,
    ctaText: 'Select Standard Plan',
  },
  {
    name: 'Growth TikTok Management',
    price: '৳40,000/month',
    bestFor: 'Faster content testing & growth',
    badge: 'Most Popular',
    scope: '16 videos/month with Advanced TikTok SEO, Active community management, creative testing, and monthly reporting',
    features: [
      'TikTok Strategy & Content Pillar Planning',
      'TikTok Video Production: 16 videos/month',
      'Video Editing & Trend Research',
      'TikTok SEO & Discoverability: Advanced',
      'Captions & Hashtag Strategy',
      'Publishing & Scheduling',
      'Community Management: Active',
      'Performance Reporting: Monthly',
      'Content Optimization & Creative Testing',
    ],
    highlight: true,
    ctaText: 'Select Growth Plan',
  },
  {
    name: 'TikTok Management + Ads Coordination',
    price: 'Custom Quote',
    bestFor: 'Organic + paid campaigns',
    scope: 'Custom video production volume, Advanced TikTok SEO, Active community management, creative testing, and Ads Coordination',
    features: [
      'TikTok Strategy & Content Pillar Planning',
      'TikTok Video Production: Custom volume',
      'Video Editing & Trend Research',
      'TikTok SEO & Discoverability: Advanced',
      'Captions & Hashtag Strategy',
      'Publishing & Scheduling',
      'Community Management: Active',
      'Performance Reporting: Advanced',
      'Content Optimization & Creative Testing',
      'Ads Coordination (Organic + Paid)',
    ],
    highlight: false,
    ctaText: 'Request a Custom TikTok Plan',
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            TikTok Management Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Framecipher&apos;s pricing covers more than video production or posting. Each plan combines strategy, content planning, production, publishing, discoverability, community management, and reporting according to the selected scope.
          </p>
        </div>

        {/* Canonical 3-Column Package Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                    Package 0{idx + 1}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-semibold tracking-tight text-white tabular-nums">
                    {pkg.price}
                  </span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-white/[0.04] bg-white/[0.03] p-3">
                  <p className="text-xs font-normal leading-snug text-zinc-300">
                    {pkg.scope}
                  </p>
                  <div className="flex items-start gap-1.5 border-t border-white/[0.04] pt-2 font-mono text-[11px] text-zinc-300">
                    <Users className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Best for: {pkg.bestFor}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/[0.06] pt-5">
                <PosterButton
                  href="/contact"
                  variant={pkg.highlight ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {pkg.ctaText}
                </PosterButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
