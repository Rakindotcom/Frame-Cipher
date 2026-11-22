'use client'

import React from 'react'
import { Check } from 'lucide-react'

const takeoverChecklist = [
  'Platform and technology stack',
  'Website access',
  'Hosting and domain setup',
  'Existing backups',
  'Security status',
  'Update backlog',
  'Plugin, app, or dependency issues',
  'Performance concerns',
  'Important integrations',
  'Known bugs',
  'Critical website functions',
  'SSL certificates and domain DNS records',
]

export default function Takeover() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Seamless Transition
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Website Maintenance for Existing or Third-Party Builds.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            You do not need to work with the original developer to maintain your website. We can take over maintenance for websites built by another agency, freelancer, internal team, or previous developer. Before ongoing maintenance begins, we review the current setup so we understand what we are taking responsibility for.
          </p>
        </div>

        {/* Takeover Audit Card - Modality B */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            Initial Takeover Review
          </h3>
          <p className="mt-2 text-sm font-normal text-zinc-300 mb-6">We assess:</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {takeoverChecklist.map((chk, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs sm:text-sm font-normal text-zinc-200 leading-snug">{chk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
