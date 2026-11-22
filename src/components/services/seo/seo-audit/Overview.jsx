'use client'

import React from 'react'
import {
  Search,
  Server,
  FileCode,
  FileText,
  Target,
  GitFork,
  Link2,
  BarChart2,
  LineChart,
  ShoppingBag,
  Cpu,
  Globe2,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const assessmentAreas = [
  { name: 'Crawlability and indexation', icon: Search },
  { name: 'Technical SEO and site architecture', icon: Server },
  { name: 'On-page optimization', icon: FileCode },
  { name: 'Content quality and search intent', icon: FileText },
  { name: 'Keyword targeting and cannibalization', icon: Target },
  { name: 'Internal linking', icon: GitFork },
  { name: 'Backlink quality and authority', icon: Link2 },
  { name: 'Competitor and SERP performance', icon: BarChart2 },
  { name: 'Search Console and analytics data', icon: LineChart },
  { name: 'Conversion tracking', icon: ShoppingBag },
  { name: 'AI search visibility', icon: Cpu },
  { name: 'Ecommerce, local, or international SEO requirements', icon: Globe2 },
]

export default function Overview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Find Out What Is Holding Your Website Back.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            An SEO audit should do more than identify problems. It should explain what is wrong, why it matters, how it affects search performance, and what should happen next. Framecipher reviews your website from multiple SEO perspectives to separate meaningful problems from low-impact technical warnings. Depending on the project, we assess:
          </p>
        </div>

        {/* 12 Assessment Areas Grid - Modality B */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assessmentAreas.map((area, idx) => {
            const Icon = area.icon
            return (
              <div
                key={idx}
                className="group relative flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 shrink-0 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-sans text-sm font-medium text-zinc-200 group-hover:text-white transition-colors truncate">
                    {area.name}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-zinc-500 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            )
          })}
        </div>

        {/* Summary & Practical Recommendation Card */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="max-w-2xl space-y-3">
            <h3 className="font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
              Every Finding Backed by Evidence
            </h3>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Every important finding is documented with a practical recommendation. The result is an SEO audit your team can actually use, whether you implement the work internally or continue with Framecipher.
            </p>
          </div>

          <div className="shrink-0">
            <PosterButton href="/contact">
              Request an SEO Audit &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
