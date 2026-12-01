'use client'

import React from 'react'
import { RefreshCw, Layers } from 'lucide-react'

export default function VsRetargeting() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Remarketing vs. Retargeting.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            While frequently used as synonyms across digital marketing, understanding the technical distinction helps build an interconnected retention and re-engagement system.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="mb-5 flex items-center justify-between">
              <RefreshCw
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                01
              </span>
            </div>
            <h3 className="font-heading text-2xl font-medium text-white mb-4">
              What Is Retargeting?
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed mb-6">
              Retargeting primarily refers to ad delivery based on immediate on-site or in-app behavioral signals—such as someone viewing a specific product, spending 3 minutes on a service page, or abandoning an items in their shopping cart.
            </p>
            <p className="border-l-2 border-purple-600/60 pl-4 font-mono text-xs text-zinc-300 leading-relaxed">
              <span className="text-zinc-400">Key Mechanism: </span>
              Pixels, Tags, and dynamic product catalogs re-serving display, search, and social ads to recent digital visitors.
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="mb-5 flex items-center justify-between">
              <Layers
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                02
              </span>
            </div>
            <h3 className="font-heading text-2xl font-medium text-white mb-4">
              What Is Remarketing?
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed mb-6">
              Remarketing is the broader strategic discipline of re-engaging previous visitors, stalled sales leads, past customers, and known CRM contacts across paid channels, email workflows, and messaging touchpoints over time.
            </p>
            <p className="border-l-2 border-purple-600/60 pl-4 font-mono text-xs text-zinc-300 leading-relaxed">
              <span className="text-zinc-400">The Framecipher Approach: </span>
              We deploy Remarketing as our comprehensive service framework, executing granular retargeting tactics within it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
