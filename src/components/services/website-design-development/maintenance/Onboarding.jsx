'use client'

import React from 'react'
import { Key, ShieldAlert, Database, Activity, CircleCheck, FileText } from 'lucide-react'

const onboardingSteps = [
  {
    number: '01',
    icon: Key,
    title: 'Access & Technology Review',
    description: 'We confirm access to the website, hosting, domain, analytics, relevant third-party services, and other systems required for maintenance.',
  },
  {
    number: '02',
    icon: ShieldAlert,
    title: 'Security & Update Review',
    description: 'We check the current update status, known vulnerabilities, outdated dependencies, security configuration, and existing technical issues.',
  },
  {
    number: '03',
    icon: Database,
    title: 'Backup Baseline',
    description: 'We review the current backup setup and establish a reliable backup and recovery process appropriate for the website.',
  },
  {
    number: '04',
    icon: Activity,
    title: 'Performance & Uptime Baseline',
    description: 'We review website availability, performance, important pages, and critical user journeys so future changes can be compared against a known starting point.',
  },
  {
    number: '05',
    icon: CircleCheck,
    title: 'Critical Function Review',
    description: 'For ecommerce and lead-generation websites, we identify important functions such as forms, checkout, payments, bookings, CRM connections, and other business-critical integrations.',
  },
  {
    number: '06',
    icon: FileText,
    title: 'Maintenance Plan',
    description: 'We turn the assessment into a practical maintenance scope covering update frequency, backup requirements, monitoring, support, content work, reporting, and response priorities.',
  },
]

export default function Onboarding() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Initial Baseline
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Website Health Audit &amp; Maintenance Onboarding.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Before routine maintenance begins, we establish a clear picture of the website&apos;s current condition.
          </p>
        </div>

        {/* 6 Onboarding Steps Grid - Modality B Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {onboardingSteps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
