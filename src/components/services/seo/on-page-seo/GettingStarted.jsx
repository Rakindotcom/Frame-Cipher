'use client'

import React from 'react'
import {
  FileText,
  KeyRound,
  Layout,
  Target,
  Send,
  BarChart3,
  Search,
  ClipboardList,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react'

const startRequirements = [
  {
    num: '01',
    icon: FileText,
    title: 'Website & Target Pages',
    body: 'Your website, the pages you most want to improve, and what you want each page to achieve.',
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'Search & Analytics Access',
    body: 'Search Console and analytics access where available, so important pages are reviewed against how they actually perform.',
  },
  {
    num: '03',
    icon: Layout,
    title: 'Content & Business Context',
    body: 'Current page content, target keywords if known, and a sense of the audience and market you want to reach.',
  },
  {
    num: '04',
    icon: Target,
    title: 'Business Goals',
    body: 'Tell us which markets matter, whether that is Bangladesh, international markets, or both.',
  },
]

const onPageSteps = [
  {
    num: '01',
    icon: Send,
    title: 'Send Us Your Pages',
    body: 'Share the pages you want optimized and a brief description of what they should achieve.',
  },
  {
    num: '02',
    icon: BarChart3,
    title: 'Share Search & Analytics Access',
    body: 'Search Console and analytics access help us review pages against real performance data.',
  },
  {
    num: '03',
    icon: Search,
    title: 'Receive an On-Page Review',
    body: 'We compare each page against the intent behind its target queries and identify the changes that matter most.',
  },
  {
    num: '04',
    icon: ClipboardList,
    title: 'Review the Optimization Plan',
    body: 'You receive a clear plan of content, structure, metadata, and internal-link changes before any work begins.',
  },
  {
    num: '05',
    icon: CheckCircle2,
    title: 'Implementation & Approval',
    body: 'Approved changes are applied page by page, with your review at each stage before anything goes live.',
  },
  {
    num: '06',
    icon: RefreshCw,
    title: 'Monitor & Refine',
    body: 'We track performance after implementation and refine pages based on the evidence rather than a fixed checklist.',
  },
]

export default function GettingStarted() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Onboarding Checklist */}
      <section className="relative isolate border-b border-white/[0.08] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What You Need to Start On-Page SEO.
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              On-page work starts with the right pages, access, and context.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {startRequirements.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.num}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Workflow Steps */}
      <section className="relative isolate border-b border-white/[0.08] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              After You Request Your On-Page Review.
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Getting started is straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {onPageSteps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.num}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      Step {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
