'use client'

import React from 'react'
import {
  FileText,
  Sparkles,
  ShieldAlert,
  Compass,
  Activity,
  Globe,
  Download,
  Star,
} from 'lucide-react'

const issues = [
  {
    title: 'Insufficient or Low-Value Content',
    icon: FileText,
    body: 'Google may reject a site when it contains too little substantive content, is still under construction, or does not provide enough useful information for visitors. We identify pages that need deeper explanations, stronger coverage, better organization, or more original value.',
    speed: 'P0 Urgent',
    tag: 'Substance',
    score: 'High Value',
  },
  {
    title: 'Content Quality or Originality Problems',
    icon: Sparkles,
    body: 'A site can have many pages and still offer too little original value. We look for thin, repetitive, copied, auto-generated, or weakly differentiated content and identify where meaningful improvements are needed. Google states that publishers should provide unique and relevant content that gives users a reason to visit the site.',
    speed: 'P0 Urgent',
    tag: 'Originality',
    score: '100% Unique',
  },
  {
    title: 'Policy or Restricted-Content Issues',
    icon: ShieldAlert,
    body: 'Some content can create direct AdSense policy problems, while other categories may fall under publisher restrictions. We review relevant content and implementation risks before you submit rather than assuming that every page is automatically monetization-ready. Google notes that policy compliance is the publisher’s responsibility and that policies may change over time.',
    speed: 'P0 Urgent',
    tag: 'Policy',
    score: 'Zero Violate',
  },
  {
    title: 'Navigation & Site Usability Problems',
    icon: Compass,
    body: 'A confusing website can make it difficult for users to find important information. Google specifically lists site navigation issues as a common reason an application may not be approved. We address broken links, poor organization, inaccessible pages, unfinished sections, and other usability problems that make the site harder to understand.',
    speed: 'P1 Fix',
    tag: 'Navigation',
    score: 'Clean URLs',
  },
  {
    title: 'Traffic Source & Invalid-Traffic Risks',
    icon: Activity,
    body: 'AdSense is not simply a content-quality review. Traffic quality also matters. Google warns against artificially generated clicks or impressions, traffic exchanges, paid-to-click schemes, automated traffic, and other practices that can create invalid traffic. We review obvious traffic-source risks and explain what should be changed before or after monetization.',
    speed: 'Quality',
    tag: 'Traffic Safe',
    score: 'Organic Only',
  },
  {
    title: 'Unsupported Language or Regional Issues',
    icon: Globe,
    body: 'Google maintains a list of languages supported by its publisher products. Bengali is currently among the supported primary languages. We check whether your site’s primary content and language configuration create an eligibility or monetization issue before submission.',
    speed: 'Languages',
    tag: 'Regional',
    score: 'Bangla / EN',
  },
]

export default function CommonIssues() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Common Google AdSense Disapproval Issues We Fix.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A disapproval notice rarely points to one single paragraph. These are the underlying
            issues we diagnose and resolve before you reapply.
          </p>
        </div>

        {/* 6 Issues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map((item, index) => {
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
                      Issue 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
