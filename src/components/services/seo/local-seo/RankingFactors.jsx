'use client'

import React from 'react'
import { Target, Compass, Award } from 'lucide-react'

const factors = [
  {
    icon: Target,
    title: 'Relevance',
    subtitle: 'Service & Semantic Match',
    description:
      'Relevance refers to how closely a business profile and website match what someone searches for. Google evaluates detailed business categories, service menus, website on-page content, and attributes. For example, a dental practice offering specialized implants must clearly communicate that specific procedure across both its GBP and location pages.',
  },
  {
    icon: Compass,
    title: 'Distance',
    subtitle: 'Proximity & Service Radius',
    description:
      'Distance calculates how close a business location is to the searcher or the geographic modifier in the query. A business may dominate the Map Pack right outside its doors but drop off several kilometers away. We map service areas, branch addresses, and local search radiuses to maximize geo-grid visibility.',
  },
  {
    icon: Award,
    title: 'Prominence',
    subtitle: 'Authority & Reputation Weight',
    description:
      'Prominence reflects how well-known and established a business is in both the physical world and the digital ecosystem. Google factors in web citations, editorial backlinks, review velocity, average ratings, and local brand authority. A commanding local presence requires multi-channel prominence.',
  },
]

export default function RankingFactors() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Algorithmic Foundation
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How Google Local Rankings Work.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Google uses three core signals to determine which businesses surface in local search results and the Map Pack: Relevance, Distance, and Prominence.
          </p>
        </div>

        {/* 3 Core Factors Grid - Modality B Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {factors.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-purple-400">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.description}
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
