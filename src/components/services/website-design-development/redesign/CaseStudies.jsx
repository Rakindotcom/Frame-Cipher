'use client'

import React from 'react'
import { Check } from 'lucide-react'

const caseStudyPillars = [
  {
    title: 'The Starting Point',
    desc: 'Original website, legacy platform, accumulated technical debt, and existing performance bottlenecks.',
  },
  {
    title: 'The Challenge',
    desc: 'Real UX friction, mobile usability issues, SEO preservation risks, and specific business conversion targets.',
  },
  {
    title: 'What We Changed',
    desc: 'Information architecture restructuring, modern UI design, clean code redevelopment, and 1-to-1 redirect mapping.',
  },
  {
    title: 'Before → After',
    desc: 'Side-by-side visual progression demonstrating improved hierarchy, readability, and modern brand alignment.',
  },
  {
    title: 'Verified Results',
    desc: 'Sub-second Core Web Vitals, 100% organic search equity preserved, and measurable improvements in qualified inquiries.',
  },
]

const trackedMetrics = [
  'Core Web Vitals & Speed Scores',
  'Preserved Organic Search Rankings',
  'Form & Checkout Conversion Rates',
  'Mobile Usability & Engagement',
  'Zero 404 Crawl Error Rate',
  'Clean CMS Content Management',
  'Zero-Downtime DNS Cutover',
  'Qualified Leads & Inquiries',
]

export default function CaseStudies() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Each Redesign Case Study Demonstrates.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We document our redesign projects from original diagnostic audit through live cutover, highlighting the concrete technical and commercial outcomes achieved.
          </p>
        </div>

        {/* 5 Stage Cards Grid: Modality B */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {caseStudyPillars.map((item, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.14] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-purple-400 tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-lg sm:text-xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Metrics Tracked Post-Redesign */}
        <div className="relative overflow-hidden mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
            Performance Metrics
          </span>
          <h3 className="mt-2 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
            Core Metrics Tracked Post-Redesign
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {trackedMetrics.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-xs sm:text-sm font-medium text-zinc-200">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs sm:text-sm text-zinc-400 font-normal">
            All published results reflect genuine analytics, Search Console verification, and client-approved benchmarks.
          </p>
        </div>
      </div>
    </section>
  )
}
