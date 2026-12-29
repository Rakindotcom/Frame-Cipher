'use client'

import React from 'react'
import {
  Compass,
  Search,
  Users,
  Network,
  Calendar,
  BarChart3,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const stepIcons = [
  Compass,
  Search,
  Users,
  Network,
  Calendar,
  BarChart3,
]

const onboardingSteps = [
  {
    step: '01',
    title: 'Goal & Scope Alignment',
    timeline: 'Day 1–2',
    desc: 'Clarify your business priorities, offers, active markets, and what content needs to accomplish.',
  },
  {
    step: '02',
    title: 'Content Audit & Baseline',
    timeline: 'Week 1–2',
    desc: 'Inventory existing pages to uncover strengths, declining assets, overlaps, and quick wins.',
  },
  {
    step: '03',
    title: 'Audience & Gap Research',
    timeline: 'Week 2',
    desc: 'Map ICP questions, search intent, competitive coverage, and missing buyer-journey topics.',
  },
  {
    step: '04',
    title: 'Topic Cluster Architecture',
    timeline: 'Week 3',
    desc: 'Organize pillars, supporting clusters, internal-link pathways, and priority tiers.',
  },
  {
    step: '05',
    title: 'Briefs & Editorial Calendar',
    timeline: 'Week 3–4',
    desc: 'Deliver production-ready briefs and a realistic publishing calendar aligned to team capacity.',
  },
  {
    step: '06',
    title: 'Review & Ongoing Refinement',
    timeline: 'Handoff & Quarterly',
    desc: 'Walk through the strategy together and refine priorities as performance evidence grows.',
  },
]

export default function CTA() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* 6-Step Onboarding Matrix */}
        <div className="mb-16">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              What happens next after you reach out
            </h2>
            <p className="mt-3 text-sm sm:text-base font-normal text-zinc-300">
              A clear 6-step path from content audit and audience research to a prioritized roadmap your team can execute.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {onboardingSteps.map((step, index) => {
              const IconComponent = stepIcons[index] || Compass
              return (
                <article
                  key={step.step}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.2] hover:bg-[#151518] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <IconComponent
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {step.timeline}
                    </p>

                    <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.desc}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Master Conversion Banner (HomeCTA Pattern) */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-frame-accent/60 before:to-transparent">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
              Start Your Content
              <br className="hidden sm:inline" /> Strategy
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:inline-flex font-heading text-6xl font-light text-purple-600 transition-transform duration-200 group-hover:translate-x-2"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-8 max-w-3xl space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            <p className="text-white font-medium">
              If your business is publishing content without a clear system behind it, the
              first step is not another blog post. It is understanding what you already
              have, what your audience needs, where the opportunities are, and what should
              happen next.
            </p>
            <p className="text-zinc-300">
              Framecipher can build the strategy, roadmap, and planning system your team
              needs to create content with a clear purpose. Build the strategy first. Then
              build the content.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <PosterButton href="/contact" variant="primary">
              Get a Free Strategy Consultation
            </PosterButton>
            <PosterButton href="/contact" variant="outline">
              Request a Custom Quote
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
