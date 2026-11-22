'use client'

import React from 'react'
import {
  FileWarning,
  Cpu,
  ServerCrash,
  ShieldAlert,
  BarChart2,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const causes = [
  {
    icon: FileWarning,
    title: 'Manual Actions in Google Search Console',
    body: 'A manual action means a human reviewer at Google determined that some or all of the site does not comply with Google’s spam policies.',
    closing:
      'The issue appears in the Manual Actions report, and the standard recovery path is to fix the violation, document the remediation, and submit a reconsideration request when the site is genuinely ready.',
    speed: 'Review Required',
    tag: 'Manual Action',
    score: 'Direct Notice',
  },
  {
    icon: Cpu,
    title: 'Google Core & Spam Update Impacts',
    body: 'A ranking decline following a Google update does not automatically mean Google issued a penalty.',
    closing:
      'For these cases, we analyze timing, affected pages, queries, content patterns, search intent, technical signals, and competitive changes to understand what may have contributed to the loss.',
    speed: 'Multi-Week',
    tag: 'Core System',
    score: 'Broad Re-index',
  },
  {
    icon: ServerCrash,
    title: 'Technical, Migration & Indexing Problems',
    body: 'Some major traffic drops have nothing to do with a penalty.',
    lead: 'Examples include:',
    points: [
      'Accidental no index directives',
      'Canonical problems',
      'Redirect failures',
      'Robots.txt changes',
      'URL migrations',
      'Indexing issues',
      'Server errors',
      'Other technical changes that prevent Google from accessing or understanding pages correctly',
    ],
    closing:
      'Google’s traffic-drop guidance specifically recommends checking recent site changes, indexing, crawl-related issues, manual actions, security issues, and other non-penalty causes.',
    speed: 'Immediate',
    tag: 'Technical',
    score: 'Index / 404',
  },
  {
    icon: ShieldAlert,
    title: 'Security, Hacking & Spam Issues',
    body: 'A hacked site can contain injected pages, malicious files, phishing content, or unwanted software.',
    closing:
      'Google provides a separate Security Issues report for these problems, and security reviews follow a different process from standard manual-action reviews.',
    speed: 'Immediate',
    tag: 'Security',
    score: 'Cleaned',
  },
  {
    icon: BarChart2,
    title: 'Search Demand, Competition & SERP Changes',
    body: 'Not every ranking decline is caused by something “wrong” with the website. Search demand can change. Competitors can improve. Search results can change. User behavior can shift.',
    closing:
      'We compare your performance with the broader SERP and search landscape before attributing a loss to a Google penalty or update.',
    speed: 'Competitive',
    tag: 'Market SERP',
    score: 'Intent Shift',
  },
]

export default function RootCause() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight">
            Manual Action, Algorithmic Impact or Something Else?
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            A lost ranking does not always mean a penalty. We establish which category the problem falls into before recommending a recovery path.
          </p>
        </div>

        {/* Symmetrical 12-Column Responsive Grid (Row 1: 2 x 6-cols, Row 2: 3 x 4-cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {causes.map((item, index) => {
            const Icon = item.icon
            const colSpanClass =
              index < 2
                ? 'md:col-span-6 lg:col-span-6'
                : 'md:col-span-6 lg:col-span-4'

            return (
              <div
                key={item.title}
                className={`relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 hover:border-white/[0.16] hover:bg-[#18181B] transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/[0.06]">
                    <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                      Category 0{index + 1}
                    </span>
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>

                  <h3 className="font-heading text-xl font-medium text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {item.body}
                  </p>

                  {item.lead && (
                    <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {item.lead}
                    </p>
                  )}

                  {item.points && (
                    <div className="mt-3 space-y-2.5 text-xs text-zinc-300">
                      {item.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{pt}</span>
                        </div>
                      ))}
                    </div>
                  )}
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
