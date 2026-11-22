'use client'

import React from 'react'
import { Check, MapPin, Globe } from 'lucide-react'

const bangladeshPoints = [
  'Bangla-English content',
  'Mobile-first experiences',
  'Local business information and Google Maps',
  'WhatsApp and click-to-call actions',
  'bKash, Nagad, or other supported payment requirements',
  'Bangladesh-focused SEO and content structures',
]

const internationalPoints = [
  'Target market, audience expectations & language',
  'Content requirements and business workflows',
  'Third-party software & payment integrations',
  'Global performance & technical security standards',
]

export default function Markets() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            WordPress Development for Bangladesh &amp; International Businesses.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Frame Cipher builds WordPress websites for businesses across Bangladesh and international markets. The technical architecture, content workflow, integrations, and user experience are adapted to the market your business serves&mdash;never forcing the same setup on every market, so your site matches your audience, operations, and growth plans.
          </p>
        </div>

        {/* 2-Column Modality B Market Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <MapPin className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  01
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                For Bangladesh-Based Businesses
              </h3>
              <p className="mt-3 text-xs font-mono text-zinc-400">
                Where relevant, we can account for:
              </p>
              <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-zinc-300">
                {bangladeshPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  02
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                For International Businesses
              </h3>
              <p className="mt-3 text-xs md:text-sm leading-relaxed text-zinc-300">
                We consider the target market, language, content requirements, integrations, technical standards, and business workflows required for international audiences.
              </p>
              <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-zinc-300">
                {internationalPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
