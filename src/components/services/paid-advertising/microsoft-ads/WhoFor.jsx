'use client'

import React from 'react'
import { Briefcase, ShoppingBag, ShieldCheck, Globe, Search } from 'lucide-react'

const targets = [
  {
    icon: Briefcase,
    title: 'B2B & Enterprise Services',
    desc: 'Unmatched targeting combination of active commercial search queries overlaid with LinkedIn job function, company, and seniority data.',
  },
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Retail Brands',
    desc: 'Reach high-intent desktop consumers actively comparing products across Bing search results and Microsoft Edge shopping assistants.',
  },
  {
    icon: ShieldCheck,
    title: 'High-Consideration Purchases',
    desc: 'Essential for software, financial instruments, enterprise consulting, and specialized services with longer research and evaluation cycles.',
  },
  {
    icon: Globe,
    title: 'International Export Businesses',
    desc: 'In major tier-1 markets (US, UK, Canada, Australia), Bing commands 15% to 25% of desktop search market share with high consumer purchasing power.',
  },
  {
    icon: Search,
    title: 'Brands Already Running Google Ads',
    desc: 'Capture incremental search volume and additional high-margin conversions that Google Ads accounts have already maxed out.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Is Microsoft Ads Management For?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Microsoft Ads makes measurable commercial sense for businesses with validated search intent and an audience that values desktop buying power.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {targets.map((t, idx) => {
            const Icon = t.icon
            return (
              <div
                key={t.title}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-medium text-white mb-2.5">
                    {t.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
