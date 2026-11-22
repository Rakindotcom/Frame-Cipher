'use client'

import React from 'react'
import { ShoppingBag, MapPin, Building2, Briefcase, Check, Download, Star, Activity } from 'lucide-react'

const types = [
  {
    number: '01',
    icon: ShoppingBag,
    speed: 'Funnel Map',
    tag: 'Ecommerce',
    score: 'PLP Fit',
    title: 'Ecommerce Keyword Research',
    description:
      'We research keywords across the entire product discovery and transactional buying funnel, building a scalable taxonomy for modern online stores.',
    points: [
      'Product-specific & category-level searches',
      'Brand searches & competitor product comparisons',
      'Feature-based queries & granular product attributes',
      'High-intent commercial modifiers & buying variations',
      'Long-tail, low-competition SKU & catalog terms',
    ],
    note: 'We organize terms into category, product, faceted filter, and supporting buying-guide structures—powering both rank visibility and frictionless customer purchase discovery.',
  },
  {
    number: '02',
    icon: MapPin,
    speed: 'Geo-Targeted',
    tag: 'Local SEO',
    score: 'Proximity',
    title: 'Local Keyword Research',
    description:
      'Local service and retail businesses depend on geo-targeted queries that combine service, locality, urgent intent, and physical proximity.',
    points: [
      'Service + city / division queries (e.g., Dhaka, Chittagong)',
      'Service + neighborhood / area searches (Gulshan, Banani, Dhanmondi)',
      'Location modifiers & "near me" mobile proximity variations',
      'Local problem searches & emergency commercial intent',
      'Location-specific landing page & Google Business Profile alignment',
    ],
    note: 'For Bangladeshi businesses, this accounts for bilingual local terminology, Banglish phrasing, and regional search behavior across metropolitan zones.',
  },
  {
    number: '03',
    icon: Building2,
    speed: 'High-ACV',
    tag: 'B2B & SaaS',
    score: 'Pipeline',
    title: 'B2B & SaaS Keyword Research',
    description:
      'B2B enterprise and software buyers conduct extensive problem and comparison research long before searching directly for a specific software brand.',
    points: [
      'Solution keywords & pain-point problem searches',
      'Industry terminology & technical workflow requirements',
      'Use-case specific searches & enterprise capability queries',
      'Head-to-head comparison terms & competitor alternative searches',
      'Integration-related searches across full buyer journey stages',
    ],
    note: 'Constructs strategic coverage from initial problem awareness through RFP evaluation, capturing high-ACV enterprise pipeline demand.',
  },
  {
    number: '04',
    icon: Briefcase,
    speed: 'High-Intent',
    tag: 'Services',
    score: 'Leads',
    title: 'Service Business Keyword Research',
    description:
      'Professional service firms need keywords that connect verified search intent directly with profitable client service engagements.',
    points: [
      'Core service terms & specialized practice area variations',
      'Problem-based searches & commercial cost/pricing queries',
      'Service comparison terms & qualified vendor evaluations',
      'Industry-specific practice areas & geographic modifiers',
      'Supporting informational queries that pre-qualify inbound leads',
    ],
    note: 'Our strategy clearly separates high-converting service landing pages from top-of-funnel blog posts so your site never relies on vanity blog traffic alone.',
  },
]

export default function BusinessTypes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Keyword Research for Different Business Types.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Keyword opportunities vary dramatically by business model. Ecommerce stores, local service companies, B2B enterprises, and SaaS scale-ups do not share identical search behaviors.
          </p>
        </div>

        {/* 4 Business Types 2-Column Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {types.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Model {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                      Target Search Spectrum:
                    </p>
                    <ul className="space-y-2.5 text-xs text-zinc-300">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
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
