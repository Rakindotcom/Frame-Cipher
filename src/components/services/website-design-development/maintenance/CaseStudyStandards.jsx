'use client'

import React from 'react'
import { Check, Monitor, CircleAlert, Wrench, CircleCheck, ShieldCheck, Search } from 'lucide-react'

const caseStudyPillars = [
  {
    icon: Monitor,
    title: 'Website Type & Platform',
    desc: 'Business, ecommerce, content blog, or custom application running across WordPress, WooCommerce, Shopify, Webflow, Magento, or Next.js.',
  },
  {
    icon: CircleAlert,
    title: 'The Challenge',
    desc: 'Technical or operational issues the website was experiencing, such as outdated plugin conflicts, slow checkout latency, or unverified backups.',
  },
  {
    icon: Wrench,
    title: 'Maintenance Work',
    desc: 'Safe staging updates, security hardening, backup restoration testing, database optimization, 24/7 monitoring, and custom troubleshooting.',
  },
  {
    icon: CircleCheck,
    title: 'Verified Result',
    desc: 'Restored uptime, faster page load speeds, resolved form/checkout errors, and seamless handover of maintenance responsibility.',
  },
  {
    icon: ShieldCheck,
    title: 'Ongoing Care',
    desc: 'Scheduled monthly update cycles, proactive vulnerability scans, database grooming, and rapid incident response.',
  },
  {
    icon: Search,
    title: 'Root Cause & Prevention',
    desc: 'Detailed post-incident breakdown explaining why the issue happened, how it was resolved, and preventative steps taken to prevent recurrence.',
  },
]

const technicalCapabilities = [
  'Zero-Downtime Safe Patching',
  'Simulated Disaster Recovery',
  '24/7 Endpoint Health Checks',
  'Checkout & Form Integrity',
  'Sub-Second Core Web Vitals',
  'Third-Party API Monitoring',
  'Malware & Vulnerability Scans',
  'Transparent Monthly Logs',
]

export default function CaseStudyStandards() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Evidence &amp; Verification
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Each Maintenance Case Study Highlights.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            We document our maintenance engagements with real operational evidence, showing how proactive engineering prevents costly downtime and protects revenue.
          </p>
        </div>

        {/* 6 Stage Pillars Grid - Modality B Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudyPillars.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Operational Safeguards Card - Modality B */}
        <div className="relative mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            Core Technical Capabilities Demonstrated
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {technicalCapabilities.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs sm:text-sm font-normal text-zinc-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
