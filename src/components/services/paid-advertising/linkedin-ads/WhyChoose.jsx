'use client'

import React from 'react'
import { ShieldCheck, Users, Target, BarChart2, Globe, Lock } from 'lucide-react'

const advantages = [
  {
    title: 'One In-House Team',
    icon: Users,
    body: 'LinkedIn Ads does not operate separately from creative, content, landing pages, websites, analytics, or conversion systems. Framecipher brings these capabilities together through one in-house team, making it easier to identify and fix problems outside the ad account itself.',
  },
  {
    title: 'ICP Before Campaign Setup',
    icon: Target,
    body: 'We start with who the business needs to reach and how those people participate in the buying process before selecting targeting options. That connects advertising strategy with the actual sales strategy.',
  },
  {
    title: 'Lead Quality Over Vanity Metrics',
    icon: BarChart2,
    body: 'We do not treat impressions, clicks, or raw form submissions as the final business outcome. Where reliable data is available, we look at qualified leads, opportunities, pipeline contribution, and downstream results.',
  },
  {
    title: 'Bangladesh & Global B2B Experience',
    icon: Globe,
    body: 'Framecipher is based in Bangladesh and supports businesses targeting both local and international B2B markets. Campaign strategy can be adapted to different industries, target-account structures, countries, audience sizes, and sales cycles.',
  },
  {
    title: 'Transparent Account Ownership',
    icon: Lock,
    body: 'Your LinkedIn Campaign Manager account remains under your control. You retain access to campaign history, advertising data, audiences, spend information, and performance reporting throughout the engagement.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Businesses Choose Framecipher for LinkedIn Ads.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ICP definition, professional audience targeting, creative, and CRM measurement working together under one in-house team.
          </p>
        </div>

        {/* 3-Column Modality B Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              </div>
            )
          })}

          {/* Account Access Guarantee Card */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-purple-600/40 bg-[#121214] p-6 sm:p-8 space-y-4 transition-colors duration-200 hover:border-purple-600/70 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/60 before:to-transparent">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <ShieldCheck
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  06
                </span>
              </div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                Full Ownership, Always
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Campaign history, advertising data, audiences, and spend information stay under your direct ownership throughout the engagement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
