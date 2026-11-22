'use client'

import React from 'react'
import {
  Search,
  FileText,
  Database,
  ShieldCheck,
  Activity,
  LifeBuoy,
  BarChart3,
  RefreshCw,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Website Health Audit',
    description: 'We review the platform, access, security, backups, performance, integrations, and important website functions.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Maintenance Plan Scoping',
    description: 'We define the update frequency, backup requirements, monitoring scope, content support, technical support, and response priorities.',
  },
  {
    number: '03',
    icon: Database,
    title: 'Backup & Monitoring Setup',
    description: 'We establish the required backup process and configure the appropriate monitoring for uptime, performance, errors, and important functionality.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Safe Updates & Maintenance',
    description: 'Where the platform and environment allow, updates are reviewed and tested before they are applied to the live website.',
  },
  {
    number: '05',
    icon: Activity,
    title: 'Ongoing Monitoring & Support',
    description: 'We monitor the website and handle scheduled maintenance, minor changes, troubleshooting, and identified issues according to the selected plan.',
  },
  {
    number: '06',
    icon: LifeBuoy,
    title: 'Incident Response',
    description: 'When a critical issue occurs, we investigate the cause, protect the available data, restore functionality where possible, and document the issue.',
  },
  {
    number: '07',
    icon: BarChart3,
    title: 'Reporting & Recommendations',
    description: 'Regular reports show completed maintenance, important issues found, and recommendations for keeping the website healthy.',
  },
  {
    number: '08',
    icon: RefreshCw,
    title: 'Quarterly Architecture Review',
    description: 'Every quarter we conduct an end-to-end evaluation of your hosting footprint, third-party software overhead, and scalability bottlenecks to future-proof your digital operations.',
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Operating Model
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Approach Website Maintenance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our maintenance process focuses on preventing avoidable problems and keeping the website&apos;s condition visible over time.
          </p>
        </div>

        {/* 8 Steps Grid - Modality B Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium text-white">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-6 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
