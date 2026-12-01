'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Check, ShieldCheck, MessageSquare } from 'lucide-react'

const managedItems = [
  'Comments and replies in brand voice',
  'Direct messages and customer inquiries',
  'Brand mentions and social sentiment',
  'Basic product or pricing questions',
  'Review monitoring and reputation care',
  'Spam, bot, and troll moderation',
  'Community conversations and engagement',
  'Lead and complex customer escalation',
]

const governanceMetrics = [
  { label: 'Response SLA', value: '< 2 Hours Active' },
  { label: 'Escalation Flow', value: 'Direct Client Gate' },
  { label: 'Voice Model', value: 'Pre-Approved Brand Guide' },
  { label: 'Spam Filtering', value: 'Daily Continuous Triage' },
]

export default function CommunityCare() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Community Management &amp; Social Customer Care.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Your audience expects more than scheduled content. They may ask questions, request pricing, comment on a post, send a direct message, mention your business, or raise a concern. Our community management service keeps those interactions organized, professional, and timely.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch border-t border-white/[0.08] pt-12">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                    First Impression Reality
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                  Active Dialogue, Zero Silence
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                  <p>
                    Depending on your plan, we manage the day-to-day conversation around your brand so an unanswered question does not sit publicly for days. That kind of silence reflects on the business as much as the content itself does.
                  </p>
                  <p>
                    Your team remains involved whenever a response requires internal information, approval, or a business decision. We respond in your approved brand voice and flag anything that needs you rather than guessing on your behalf.
                  </p>
                </div>
              </div>

              {/* Clean Divided Governance Metric Rows (Zero box-in-box) */}
              <div className="divide-y divide-white/[0.06] border-t border-white/[0.06] pt-2">
                {governanceMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="font-mono text-xs text-zinc-400">{metric.label}</span>
                    <span className="font-mono text-xs font-medium text-white">{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <MessageSquare className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                  Managed Community Inclusions
                </h3>

                {/* Clean Borderless 2-Column List */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.06] pt-6">
                  {managedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-4">
                <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                  Improve Your Social Customer Care &rarr;
                </PosterButton>
                <PosterButton
                  href="/services/social-media-management/community-management"
                  variant="outline"
                  className="whitespace-nowrap"
                >
                  Community Management Detail &rarr;
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
