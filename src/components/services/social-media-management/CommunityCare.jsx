'use client'

import React from 'react'
import Link from 'next/link'
import PosterButton from '../../home/PosterButton'
import {
  Check,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
  Download,
  Star,
  Activity,
} from 'lucide-react'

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
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Community Management &amp; Social Customer Care.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Your audience expects more than scheduled content. They may ask questions, request pricing, comment on a post, send a direct message, mention your business, or raise a concern. Our community management service keeps those interactions organized, professional, and timely.
          </p>
        </div>

        {/* 2-Column Split: Editorial Governance vs. Managed Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-start border-t border-white/[0.08] pt-12">
          {/* Left Column (5 cols): Narrative & Standards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                  First Impression Reality
                </span>
                <ShieldCheck className="h-5 w-5 text-purple-600" />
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

              {/* Structured Governance Metric Rows */}
              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                {governanceMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl bg-white/[0.02] border border-white/[0.04] px-3.5 py-2"
                  >
                    <span className="font-mono text-xs text-zinc-400">{metric.label}</span>
                    <span className="font-mono text-xs font-semibold text-white">{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Managed Deliverables Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  Managed Community Inclusions
                </h3>
                <MessageSquare className="h-5 w-5 text-purple-600" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {managedItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.04] bg-white/[0.02] p-3.5 transition-colors hover:border-white/[0.1] hover:bg-white/[0.04]"
                  >
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                <PosterButton href="/contact" variant="accent">
                  Improve Your Social Customer Care
                </PosterButton>
                <Link
                  href="/services/social-media-management/community-management"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-purple-400 hover:text-white transition-colors"
                >
                  <span>Community Management Detail</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                    <span>2h Response SLA</span>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                    <span>Brand Aligned</span>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                    <span>Active Triage</span>
                  </span>
                </div>
                <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0">
                  &gt;_
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
