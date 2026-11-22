'use client'

import React from 'react'
import {
  AlertTriangle,
  TrendingDown,
  Search,
  RefreshCw,
  Link2Off,
  Bug,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const scenarios = [
  {
    title: 'Google Search Console Shows a Manual Action',
    icon: AlertTriangle,
    body: 'If Search Console shows a manual action, Google has identified a violation of its spam policies and provides information about the affected issue. A manual action requires the underlying problem to be fixed before you request a review.',
    closing:
      'We analyze the notice, identify the affected areas, and create a remediation plan tied directly to what Google has flagged.',
    speed: 'Urgent',
    tag: 'GSC Flag',
    score: 'Manual',
  },
  {
    title: 'Organic Traffic Drops After a Google Update',
    icon: TrendingDown,
    body: 'A major traffic decline around a Google core or spam update can require a deeper quality and search-performance investigation.',
    closing:
      'That does not automatically mean your site has been “penalized.” Google says core updates are broad changes to its ranking systems, and recovery work should focus on understanding what changed and improving the site’s quality rather than looking for a single technical trick.',
    speed: '1-2w Triage',
    tag: 'Core Update',
    score: 'Algorithm',
  },
  {
    title: 'Rankings Fall Across Important Pages',
    icon: Search,
    body: 'A broad decline across commercial pages, informational content, or an entire topic cluster may indicate a change in search performance rather than one isolated page problem.',
    closing:
      'We compare affected URLs, queries, impressions, clicks, rankings, and historical patterns to identify where the loss is concentrated.',
    speed: 'SERP Audit',
    tag: 'Rank Loss',
    score: 'Intent',
  },
  {
    title: 'Traffic Drops After a Website Migration',
    icon: RefreshCw,
    body: 'A migration can create ranking and traffic losses when URLs, redirects, canonicals, internal links, indexing signals, or other technical elements are not transferred correctly.',
    closing:
      'Google’s own traffic-drop guidance specifically recommends investigating recent site moves and related technical changes when visibility falls.',
    speed: 'Tech Audit',
    tag: 'Migration',
    score: 'Redirects',
  },
  {
    title: 'Your Site Has Unnatural or Manipulative Links',
    icon: Link2Off,
    body: 'If your site has participated in paid links or other link schemes designed to manipulate rankings, the issue may require a detailed backlink investigation.',
    closing:
      'For a links-related manual action, Google recommends trying to remove violating links first and using the disavow tool only when appropriate. It also warns that blindly disavowing backlinks can be harmful.',
    speed: 'Link Audit',
    tag: 'Schemes',
    score: 'Backlinks',
  },
  {
    title: 'You Discover Spam, Hacked Pages or Unwanted Content',
    icon: Bug,
    body: 'Unexpected pages, spam injections, malware, phishing content, or hacked sections can affect both users and search visibility.',
    closing:
      'Google treats security issues separately from manual actions, so we first identify whether the problem is security-related, search-policy-related, or both.',
    speed: 'Security QA',
    tag: 'Malware',
    score: 'Clean',
  },
]

export default function WhenNeed() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            When Should You Seek Google Penalty Recovery?
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Recovery work only makes sense once the problem is real and understood. These are the situations where an investigation is worth starting.
          </p>
        </div>

        {/* 6 Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenarios.map((item, index) => {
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
                      Scenario 0{index + 1}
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
