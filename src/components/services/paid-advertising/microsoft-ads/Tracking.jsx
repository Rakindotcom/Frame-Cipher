'use client'

import React from 'react'
import { Activity, Target, LineChart, ShieldCheck } from 'lucide-react'

const trackingComponents = [
  {
    icon: Activity,
    title: 'Universal Event Tracking (UET)',
    desc: 'The technical foundation of Microsoft Advertising. We deploy and validate UET tags to collect real-time website interaction data, dynamic revenue values, and user behavior.',
  },
  {
    icon: Target,
    title: 'Granular Conversion Goals',
    desc: 'Configuring precise conversion goals aligned with real business value—purchases, multi-step lead forms, phone calls, demo bookings, and high-intent resource downloads.',
  },
  {
    icon: LineChart,
    title: 'GA4 & UTM Attribution',
    desc: 'Enforcing uniform UTM parameter taxonomy so Microsoft Ads sessions, assisted conversions, and bounce rates can be analyzed transparently inside Google Analytics 4.',
  },
  {
    icon: ShieldCheck,
    title: 'CRM Offline Conversion Import',
    desc: 'Connecting lead generation campaigns with CRM pipeline milestones to evaluate cost per qualified lead (SQL) and closed revenue rather than shallow form fills.',
  },
]

export default function Tracking() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Tracking Microsoft Ads From Click to Conversion.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Reliable tracking is essential for optimizing Microsoft Advertising campaigns against real business outcomes, cash flow, and client acquisition economics. We audit and test all UET tags and enhanced conversion parameters prior to campaign launch to protect bidding algorithm integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 xl:grid-cols-4">
          {trackingComponents.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between bg-[#121214] p-6 transition-colors duration-200 hover:bg-[#18181B]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-medium text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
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
