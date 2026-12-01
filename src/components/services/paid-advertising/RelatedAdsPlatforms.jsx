'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Layers } from 'lucide-react'
import { getAdsComparisonLinks } from '../../../lib/seo/internalLinks'
import { getServiceDisplayName } from '../../../data/servicePages'

/**
 * In-body platform navigation for the paid advertising service pages.
 * SoftWebGrove modern styling: #09090B canvas, #121214 cards, border-white/[0.08].
 */
export default function RelatedAdsPlatforms({ service }) {
  if (!service) return null

  const links = getAdsComparisonLinks(service)
  if (!links.length) return null

  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Compare {getServiceDisplayName(service)} With Other Channels.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Each platform operates on distinct auction dynamics, intent horizons, and data algorithms. Compare how your ad budget performs across competing channels before dividing spend:
          </p>
        </div>

        {/* Modality B Nuxt Module Card Grid (Zero Box-in-Box Pill Chips) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <div className="flex items-center justify-between">
                <Layers
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <h3 className="font-heading text-lg font-semibold tracking-tight text-white">
                  {link.anchor}
                </h3>
                <ArrowRight
                  className="h-4 w-4 text-purple-600 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
