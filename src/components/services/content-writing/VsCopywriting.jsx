'use client'

import React from 'react'
import { BookOpen, Megaphone, Layers, Check } from 'lucide-react'

const contentWritingExamples = [
  'Blog posts',
  'Guides',
  'Educational articles',
  'Industry content',
  'Website information',
  'Customer education content',
  'Case studies',
]

const copywritingExamples = [
  'Landing pages',
  'Sales pages',
  'Promotional emails',
  'Product copy',
  'Ad copy',
  'Conversion-focused website sections',
  'Calls to action',
]

export default function VsCopywriting() {
  return (
    <section
      id="vs-copywriting"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Content Writing vs. Copywriting
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The terms are often used interchangeably, but they usually serve different purposes.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Content Writing */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <BookOpen
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Content Writing
            </h3>
            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Content writing generally focuses on informing, educating, answering questions, building topical coverage, and supporting long-term audience or search visibility.
            </p>
            <p className="mt-4 font-mono text-xs text-zinc-400">Examples include:</p>
            <ul className="mt-3 space-y-2 border-t border-white/[0.06] pt-4">
              {contentWritingExamples.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Copywriting */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Megaphone
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Copywriting
            </h3>
            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Copywriting is generally more focused on persuasion and action.
            </p>
            <p className="mt-4 font-mono text-xs text-zinc-400">Examples include:</p>
            <ul className="mt-3 space-y-2 border-t border-white/[0.06] pt-4">
              {copywritingExamples.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* When Your Business Needs Both */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <Layers className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              When Your Business Needs Both
            </h3>
          </div>
          <div className="mt-4 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-4xl">
            <p>Most businesses do not need to choose one.</p>
            <p>
              A strong content system may use educational articles to attract and inform an audience, website copy to explain the business, product content to support buying decisions, and conversion-focused copy to encourage the next action.
            </p>
            <p className="text-zinc-200">
              Framecipher can coordinate those writing requirements within one broader content engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
