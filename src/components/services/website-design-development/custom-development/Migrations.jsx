'use client'

import React from 'react'
import { RefreshCw, Zap, GitBranch, Layers, ArrowRightLeft } from 'lucide-react'

const migrationTypes = [
  {
    icon: RefreshCw,
    title: 'WordPress to Next.js',
    desc: 'Rebuild the frontend in Next.js while preserving important content structures, URLs, metadata, redirects, and SEO requirements.',
  },
  {
    icon: Zap,
    title: 'React SPA to Next.js',
    desc: 'Modernize an existing React application where the business needs improved architecture, rendering options, routing, or performance.',
  },
  {
    icon: GitBranch,
    title: 'Pages Router to App Router',
    desc: 'Refactor an existing Next.js application toward the App Router while reviewing data fetching, component boundaries, routing, caching, and existing functionality.',
  },
  {
    icon: Layers,
    title: 'Legacy Frontend Modernization',
    desc: 'Replace outdated frontend architecture with a more maintainable Next.js structure while protecting the business functionality that already works.',
  },
  {
    icon: ArrowRightLeft,
    title: 'Existing Next.js Codebase Takeover',
    desc: 'We can review and continue an existing Next.js project when a business needs a new development partner, technical improvements, or ongoing feature development.',
  },
]

export default function Migrations() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js Migration &amp; Modernization.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Moving an existing website or application to Next.js requires more than rebuilding the frontend. We first review the current architecture, content, URLs, data, integrations, functionality, and technical limitations.
          </p>
        </div>

        {/* Modality E: 5 Editorial Divided Continuum Rows */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {migrationTypes.map((mig, idx) => {
            const Icon = mig.icon
            return (
              <div
                key={idx}
                className="grid grid-cols-1 gap-4 py-7 sm:py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex items-center gap-4 md:col-span-5">
                  <Icon className="h-5 w-5 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {mig.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 md:col-span-7">
                  {mig.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
