'use client'

import React from 'react'
import { Check, Globe, Building, Compass } from 'lucide-react'

const targetMarkets = [
  'Bangladesh',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
]

const bangladeshRedesignPoints = [
  'Mobile-first browsing behavior',
  'Local network conditions',
  'Bilingual content requirements',
  'Local conversion paths',
]

const internationalRedesignPoints = [
  'Target market and audience',
  'Technical requirements per region',
  'Business objectives and KPIs',
  'Global structure rather than a single-market template',
]

export default function ServiceAreas() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Website Redesign Service Areas.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Framecipher is based in Dhaka, Bangladesh, and provides website redesign services for businesses across Bangladesh and international clients.
          </p>
        </div>

        {/* 3 Regional Cards - Modality B */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Target Markets */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.14] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <Globe className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium text-white">
                Markets We Serve
              </h3>
              <ul className="mt-5 space-y-3 text-xs sm:text-sm text-zinc-300">
                {targetMarkets.map((m, mIdx) => (
                  <li key={mIdx} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Bangladesh Businesses */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.14] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <Building className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium text-white">
                Bangladesh Businesses
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                Our redesign process can account for:
              </p>
              <ul className="mt-5 space-y-3 text-xs sm:text-sm text-zinc-300">
                {bangladeshRedesignPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: International Standards */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.14] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <Compass className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium text-white">
                Global Projects
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                For international projects, we adapt the redesign around:
              </p>
              <ul className="mt-5 space-y-3 text-xs sm:text-sm text-zinc-300">
                {internationalRedesignPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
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
