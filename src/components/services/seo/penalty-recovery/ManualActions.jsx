'use client'

import React from 'react'
import {
  Link2Off,
  FileText,
  ShieldAlert,
  Layers,
  EyeOff,
  FileCode,
} from 'lucide-react'

const manualActions = [
  {
    title: 'Unnatural Links',
    icon: Link2Off,
    body: 'Google can issue a manual action when it detects a pattern of unnatural, artificial, deceptive, or manipulative links pointing to or from a site.',
    closing:
      'We investigate the link profile, identify relevant violations, support removal efforts, and disavow only where the situation meets Google’s guidance for that tool.',
    speed: 'P0 Urgent',
    tag: 'Spam Policy',
    score: 'Links Clean',
  },
  {
    title: 'Thin or Low-Value Content',
    icon: FileText,
    body: 'Content-focused manual actions can require significant remediation across affected pages.',
    closing:
      'We identify pages that provide little useful value, improve or remove them where appropriate, and strengthen important sections so the site provides a more useful experience.',
    speed: 'P0 Urgent',
    tag: 'Thin Pages',
    score: 'High Value',
  },
  {
    title: 'User-Generated & Third-Party Spam',
    icon: ShieldAlert,
    body: 'Spam appearing in comments, forums, profiles, or other user-generated areas can create site-level problems when it is not properly controlled.',
    closing:
      'We investigate affected sections, remove or restrict problematic content, and improve preventive controls where appropriate.',
    speed: 'P1 Priority',
    tag: 'UGC Spam',
    score: 'Moderation',
  },
  {
    title: 'Scaled Content & Spam Abuse',
    icon: Layers,
    body: 'Large volumes of low-value or automatically produced pages can create broader quality and spam concerns.',
    closing:
      'We review page patterns, content generation practices, indexing exposure, and the overall value of affected sections before planning remediation.',
    speed: 'P0 Urgent',
    tag: 'Scaled Abuse',
    score: 'Editorial',
  },
  {
    title: 'Cloaking & Sneaky Redirects',
    icon: EyeOff,
    body: 'Serving substantially different content to search engines and users, or using deceptive redirects, can create serious search-policy problems.',
    closing:
      'We investigate the implementation, identify affected URLs, correct the underlying behavior, and document the changes required for review.',
    speed: 'P0 Critical',
    tag: 'Cloaking',
    score: 'Transparent',
  },
  {
    title: 'Structured Data & Policy Violations',
    icon: FileCode,
    body: 'Structured data can also create issues when markup does not accurately represent the visible page or otherwise violates Google’s guidelines.',
    closing:
      'We review affected markup and other identified policy violations, correct the implementation, and document the remediation before any reconsideration request.',
    speed: 'Tech QA',
    tag: 'Schema',
    score: 'Valid Syntax',
  },
]

export default function ManualActions() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Manual Actions We Can Help Resolve.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            When a manual action is present, the recovery work needs to address the specific violation Google identified rather than applying a generic cleanup.
          </p>
        </div>

        {/* 6 Manual Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {manualActions.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Violation 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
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
