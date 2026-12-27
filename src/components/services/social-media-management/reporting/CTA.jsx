'use client'

import React from 'react'
import {
  MessageSquare,
  Target,
  Database,
  Layers,
  FileBarChart2,
  Presentation,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const stepIcons = [
  MessageSquare,
  Target,
  Database,
  Layers,
  FileBarChart2,
  Presentation,
]

const onboardingSteps = [
  {
    step: '01',
    title: 'Initial Consultation',
    timeline: 'Within 24 Hours',
    desc: 'Discovery call to align on your business goals, active social platforms, and reporting priorities.',
  },
  {
    step: '02',
    title: 'KPI & Goal Definition',
    timeline: 'Day 2–3',
    desc: 'Selecting the business-focused KPIs that match your objectives instead of generic vanity metrics.',
  },
  {
    step: '03',
    title: 'Access & Tracking Audit',
    timeline: 'Day 3–5',
    desc: 'Reviewing native platform analytics, website tracking, campaign UTM data, and reporting limitations.',
  },
  {
    step: '04',
    title: 'Cross-Platform Consolidation',
    timeline: 'Week 1',
    desc: 'Structuring data from Facebook, Instagram, LinkedIn, TikTok, and YouTube within platform-specific context.',
  },
  {
    step: '05',
    title: 'Monthly Report Delivery',
    timeline: 'Monthly Schedule',
    desc: 'Clear executive summary, content wins and underperformers, audience insights, and next-month actions.',
  },
  {
    step: '06',
    title: 'Walkthrough & Trend Review',
    timeline: 'Ongoing Cycle',
    desc: 'Team walkthroughs and multi-month trend analysis to guide your next content and campaign cycle.',
  },
]

export default function CTA() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Onboarding Roadmap: What happens next after you reach out */}
        <div className="mb-16">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              What happens next after you reach out
            </h2>
            <p className="mt-3 text-sm sm:text-base font-normal text-zinc-300">
              A clear 6-step onboarding path from KPI selection and tracking setup to your monthly social media performance reports and walkthroughs.
            </p>
          </div>

          {/* Nuxt-Grade Module Cards Grid (6 Onboarding Steps) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {onboardingSteps.map((step, index) => {
              const IconComponent = stepIcons[index] || MessageSquare
              return (
                <article
                  key={step.step}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.2] hover:bg-[#151518] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <IconComponent
                        className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">{step.timeline}</p>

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
          {/* Heading beside oversized directional arrow */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
              Ready to Understand What Your
              <br className="hidden sm:inline" /> Social Media Is Actually Doing?
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <div className="max-w-2xl space-y-3 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              <p>
                Your social media report should do more than show whether numbers went up or down.
              </p>
              <p className="text-zinc-300">
                Framecipher turns social performance data into clear context, useful insights, and practical recommendations for the next planning cycle.
              </p>
            </div>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                Request a Monthly Reporting Consultation
              </PosterButton>
              <PosterButton
                href="/services/social-media-management"
                variant="outline"
                className="w-full justify-center"
              >
                Explore Social Media Management
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
