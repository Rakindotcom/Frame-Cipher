'use client'

import React from 'react'
import { Check, MapPin, Globe } from 'lucide-react'

const bangladeshWixPoints = [
  'Mobile-first browsing experience',
  'Clear inquiry options and forms',
  'WhatsApp and click-to-call actions',
  'Local business information and Google Maps',
  'Bangla-English content where needed',
]

const internationalWixPoints = [
  'Structure built around the target market',
  'Messaging and content adapted to the audience',
  'Forms and integrations matched to the business model',
  'Layout and UX that meet global standards',
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Wix Development for Bangladesh &amp; International Businesses.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Frame Cipher builds Wix websites for businesses in Bangladesh and for clients serving international markets. The goal is not to apply one local template everywhere&mdash;we build the website around the audience, market, and business requirements of each project.
          </p>
        </div>

        {/* 2 Regional Modality B Columns */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Bangladesh */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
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
              <p className="mt-3 text-xs md:text-sm text-zinc-400 leading-relaxed">
                For Bangladesh-based businesses, we consider practical local requirements such as mobile-first browsing, clear inquiry options, WhatsApp or direct-call actions, local business information, and Bangla-English content where needed:
              </p>
              <ul className="mt-4 space-y-3 text-sm md:text-base font-normal text-zinc-300">
                {bangladeshWixPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* International */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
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
              <p className="mt-3 text-xs md:text-sm text-zinc-400 leading-relaxed">
                For international businesses, we adapt the website structure, messaging, content, forms, and integrations around the target market and business model:
              </p>
              <ul className="mt-4 space-y-3 text-sm md:text-base font-normal text-zinc-300">
                {internationalWixPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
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
