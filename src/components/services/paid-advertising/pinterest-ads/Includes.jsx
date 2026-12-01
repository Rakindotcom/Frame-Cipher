'use client'

import React, { useState } from 'react'
import {
  Settings,
  Target,
  Palette,
  ShoppingBag,
  Activity,
  MousePointerClick,
  Sliders,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'strategy',
    icon: Settings,
    name: 'Campaign Strategy & Setup',
    subtitle: 'Account Architecture & Readiness',
    desc: 'The right campaign structure starts with the business objective. We review your offer, market, audience, website, existing Pinterest presence, budget, and conversion path before deciding how the account should be structured.',
    deliverables: [
      'Campaign and ad-group structure aligned to business economics',
      'Objective selection (Consideration, Leads, Sales, Brand Awareness)',
      'Budget and schedule planning with realistic test pacing',
      'Geographic targeting and product/service segmentation',
      'Account setup, readiness checks, and billing validation',
      'Landing-page alignment and destination experience review',
      'Standardized campaign naming and organizational taxonomy',
      'Pre-launch verification and structured initial testing plan',
    ],
  },
  {
    id: 'targeting',
    icon: Target,
    name: 'Audience & Performance+',
    subtitle: 'Search Intent & Interest Graph',
    desc: 'Pinterest combines search behavior, interests, audience data, and automated optimization. We treat Pinterest search differently from a broad social audience—capturing both active search queries and broader visual inspiration.',
    deliverables: [
      'Keyword targeting built on active Pinterest search behavior',
      'Interest targeting leveraging Pinterest visual discovery graph',
      'Site visitor custom audiences and customer list matching',
      'Engagement audiences from previous Pin interactions',
      'Actalike audiences modeled on highest-value customers',
      'Age, gender, language, and geographic parameter controls',
      'Placement considerations (Browse vs. Search feeds)',
      'Pinterest Performance+ evaluation and controlled integration',
    ],
  },
  {
    id: 'creative',
    icon: Palette,
    name: 'Pin Creative & Ad Formats',
    subtitle: 'Native High-Utility Visuals',
    desc: 'Pinterest advertising starts with the Pin. A user should understand the idea, product, benefit, or inspiration quickly enough to want to stop, save, explore, or click. We never simply resize Facebook ads.',
    deliverables: [
      'Platform-native Static Pins with vertical 2:3 aspect ratio',
      'Video Pins engineered for stopping power in the feed',
      'Carousel Ads for multi-product or step-by-step showcase',
      'Collection Ads combining hero video with product grids',
      'Idea Ads and high-utility educational Pin formats',
      'On-Pin text overlays and legible value propositions',
      'Search-optimized Pin titles, rich descriptions, and clear CTAs',
      'Seasonal creative variations testing different visual hooks',
    ],
  },
  {
    id: 'shopping',
    icon: ShoppingBag,
    name: 'Shopping & Catalog Ads',
    subtitle: 'Connecting Discovery with Commerce',
    desc: 'For ecommerce brands, Pinterest seamlessly bridges product inspiration with purchase. We structure catalogs and Product Groups to turn passive saves into active checkouts.',
    deliverables: [
      'Product catalog setup and merchant feed preparation',
      'Data source validation and catalog health monitoring',
      'Product Group organization by category, margin, or season',
      'Product titles, availability, and pricing data review',
      'Shopping campaign architecture with dedicated bids',
      'Collection campaigns pairing lifestyle imagery with products',
      'Dynamic retargeting for site visitors and cart abandoners',
      'Product-level ROAS and conversion performance tracking',
    ],
  },
  {
    id: 'tracking',
    icon: Activity,
    name: 'Conversion Tracking & CAPI',
    subtitle: 'Dual-Layer Measurement Infrastructure',
    desc: 'Pinterest advertising needs reliable conversion data. We implement browser-based Pinterest Tag and server-side Conversions API to ensure signals are preserved despite privacy shifts.',
    deliverables: [
      'Pinterest Tag deployment across all website templates',
      'Pinterest Conversions API (CAPI) server-side implementation',
      'Standard event mapping (PageVisit, AddToCart, Checkout, Lead)',
      'Custom event setup for bespoke business actions',
      'Rigorous event deduplication between Tag and CAPI',
      'Granular UTM tracking and Google Analytics 4 alignment',
      'Test mode validation and data-quality health score audits',
      'Server-side payload encryption and privacy compliance',
    ],
  },
  {
    id: 'landing',
    icon: MousePointerClick,
    name: 'Landing Page & Funnel Match',
    subtitle: 'Frictionless Conversion Experience',
    desc: 'The Pin earns the click; the landing page must earn the conversion. We audit and optimize the full post-click experience so visitors land exactly where their visual search intended.',
    deliverables: [
      'Message match review between Pin creative and landing page',
      'Direct product page routing rather than generic homepages',
      'Mobile UX, site speed, and responsive layout inspection',
      'CTA visibility, pricing clarity, and trust signal validation',
      'Checkout and enquiry form friction reduction',
      'Visual consistency between Pin aesthetic and destination',
      'Post-click conversion path audit and dropout diagnostics',
      'Landing-page recommendations for higher conversion rates',
    ],
  },
  {
    id: 'optimization',
    icon: Sliders,
    name: 'Bidding & Optimization',
    subtitle: 'Disciplined Performance Scaling',
    desc: 'Launching is only day one. We continuously analyze search queries, audience response, and ROAS data to make controlled adjustments without disrupting algorithmic learning.',
    deliverables: [
      'Budget pacing and reallocation to top-performing Product Groups',
      'Audience refinement and negative keyword pruning',
      'Systematic creative refreshing to prevent visual fatigue',
      'Evaluation of Performance+ automated bidding vs. custom bids',
      'Bid adjustments based on conversion volume and margin',
      'Product-group segmentation based on return thresholds',
      'Conversion rate optimization recommendations across the funnel',
      'Controlled change management protecting active learning cycles',
    ],
  },
]

export default function Includes() {
  const [activeTab, setActiveTab] = useState(0)
  const current = services[activeTab]
  const Icon = current.icon

  return (
    <section id="services" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Pinterest Ads Service Includes.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Pinterest Ads management covers strategy, audience research, Pin creative, catalog feeds, conversion tracking, post-click experience, and ongoing optimization under one roof.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="Pinterest Ads Service Modules"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {services.map((srv, index) => {
            const TabIcon = srv.icon
            const isActive = activeTab === index
            return (
              <button
                key={srv.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(index)}
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer select-none ${
                  isActive
                    ? 'border-purple-600/70 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#18181B] hover:text-white'
                }`}
              >
                <TabIcon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{index + 1}</span>
                <span>{srv.name}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage (Zero Nested Box-in-Box) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <Icon
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  0{activeTab + 1} / 0{services.length} · {current.subtitle}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {current.name}
              </h3>

              <p className="text-base font-normal leading-relaxed text-zinc-300">
                {current.desc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <h4 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  Deliverables &amp; Technical Scope
                </h4>
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  {current.deliverables.length} Items
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {current.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-end border-t border-white/[0.08] pt-5">
              <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                Book a Technical Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
