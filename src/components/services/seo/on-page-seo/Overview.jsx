'use client'

import React from 'react'
import { Search, Check, Sliders, Target } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const intentChecklist = [
  'What users are trying to accomplish with the search',
  'What types of pages currently appear for the query',
  'What information those pages provide',
  'Which important topics your page currently misses',
  'How the content should be organized',
  'Which keywords and related concepts belong on the page',
  'Which internal pages should support or receive authority from the page',
  'How metadata can improve search visibility and click-through potential',
  'Whether the page provides a clear next step for the visitor',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            On-Page SEO Built Around Search Intent.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            On-page SEO is more than adding keywords to a page. A strong page needs to answer the right question, cover the right topics, use a clear structure, and make it easy for users to take the next step.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Full Verbatim Paragraphs (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-5 text-base font-normal leading-relaxed text-zinc-300">
              <p>
                We begin by analyzing the search intent behind the target query. The same keyword can require very different content depending on whether someone wants an answer, comparison, service, product, location, or solution.
              </p>
              <p>
                For example, a user searching for a product may expect product information, pricing, reviews, specifications, and a clear path to purchase. Someone searching for an informational topic may instead want an explanation, examples, supporting evidence, and answers to related questions.
              </p>
              <p className="border-l-2 border-purple-600/60 pl-4 text-zinc-200">
                Our on-page SEO work connects those expectations with the page itself.
              </p>
            </div>

            {/* Intent Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
                <div className="flex items-center justify-between">
                  <Target className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                  Right Result for the Query
                </h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">
                  The goal is not to make a page look optimized on paper. The goal is to make the page the right result for the search intent it targets.
                </p>
              </div>

              <div className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
                <div className="flex items-center justify-between">
                  <Sliders className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                  Frictionless Decision Flow
                </h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">
                  Every section guides visitors towards informed choices, connecting search queries with relevant conversion paths.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: We Look At Checklist (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <Search className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                Diagnostic Checklist
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white leading-snug">
              We look at:
            </h3>

            <ul className="space-y-2.5 border-t border-white/[0.06] pt-5">
              {intentChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/[0.06] pt-6">
              <PosterButton href="/contact" className="w-full justify-center whitespace-nowrap">
                Get Free Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
