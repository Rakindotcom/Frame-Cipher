'use client'

import React from 'react'
import { ShieldCheck, Database, Layers } from 'lucide-react'

const privacyPillars = [
  {
    icon: ShieldCheck,
    title: 'Consent-Aware Tracking',
    desc: 'Configuring Google Consent Mode v2 and platform consent flags so tags dynamically adjust based on user opt-in/opt-out status, ensuring full compliance in international jurisdictions.',
  },
  {
    icon: Database,
    title: 'First-Party Data Primacy',
    desc: 'Transitioning reliance away from volatile third-party cookies toward owned first-party data assets legitimately collected through your website, CRM, order history, and direct customer interactions.',
  },
  {
    icon: Layers,
    title: 'Multi-Signal Measurement Resilience',
    desc: 'Combining browser pixels, server-side Conversion APIs, enhanced conversions, and offline customer matching so tracking accuracy remains robust against browser privacy updates.',
  },
]

export default function Privacy() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Privacy, Consent &amp; Modern Remarketing.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Remarketing operates within an evolving privacy landscape. Browser restrictions (ITP), mobile OS privacy controls (ATT), and regional consent laws mean compliance is a core strategic foundation, not an afterthought.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {privacyPillars.map((p, idx) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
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
                <h3 className="font-heading text-lg font-medium text-white mb-2.5">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                  {p.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
