'use client'

import React from 'react'
import {
  Code2,
  ShoppingBag,
  Layers,
  Globe,
  Database,
  Cpu,
  Compass,
  Network,
  CheckCircle2,
  ShieldCheck,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const platforms = [
  {
    icon: Code2,
    title: 'WordPress SEO',
    body: 'We optimize WordPress websites across content structure, metadata, internal linking, indexation, performance, schema, redirects, and technical configuration.',
    note: 'Where plugins are involved, we also look for unnecessary duplication, conflicting settings, and technical configurations that can create unwanted SEO signals.',
    telemetry: { speed: 'PHP/CMS', tag: 'Headless/Core', score: 'P0' },
  },
  {
    icon: ShoppingBag,
    title: 'Shopify SEO',
    body: 'Shopify SEO requires attention to products, collections, navigation, canonicalization, filters, structured data, content, and indexation. We optimize ecommerce search visibility while keeping the store practical for your team to manage.',
    telemetry: { speed: 'Liquid/Store', tag: 'Ecom', score: 'P0' },
  },
  {
    icon: Layers,
    title: 'Webflow SEO',
    body: 'Webflow provides strong control over design and content, but SEO still depends on proper architecture and implementation. We can optimize metadata, CMS structures, redirects, sitemap settings, canonical signals, page performance, structured data, and content organization.',
    telemetry: { speed: 'No-Code/CMS', tag: 'Static/CDN', score: 'P1' },
  },
  {
    icon: Globe,
    title: 'Wix SEO',
    body: 'Wix websites can achieve strong organic visibility when their structure, content, metadata, internal links, indexing settings, and technical configuration are handled correctly. We optimize Wix websites around search intent and the SEO factors relevant to their structure.',
    telemetry: { speed: 'Studio', tag: 'Hosted', score: 'P1' },
  },
  {
    icon: Database,
    title: 'Magento SEO',
    body: 'Large Magento stores can face complex challenges involving product catalogs, layered navigation, filters, duplicate URLs, and indexation. Our SEO work can address product and category structure, crawl efficiency, canonicalization, structured data, and ecommerce-specific technical issues.',
    telemetry: { speed: 'Adobe/PHP', tag: 'Enterprise', score: 'P0' },
  },
  {
    icon: Cpu,
    title: 'Custom Website & Next.js SEO',
    body: 'Custom websites need SEO considerations at the development level. We can work with developers on metadata, rendering, canonical URLs, structured data, XML sitemaps, redirects, URL architecture, indexation, and other technical requirements.',
    telemetry: { speed: 'React/SSR', tag: 'Node/Edge', score: 'P0' },
  },
]

const migrationSteps = [
  {
    icon: Compass,
    title: 'Website Migration SEO',
    body: 'We review existing URLs, important landing pages, rankings, traffic, metadata, internal links, and indexation before a migration.',
    telemetry: { speed: 'Discovery', tag: 'Audit', score: 'P0' },
  },
  {
    icon: Network,
    title: 'URL & Redirect Mapping',
    body: 'Old URLs need to point to appropriate new destinations where the content has moved. We can plan redirect mappings and identify URLs that should not simply redirect to unrelated pages.',
    telemetry: { speed: '301 Map', tag: 'Equity', score: 'P0' },
  },
  {
    icon: CheckCircle2,
    title: 'Pre-Launch SEO Checks',
    body: 'Before launch, we can review indexation controls, metadata, canonical tags, internal links, XML sitemaps, robots directives, structured data, and other important SEO elements.',
    telemetry: { speed: 'Staging', tag: 'Quality', score: 'P0' },
  },
  {
    icon: ShieldCheck,
    title: 'Staging & Indexation Checks',
    body: 'Development and staging environments should not accidentally become indexed as production content. We check the relevant indexation controls during the launch process.',
    telemetry: { speed: 'noindex', tag: 'Security', score: 'P0' },
  },
  {
    icon: Activity,
    title: 'Post-Launch Monitoring',
    body: 'After launch, we monitor important URLs, redirects, indexation, crawl signals, traffic, rankings, and other available data to identify problems early.',
    telemetry: { speed: 'Realtime', tag: 'Telemetry', score: 'Active' },
  },
]

export default function Platforms() {
  return (
    <div className="border-b border-white/[0.08] bg-[#09090B] text-white">
      {/* SECTION 1: PLATFORM & CMS SEO */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              Platform &amp; CMS SEO.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO implementation changes according to how a website is built. The CMS, templates, URL structure, rendering system, and technical controls can all affect the work required.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, index) => {
              const Icon = platform.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {platform.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {platform.body}
                    </p>
                  </div>

                  {/* Modality B Nuxt Module Telemetry Footer */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{platform.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Domain">
                        <Star className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{platform.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Severity">
                        <Activity className="h-3.5 w-3.5 text-purple-600" />
                        <span>{platform.telemetry.score}</span>
                      </span>
                    </div>

                    <span
                      className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                      aria-hidden="true"
                    >
                      &gt;_
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: SEO MIGRATION & WEBSITE LAUNCH SUPPORT */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO Migration &amp; Website Launch Support.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Changing a website without protecting its existing search visibility can create avoidable SEO problems. We can support website launches, redesigns, CMS migrations, domain changes, and major structural updates with SEO requirements considered before and after launch.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Migration Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {migrationSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.body}
                    </p>
                  </div>

                  {/* Modality B Nuxt Module Telemetry Footer */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{step.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Domain">
                        <Star className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{step.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Severity">
                        <Activity className="h-3.5 w-3.5 text-purple-600" />
                        <span>{step.telemetry.score}</span>
                      </span>
                    </div>

                    <span
                      className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                      aria-hidden="true"
                    >
                      &gt;_
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
