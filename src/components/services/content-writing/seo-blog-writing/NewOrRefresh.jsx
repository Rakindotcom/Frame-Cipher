'use client'

import React from 'react'
import { FilePlus2, RefreshCw, Layers, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const newContentSignals = [
  'The topic is not covered',
  'A distinct search intent deserves its own page',
  'Your existing content does not adequately address the query',
  'A new business, product, service, or market opportunity has emerged',
]

const refreshSignals = [
  'The article is outdated',
  'Important information has changed',
  'Competitors have expanded their coverage',
  'The page has useful existing visibility',
  'The structure is weak',
  'Important questions are missing',
  'The article no longer matches the search intent well',
]

export default function NewOrRefresh() {
  return (
    <section
      id="new-or-refresh"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              New Content or Content Refresh: Which Do You Need?
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Creating another article is not always the best answer.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request a Content Review
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* New Content */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <FilePlus2
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              When to Create New Content
            </h3>
            <p className="mt-2.5 text-sm text-zinc-300">New content may make sense when:</p>
            <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
              {newContentSignals.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Refresh Existing Content */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <RefreshCw
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              When to Refresh Existing Content
            </h3>
            <p className="mt-2.5 text-sm text-zinc-300">A refresh may make more sense when:</p>
            <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
              {refreshSignals.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Consolidate */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Layers
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              When Content Should Be Consolidated
            </h3>
            <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              <p>Sometimes multiple pages target overlapping topics.</p>
              <p>
                In those situations, creating even more articles may increase duplication rather than improve coverage.
              </p>
              <p>
                Depending on the site and search intent, it may be more appropriate to consolidate, redirect, restructure, or clearly differentiate overlapping content.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
