'use client'

import React from 'react'
import { Bug, Gauge, Copy, FileCode2, Network, ShieldAlert, Download, Star, Activity } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const problems = [
  {
    num: '01',
    icon: Bug,
    title: 'Crawl & Indexation Problems',
    para1:
      'Search engines need to discover and access your important URLs before they can consider them for search results. Incorrect robots.txt rules, XML sitemaps, internal linking, status codes, orphan pages, and indexing directives can interfere with that process.',
    para2:
      'We identify crawl waste, blocked resources, broken links, orphan pages, indexing conflicts, and other issues that may prevent important pages from being discovered or indexed.',
    telemetry: { speed: 'HTTP/2', tag: 'Crawl', score: 'P0' },
  },
  {
    num: '02',
    icon: Gauge,
    title: 'Performance & Core Web Vitals Issues',
    para1:
      'Website performance affects both the search experience and how users interact with your pages.',
    para2:
      'We investigate Core Web Vitals, page loading, server response time, image weight, JavaScript execution, CSS, caching, and other performance factors. Where appropriate, we work with your development team to address the underlying causes instead of relying only on superficial speed improvements.',
    telemetry: { speed: '< 0.8s', tag: 'CWV', score: 'P0' },
  },
  {
    num: '03',
    icon: Copy,
    title: 'Duplicate & Canonical Conflicts',
    para1:
      'Search engines can encounter multiple URLs containing the same or very similar content.',
    para2:
      'We review canonical tags, URL variations, redirects, duplicate pages, parameter URLs, and other signals to help search engines identify the preferred version of important content.',
    telemetry: { speed: '301/Rel', tag: 'Equity', score: 'P1' },
  },
  {
    num: '04',
    icon: FileCode2,
    title: 'JavaScript & Rendering Issues',
    para1:
      'JavaScript can affect how search engines access and understand dynamically generated content.',
    para2:
      'We investigate rendering issues, JavaScript-generated content and links, client-side applications, and other implementation problems that may affect crawlability or indexation. This is particularly relevant for React, Next.js, and other JavaScript-heavy websites.',
    telemetry: { speed: 'SSR/SSG', tag: 'Hydrate', score: 'P0' },
  },
  {
    num: '05',
    icon: Network,
    title: 'Site Architecture Problems',
    para1:
      'A clear website structure helps search engines discover important pages and understand relationships between URLs.',
    para2:
      'We review URL hierarchy, navigation, internal links, category structures, crawl paths, and other architectural elements to identify unnecessary complexity or weak connections between important pages.',
    telemetry: { speed: '< 3 Clicks', tag: 'Topology', score: 'P1' },
  },
]

export default function Problems() {
  return (
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            What Technical Problems Can Limit Search Visibility
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Technical SEO problems are not always visible to visitors. A website can look completely normal while search engines encounter problems accessing or understanding important content.
          </p>
        </div>

        {/* 6 Cards Grid (Modality B Nuxt Module Cards with Telemetry Footers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob) => {
            const Icon = prob.icon
            return (
              <div
                key={prob.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      ERR_{prob.num}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {prob.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm text-zinc-400 font-normal leading-relaxed">
                    <p>{prob.para1}</p>
                    <p className="border-l-2 border-white/[0.1] pl-3 text-zinc-300">{prob.para2}</p>
                  </div>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{prob.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Domain">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{prob.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Severity">
                      <Activity className="h-3.5 w-3.5 text-purple-600" />
                      <span>{prob.telemetry.score}</span>
                    </span>
                  </div>

                  <span
                    className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}

          {/* 6th Callout Block with Telemetry Footer */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/30 bg-[#121214] p-6 sm:p-7 transition-[border-color,background-color] duration-200 hover:border-purple-600/50 hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-4">
                <ShieldAlert
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  DIAGNOSTIC
                </span>
              </div>
              <h3 className="mt-4 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Not sure what&apos;s limiting your site?
              </h3>
              <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
                We investigate the actual condition of your website, prioritize the issues that matter, and recommend fixes based on evidence.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/[0.08]">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                Start Technical Audit &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
