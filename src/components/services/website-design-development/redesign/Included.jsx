'use client'

import React from 'react'
import { Search, LayoutGrid, Palette, Code, Rocket, Check, ShieldCheck } from 'lucide-react'

const includesModules = [
  {
    tag: '01',
    icon: Search,
    title: 'Site Audit & Diagnosis',
    intro: 'Every project starts with understanding what is underperforming and why.',
    subhead: 'What We Review:',
    items: [
      'Technical performance and mobile responsiveness',
      'Crawl and indexing issues',
      'Existing website structure',
      'Content quality and organization',
      'User journeys and conversion paths',
      'Existing rankings and organic traffic',
      'Backlinks and important URLs',
      'Analytics and available performance data',
    ],
  },
  {
    tag: '02',
    icon: LayoutGrid,
    title: 'UX & Information Architecture',
    intro: 'A redesign should make it easier for visitors to find information and complete important actions.',
    subhead: 'We can review and improve:',
    items: [
      'Navigation',
      'Sitemap and page hierarchy',
      'User journeys',
      'Content relationships',
      'Calls to action',
      'Forms and inquiry paths',
      'Product and category structures',
      'Mobile navigation',
    ],
  },
  {
    tag: '03',
    icon: Palette,
    title: 'Visual Redesign',
    intro: 'We modernize the visual experience around the needs identified during the audit.',
    subhead: 'This can include:',
    items: [
      'Updated layouts',
      'Typography and visual hierarchy',
      'Brand alignment',
      'UI components',
      'Page templates',
      'Visual consistency',
      'Responsive layouts',
      'Mobile-first interface improvements',
    ],
  },
  {
    tag: '04',
    icon: Code,
    title: 'Technical Rebuild & Performance',
    intro: 'When the existing technical foundation is part of the problem, the redesign may require deeper development work.',
    subhead: 'This can include:',
    items: [
      'Platform migration',
      'Frontend redevelopment',
      'Legacy code cleanup',
      'Performance optimization',
      'Responsive implementation',
      'CMS improvements',
      'Third-party integrations',
      'API connections',
      'Technical architecture improvements',
    ],
  },
  {
    tag: '05',
    icon: Rocket,
    title: 'Testing & Launch',
    intro: 'Before launch, we test the redesigned website across the areas that matter to users and search engines.',
    subhead: 'This can include:',
    items: [
      'Mobile and desktop testing',
      'Cross-browser testing',
      'Forms and conversion actions',
      'Navigation and internal links',
      'Redirects',
      'Tracking',
      'Page speed',
      'Technical SEO',
      'Structured data',
      'Broken links',
      'Indexability',
    ],
  },
  {
    tag: '06',
    icon: ShieldCheck,
    title: 'SEO Equity Preservation & 301 Cutover',
    intro: 'Protecting your accumulated domain authority, keyword rankings, and organic visitors throughout launch.',
    subhead: 'What We Protect:',
    items: [
      'Pre-launch 1:1 URL redirect mapping',
      'Canonical tag and meta title alignment',
      'XML sitemap regeneration & search console audit',
      'Preservation of ranking landing page copy',
      'Internal link architecture reconstruction',
      'Zero-downtime DNS cutover protocol',
      'Post-launch 404 & crawl error monitoring',
      'Rank tracking and organic indexing confirmation',
    ],
  },
]

export default function Included() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Your Website Redesign Includes.
          </h2>
        </div>

        {/* 5 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {includesModules.map((mod, idx) => {
            const Icon = mod.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                    <span className="font-mono text-xs text-zinc-600 tabular-nums">
                      {mod.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-medium text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm font-normal text-zinc-400 leading-relaxed">
                    {mod.intro}
                  </p>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-300 border-t border-white/[0.08] pt-4">
                    {mod.subhead}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-zinc-300 font-normal">
                    {mod.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
