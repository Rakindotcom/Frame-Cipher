'use client'

import React from 'react'
import {
  Globe,
  BarChart3,
  Search,
  Compass,
  Download,
  Star,
  Activity,
  Send,
  CheckCircle2,
  ListFilter,
  FileText,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const startRequirements = [
  {
    code: 'REQ_01',
    icon: Globe,
    title: 'Website & Target Pages',
    body: 'Your website and the specific priority pages you want the campaign to support, whether those are key service pages, product categories, or linkable research assets.',
  },
  {
    code: 'REQ_02',
    icon: BarChart3,
    title: 'Search & Analytics Access',
    body: 'Google Search Console and Google Analytics access where available, so our team can evaluate referring domain movement against real impressions and traffic.',
  },
  {
    code: 'REQ_03',
    icon: Search,
    title: 'Backlink & Competitor Context',
    body: 'Business name, any existing backlink profile data, and the primary competitors you want us to benchmark for link gap analysis.',
  },
  {
    code: 'REQ_04',
    icon: Compass,
    title: 'Business Goals & Target Markets',
    body: 'Clarity on target geographic markets (Bangladesh, international territories such as US/UK/CA/AU/UAE, or both) and primary commercial objectives.',
  },
]

const linkBuildingSteps = [
  {
    step: 'STEP_01',
    icon: Send,
    title: 'Send Us Your Website',
    body: 'Share your website URL, the key pages you want referenced, and a brief description of your market and targets.',
  },
  {
    step: 'STEP_02',
    icon: BarChart3,
    title: 'Share Access & Context',
    body: 'Granting Search Console and analytics access lets us review historical backlink performance against search reality.',
  },
  {
    step: 'STEP_03',
    icon: FileText,
    title: 'Receive a Backlink Audit',
    body: 'Within approximately one week, you receive a full profile audit and competitor link gap analysis.',
  },
  {
    step: 'STEP_04',
    icon: ListFilter,
    title: 'Review the Target List',
    body: 'You review the campaign strategy, vetted publisher prospects, and outreach angles before any pitches are sent.',
  },
  {
    step: 'STEP_05',
    icon: CheckCircle2,
    title: 'Approve & Start Outreach',
    body: 'Approved targets move into personalized editorial pitching, guest content creation, and digital PR outreach.',
  },
  {
    step: 'STEP_06',
    icon: Globe,
    title: 'Monitor & Report',
    body: 'We verify every live placement, monitor domain changes, and provide transparent monthly reporting.',
  },
]

export default function GettingStarted() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header - Pure Unobstructed Heading */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What You Need to{' '}
            <span className="text-purple-600">Start Link Building.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Off-page work begins with clear priority pages, access to performance data, and insight into your competitive landscape.
          </p>
        </div>

        {/* 4 Requirements Grid - Nuxt Module Modality B Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {startRequirements.map((req) => {
            const Icon = req.icon
            return (
              <div
                key={req.code}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors hover:border-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {req.code}
                    </span>
                    <Icon className="h-7 w-7 text-purple-600 strokeWidth={1.75} transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {req.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {req.body}
                  </p>
                </div>

                {/* Telemetry Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] font-mono text-zinc-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Download className="h-3 w-3 text-purple-400/80" /> 100%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-purple-400/80" /> Verified
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Activity className="h-3 w-3 text-purple-400/80" /> Ready
                    </span>
                  </div>
                  <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-zinc-400">&gt;_</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* 6 Step Roadmap */}
        <div className="mt-16">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
              CAMPAIGN_LIFECYCLE
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-medium text-white">
              The 6-Step Onboarding Process
            </h3>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {linkBuildingSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors hover:border-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                      <span className="font-mono text-xs font-semibold text-purple-400">
                        {step.step}
                      </span>
                      <Icon className="h-6 w-6 text-purple-600 strokeWidth={1.75} transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <h4 className="mt-4 font-heading text-base sm:text-lg font-medium text-white">
                      {step.title}
                    </h4>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {step.body}
                    </p>
                  </div>

                  {/* Telemetry Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] font-mono text-zinc-500">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Download className="h-3 w-3 text-purple-400/80" /> Sprint
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-purple-400/80" /> Review
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Activity className="h-3 w-3 text-purple-400/80" /> SLA
                      </span>
                    </div>
                    <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-zinc-400">&gt;_</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Strip */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-1">
            <h3 className="font-heading text-xl font-medium text-white">
              Ready to evaluate your backlink baseline?
            </h3>
            <p className="text-sm text-zinc-400">
              Get an honest review of your existing profile and realistic gap opportunities.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact">
              Get Your Off-Page SEO Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
