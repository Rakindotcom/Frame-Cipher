'use client'

import React from 'react'
import {
  Compass,
  KeyRound,
  Search,
  FileText,
  BarChart2,
  CalendarCheck,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Business, Site & Goal Discovery',
    icon: Compass,
    lead: 'We begin by understanding your commercial objectives and current context:',
    points: [
      'Business model & target audience',
      'Primary geographic markets',
      'High-margin products & services',
      'Organic traffic & conversion goals',
      'Current SEO challenges & historical changes',
    ],
    summary: 'Prevents the audit from becoming a generic checklist disconnected from your business.',
    telemetry: { speed: 'Day 1–2', tag: 'Goals & Scope', score: 'P01' },
  },
  {
    step: '02',
    title: 'Access & Data Collection',
    icon: KeyRound,
    lead: 'Where available, we collect the full dataset required for an empirical audit:',
    points: [
      'Google Search Console API export',
      'Google Analytics 4 event data',
      'Sitemap & URL indexation files',
      'Backlink profile databases',
      'Target keywords & competitor lists',
      'Platform & hosting architecture details',
    ],
    summary: 'Ensures the diagnostic relies on verified historical data.',
    telemetry: { speed: 'Day 2–3', tag: 'GA4 / GSC / APIs', score: 'P01' },
  },
  {
    step: '03',
    title: 'Technical Crawl & Manual Validation',
    icon: Search,
    lead: 'Automated crawls identify raw technical conditions; our engineers manually validate:',
    points: [
      'Whether automated warnings are true issues',
      'Which exact templates & pages are affected',
      'Real impact on Googlebot crawling',
      'Underlying technical causes in code',
      'Specific remediation requirements',
    ],
    summary: 'Eliminates false alarms and focuses engineering hours on real barriers.',
    telemetry: { speed: 'Day 4–6', tag: 'Frog + Log Crawl', score: 'P01' },
  },
  {
    step: '04',
    title: 'On-Page, Content & Keyword Analysis',
    icon: FileText,
    lead: 'We evaluate important pages against search intent, competitors, and quality:',
    points: [
      'Page targeting & search intent alignment',
      'Keyword cannibalization & internal overlap',
      'Thin content & outdated pages',
      'Metadata & semantic heading structure',
      'Internal link equity distribution',
      'Missing topical supporting content',
    ],
    summary: 'Focuses on improving the pages that can contribute most to revenue growth.',
    telemetry: { speed: 'Day 6–8', tag: 'Intent & SERP Maps', score: 'P01' },
  },
  {
    step: '05',
    title: 'Backlink & Competitor Analysis',
    icon: BarChart2,
    lead: 'We evaluate your backlink profile alongside the websites competing for your queries:',
    points: [
      'Domain authority & referring domains',
      'Anchor text distribution & toxic signals',
      'Competitor backlink opportunities',
      'Keyword & content gaps across the SERP',
      'SERP features & ranking page models',
    ],
    summary: 'Places your website within the competitive environment rather than in isolation.',
    telemetry: { speed: 'Day 8–10', tag: 'Authority & Gaps', score: 'P02' },
  },
  {
    step: '06',
    title: 'Prioritization, Roadmap & Walkthrough',
    icon: CalendarCheck,
    lead: 'Findings are prioritized by Impact, Effort, Business Importance, and Urgency:',
    points: [
      'Phased 30/60/90-day action sequence',
      'Clear engineering vs content tasks',
      'Full documented evidence & rationale',
      'Live interactive findings walkthrough',
      'Actionable handover for execution',
    ],
    summary: 'Turns audit data into a structured action plan understood before work begins.',
    telemetry: { speed: 'Day 10–12', tag: '30/60/90 Delivery', score: 'P00' },
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Conduct an SEO Audit.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our audit process combines automated data collection with manual validation so recommendations are accurate, prioritized, and actionable.
          </p>
        </div>

        {/* 6 Step Cards Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Phase {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4 space-y-3">
                  <p className="font-mono text-[11px] text-zinc-400 leading-relaxed">
                    <span className="text-purple-600 mr-1.5 font-bold">→</span>{item.summary}
                  </p>

                  {/* Modality B Nuxt Module Telemetry Footer (§21.8 & §22.2) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="SLA Timeline">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Lifecycle Phase">
                        <Star className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Priority">
                        <Activity className="h-3 w-3 text-purple-600" />
                        <span>{item.telemetry.score}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                      <span>&gt;_</span>
                    </div>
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
