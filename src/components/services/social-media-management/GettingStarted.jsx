'use client'

import React from 'react'
import {
  PhoneCall,
  Search,
  Compass,
  ShieldCheck,
  Rocket,
  TrendingUp,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const startSteps = [
  {
    number: '01',
    title: 'Book Your Free Consultation',
    icon: PhoneCall,
    body: 'Contact Framecipher by phone, WhatsApp, email, or our website form to discuss your business and social media requirements.',
    telemetry: { speed: 'Immediate', tag: 'Direct Connect', score: 'P0 Intake' },
  },
  {
    number: '02',
    title: 'Receive a Free Social Audit',
    icon: Search,
    body: 'We review your existing profiles, content, platform mix, and engagement to identify key opportunities and gaps.',
    telemetry: { speed: '3 Business Days', tag: 'Audit Delivery', score: 'Diagnostic' },
  },
  {
    number: '03',
    title: 'Get a Custom Content Strategy',
    icon: Compass,
    body: 'We recommend the right platform mix, content approach, content pillars, and publishing structure based on your goals.',
    telemetry: { speed: 'Pillar Mapping', tag: 'Custom Scope', score: 'Strategic' },
  },
  {
    number: '04',
    title: 'Approve the Plan',
    icon: ShieldCheck,
    body: 'You review the proposed strategy and content direction before publishing begins. No surprises or unapproved live posts.',
    telemetry: { speed: 'Client Gate', tag: 'Sign-off', score: '100% Owned' },
  },
  {
    number: '05',
    title: 'Content Creation & Posting Begins',
    icon: Rocket,
    body: 'Our in-house team creates, schedules, publishes, and manages your approved social content across the agreed platforms.',
    telemetry: { speed: 'Sprint 01', tag: 'Live Publishing', score: 'In-House' },
  },
  {
    number: '06',
    title: 'Monthly Reporting & Optimization',
    icon: TrendingUp,
    body: 'You receive regular performance reporting, insights, and recommendations so the strategy can evolve based on what is actually working.',
    telemetry: { speed: 'Monthly Cycle', tag: 'Audit Grade', score: 'Compounding' },
  },
]

export default function GettingStarted() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What Happens After You Contact Us?
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Getting started is straightforward, and nothing is published before you approve the direction.
          </p>
        </div>

        {/* 6 Steps Nuxt Module Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {startSteps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {step.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{step.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
