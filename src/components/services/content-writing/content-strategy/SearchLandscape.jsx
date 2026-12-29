'use client'

import React from 'react'
import { Check, Sparkles } from 'lucide-react'

const searchElements = [
  'Search intent mapping',
  'Question-based content opportunities',
  'Entity and topic relationships',
  'Clear answer structures',
  'Comprehensive topical coverage',
  'First-hand expertise and useful evidence',
  'Content that directly addresses user questions',
  'Strong internal relationships between related topics',
]

export default function SearchLandscape() {
  return (
    <section
      id="search-landscape"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Content Strategy for SEO, AEO &amp; AI Search
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Search behavior continues to expand beyond traditional keyword queries.
              </p>
              <p>
                A modern content strategy can account for traditional search,
                answer-focused experiences, and emerging AI-driven discovery.
              </p>
              <p className="text-zinc-300">
                The objective is not to chase every new search feature. It is to build
                useful, well-structured content that can serve people across changing
                discovery environments.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Sparkles
                  className="h-7 w-7 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  SEO · AEO · AI
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                Where relevant, we incorporate:
              </h3>

              <ul className="mt-5 space-y-3">
                {searchElements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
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
