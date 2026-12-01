'use client'

import React from 'react'
import { ShieldCheck, Scale, Check } from 'lucide-react'

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Do Not Guarantee.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Honest agencies do not make unverified revenue promises. Real advertising performance depends on the full commercial ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: What We Do Not Guarantee */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <Scale className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                Commercial Honesty
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium text-white">
              No Invented Guarantees
            </h3>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              We do not guarantee a fixed ROAS, CPA, CPC, conversion rate, revenue level, or exact number of checkouts. Performance is determined by commercial variables outside of media buying alone:
            </p>

            <ul className="space-y-3 pt-1">
              {[
                'Product quality, market fit, and offer positioning',
                'Pricing competitiveness against alternative retailers',
                'Landing-page checkout speed and user experience',
                'Auction competitiveness, CPM fluctuations, and seasonality',
                'Real human buyer behavior and disposable income',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: What We Commit To */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                What We Commit To
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium text-white">
              What We Firmly Commit To
            </h3>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              What Framecipher guarantees is the rigorous, professional execution of the entire technical and creative advertising discipline:
            </p>

            <ul className="divide-y divide-white/[0.06] pt-1">
              {[
                'Flawless tracking with Pinterest Tag and server-side CAPI',
                'High-converting, platform-native vertical Pin creative',
                'Disciplined algorithmic learning protection (10+ day buffer)',
                'Structured catalog feed health and Product Group segmentation',
                'Completely transparent client account ownership and zero markup on ad spend',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug flex-1">{item}</span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
