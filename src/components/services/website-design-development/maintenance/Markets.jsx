'use client'

import React from 'react'
import { Check, Building, Globe } from 'lucide-react'

const bangladeshMaintenancePoints = [
  'Mobile-first usage across the country',
  'Local business workflows',
  'Payment integrations (bKash, Nagad)',
  'Other market-specific requirements',
]

const internationalMaintenancePoints = [
  'Technology stack on the target platform',
  'Operating hours and support windows',
  'Integrations and business requirements',
  'Target-market context for every change',
]

export default function Markets() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Global Delivery
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Website Maintenance for Bangladesh &amp; International Businesses.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Framecipher is based in Dhaka and provides website maintenance for businesses in Bangladesh and international markets.
          </p>
        </div>

        {/* 2 Regional Cards - Modality B */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Bangladesh Websites Card */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Building className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
              </div>
              <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium text-white">
                Bangladesh Websites
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal text-zinc-300">
                Maintenance can consider:
              </p>
              <ul className="mt-5 space-y-3 text-sm sm:text-base font-normal text-zinc-200">
                {bangladeshMaintenancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* International Websites Card */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium text-white">
                International Websites
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal text-zinc-300">
                We adapt the support process around:
              </p>
              <ul className="mt-5 space-y-3 text-sm sm:text-base font-normal text-zinc-200">
                {internationalMaintenancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
