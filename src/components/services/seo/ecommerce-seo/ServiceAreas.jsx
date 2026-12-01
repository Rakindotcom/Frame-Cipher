'use client'

import React from 'react'
import { MapPin, Globe2, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const bdPoints = [
  'Dhaka, Chattogram, Sylhet & Nationwide online shopper coverage',
  'Tailored to local search query patterns in Bangla and English',
  'Mobile-first indexation and network performance tuning',
  'Local checkout signals (bKash, Nagad, Cash-on-Delivery)',
  'Division and district-level product discovery paths',
  'Commercial intent mapping for Bangladesh buyer journeys',
]

const intlPoints = [
  'North America (US & Canada high-intent commercial SERPs)',
  'United Kingdom & Europe (GBP / EUR currency & regional hreflang)',
  'Middle East & Australia (Bilingual Arabic-English, AUD & AED)',
  'Multi-warehouse shipping schema and Google Merchant Center feeds',
  'Cross-border ecommerce architectures & ultra-low latency CDNs',
  'GDPR-compliant cookie, analytics, and technical architectures',
]

export default function ServiceAreas() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Geographic Coverage // Domestic &amp; Global
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Ecommerce SEO for Bangladesh &amp; International Markets.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Framecipher optimizes stores in Dhaka and clients across the US, UK, Australia, Canada, and UAE, built around the search terms people actually use right before they buy.
          </p>
        </div>

        {/* Section 13 Continuum Matrix - Shared 1px Hairlines */}
        <div className="grid grid-cols-1 border-t border-l border-white/[0.08] md:grid-cols-2">
          {/* Bangladesh Domestic Column */}
          <div className="group relative flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
                    Domestic Dominance
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    Bangladesh Market
                  </h3>
                </div>
                <MapPin className="h-8 w-8 text-purple-600 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
              </div>

              <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                Targeted for domestic online shoppers, tailored to local search query patterns in Bangla and English, mobile-first indexing, and localized checkout ecosystems (bKash, Nagad, cash-on-delivery).
              </p>

              <div className="mt-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block whitespace-nowrap shrink-0">
                  Market Capabilities
                </span>
                <ul className="space-y-2.5">
                  {bdPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* International Markets Column */}
          <div className="group relative flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
                    Global Reach
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    International Markets
                  </h3>
                </div>
                <Globe2 className="h-8 w-8 text-purple-600 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
              </div>

              <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                High-competition commercial search optimization, state-level catalog targeting, multi-warehouse shipping schema, and Google Merchant Center product feed alignment for US, UK, Europe, Australia, and UAE markets.
              </p>

              <div className="mt-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block whitespace-nowrap shrink-0">
                  International Capabilities
                </span>
                <ul className="space-y-2.5">
                  {intlPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <p className="max-w-2xl text-sm sm:text-base text-zinc-300 leading-relaxed">
            Need domestic market dominance or international expansion for your catalog? Request a tailored territorial SEO consultation.
          </p>
          <div className="shrink-0">
            <PosterButton href="/contact">
              Get Free Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
