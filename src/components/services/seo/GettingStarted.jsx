'use client'

import React from 'react'
import {
  FileText,
  KeyRound,
  FolderArchive,
  Target,
  Send,
  SearchCheck,
  Compass,
  CheckCircle2,
  Rocket,
  BarChart3,
} from 'lucide-react'

const startRequirements = [
  {
    icon: FileText,
    title: 'Website & Business Information',
    body: 'We need your website, core products or services, target customers, business goals, and the markets you want to reach.',
    telemetry: { speed: 'Domain/Asset', tag: 'Core Details', score: 'P0' },
  },
  {
    icon: KeyRound,
    title: 'Search & Analytics Access',
    body: 'Where available, access to Google Search Console, Google Analytics, Google Business Profile, and relevant website or CMS systems can help us make more informed recommendations.',
    telemetry: { speed: 'GSC/GA4', tag: 'Telemetry', score: 'P0' },
  },
  {
    icon: FolderArchive,
    title: 'Existing Marketing Assets',
    body: 'Existing content, keyword research, previous SEO work, paid campaigns, brand materials, and previous reports can provide useful context.',
    telemetry: { speed: 'Context', tag: 'History', score: 'P1' },
  },
  {
    icon: Target,
    title: 'Business Goals',
    body: 'Tell us what organic search should help you achieve, whether that means leads, sales, calls, bookings, ecommerce revenue, signups, or stronger visibility in a new market.',
    telemetry: { speed: 'Conversion', tag: 'KPI Scope', score: 'P0' },
  },
]

const auditSteps = [
  {
    number: '01',
    icon: Send,
    title: 'Submit Your Website',
    body: 'Send us your website, target market, and a brief description of what you want to achieve through search.',
    telemetry: { speed: 'Day 1', tag: 'Intake', score: 'P0' },
  },
  {
    number: '02',
    icon: SearchCheck,
    title: 'Receive the Initial Review',
    body: 'We review the website and identify important SEO opportunities, limitations, and areas that deserve attention.',
    telemetry: { speed: 'Day 2-3', tag: 'Diagnostic', score: 'P0' },
  },
  {
    number: '03',
    icon: Compass,
    title: 'Get Your SEO Strategy',
    body: 'We explain the key findings, priorities, recommended services, expected scope, and practical next steps based on your website.',
    telemetry: { speed: 'Day 4', tag: 'Strategy', score: 'P0' },
  },
  {
    number: '04',
    icon: FileText,
    title: 'Review the Proposal',
    body: 'You receive a custom quotation and can review the recommended work before making a commitment.',
    telemetry: { speed: 'Day 5', tag: 'Scope/Quote', score: 'P0' },
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Approve the Plan',
    body: 'No major implementation begins until the agreed strategy and scope are approved.',
    telemetry: { speed: 'Kickoff', tag: 'Approval', score: 'P0' },
  },
  {
    number: '06',
    icon: Rocket,
    title: 'SEO Implementation Begins',
    body: 'Our in-house team starts the approved technical, content, on-page, local, ecommerce, or authority-building work.',
    telemetry: { speed: 'Sprint 1', tag: 'Execution', score: 'P0' },
  },
  {
    number: '07',
    icon: BarChart3,
    title: 'Monitor, Report & Improve',
    body: 'We monitor performance, report completed work and important changes, and adjust priorities as the campaign develops.',
    telemetry: { speed: 'Ongoing', tag: 'Telemetry', score: 'Active' },
  },
]

export default function GettingStarted() {
  return (
    <div className="border-b border-white/[0.08] bg-[#09090B] text-white">
      {/* SECTION 1: WHAT YOU NEED TO GET STARTED */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              What You Need to Get Started With SEO.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              A strong SEO campaign starts with the right information and access.
            </p>
          </div>

          {/* Modality B Matrix for 4 requirements */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {startRequirements.map((item, index) => {
              const Icon = item.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        REQ_0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT HAPPENS AFTER YOU REQUEST YOUR FREE SEO AUDIT? */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              What Happens After You Request Your Free SEO Audit?
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Getting started is straightforward.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Step Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {auditSteps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        STEP_{step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
