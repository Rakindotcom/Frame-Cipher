'use client'

import React from 'react'
import {
  ShoppingBag,
  MapPin,
  Globe,
  Database,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const auditTypes = [
  {
    title: 'Ecommerce SEO Audit',
    icon: ShoppingBag,
    lead: 'For ecommerce websites, we audit product, category, and transactional architectures:',
    points: [
      'Product and category architecture',
      'Faceted navigation & filters',
      'Product and category indexation',
      'Variant URLs & duplicate pages',
      'Out-of-stock & discontinued pages',
      'Product Schema & offer markup',
      'Internal linking & category silos',
      'Ecommerce conversion tracking in GA4',
    ],
    note: 'Tailored to platforms such as Shopify, WooCommerce, Magento, or custom ecommerce systems.',
    telemetry: { speed: 'Catalog Crawl', tag: 'Shopify/Woo', score: 'P01' },
  },
  {
    title: 'Local SEO Audit',
    icon: MapPin,
    lead: 'For businesses targeting local geographic customers across Bangladesh and overseas:',
    points: [
      'Google Business Profile optimization',
      'Local landing pages & service areas',
      'NAP citation consistency',
      'Local keyword targeting & intent',
      'Review signals & customer sentiment',
      'Local competitors & Map Pack visibility',
      'Location-page content quality',
      'Local internal linking signals',
    ],
    note: 'Can be used as a standalone diagnostic or alongside an ongoing Local SEO strategy.',
    telemetry: { speed: 'Geo Grid', tag: 'GBP + Citations', score: 'P01' },
  },
  {
    title: 'International SEO Audit',
    icon: Globe,
    lead: 'For multi-country and multilingual websites targeting global searchers:',
    points: [
      'Country and language targeting',
      'URL architecture (ccTLD vs subfolder)',
      'Hreflang implementation & canonicals',
      'Regional indexation & crawl pathways',
      'International internal linking',
      'Localized content & currency signaling',
      'Country-specific keyword targeting',
      'Market-level competitors (USA, UK, UAE, AU)',
    ],
    note: 'Essential for businesses expanding into the USA, UK, UAE, Australia, and Canada.',
    telemetry: { speed: 'Multi-Region', tag: 'Hreflang', score: 'P01' },
  },
  {
    title: 'Enterprise & Large Website Audit',
    icon: Database,
    lead: 'Large websites require deeper auditing because small structural problems affect thousands of URLs:',
    points: [
      'Large-scale crawl analysis (10k–1M+ URLs)',
      'Template-level issues & dynamic code',
      'Indexation patterns & crawl efficiency',
      'JavaScript rendering & hydration',
      'Faceted navigation & parameter filters',
      'Internal-link architecture at scale',
      'Log-file analysis where available',
      'Multi-market technical configurations',
    ],
    note: "Scope is adjusted to the site's size, platform, business goals, and technical environment.",
    telemetry: { speed: 'Log & Hydration', tag: '100k+ URLs', score: 'P01' },
  },
]

export default function AuditTypes() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Specialized SEO Audit Options.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Different websites require different audit layers. We can extend the standard audit based on your platform, business model, market, and technical complexity.
          </p>
        </div>

        {/* 4 Specialized Audits Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2">
          {auditTypes.map((item, idx) => {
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
                      Category 0{idx + 1}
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

                {/* Modality B Nuxt Module Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3 w-3 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Tag">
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
            )
          })}
        </div>
      </div>
    </section>
  )
}
