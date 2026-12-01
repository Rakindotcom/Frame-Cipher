'use client'

import React from 'react'
import { Check, MapPin, Globe } from 'lucide-react'

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Pinterest Ads for Bangladesh &amp; Global Markets.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Whether managing campaigns remotely from Dhaka for export brands or scaling multi-region Pinterest accounts across North America, Europe, and the Middle East, our strategy adapts to market economics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Box 1: From Bangladesh */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <MapPin className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                Domestic Hub
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium text-white">
              Pinterest Ads Management From Bangladesh
            </h3>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Framecipher is based in Dhaka and manages Pinterest Ads for eligible advertiser accounts targeting supported Pinterest advertising regions. Because platform availability varies by advertiser billing country and business entity, we conduct rigorous pre-flight readiness checks.
            </p>

            <ul className="space-y-3 pt-4 border-t border-white/[0.06]">
              {[
                'Advertiser account billing and eligibility verification',
                'Remote campaign governance, creative testing, and optimization',
                'Clear separation of media spend (client card) and management fees',
                'Transparent real-time Ads Manager access and shared reporting dashboards',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 2: International Markets */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <Globe className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                Global Delivery
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium text-white">
              International Pinterest Advertising
            </h3>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              We manage campaigns across premier Pinterest ad territories including the United States, United Kingdom, Canada, Australia, Germany, France, and the UAE. We never simply clone campaigns across borders; messaging, currency, and creative are localized.
            </p>

            <ul className="space-y-3 pt-4 border-t border-white/[0.06]">
              {[
                'Country-specific keyword research and regional search volume mapping',
                'Localized Pin creative matching cultural visual aesthetics and seasons',
                'Currency, shipping, and return policy alignment on product destinations',
                'Country-level ROAS, CPA, and attribution reporting breakdowns',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
