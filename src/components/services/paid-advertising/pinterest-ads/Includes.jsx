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
  ChevronRight,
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
    <section id="services" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            What Our Pinterest Ads Service Includes.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Pinterest Ads management covers strategy, audience research, Pin creative, catalog feeds, conversion tracking, post-click experience, and ongoing optimization under one roof.
          </p>
        </div>

        {/* Master Y-Axis Tabbed Layout: Left Sidebar + Right Display Panel */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Vertical Y-Axis Navigation Tabs (4 cols on desktop) */}
          <div className="flex flex-col space-y-2 lg:col-span-4">
            <div className="mb-2 hidden lg:flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <span>Select Service Area</span>
              <span>07 Modules</span>
            </div>

            {services.map((srv, index) => {
              const TabIcon = srv.icon
              const isActive = activeTab === index

              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveTab(index)}
                  className={`group relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${isActive
                    ? 'border-purple-600 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#151518] hover:text-white'
                    }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold ${isActive ? 'text-purple-600' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                    >
                      0{index + 1}
                    </span>
                    <TabIcon
                      className={`h-4 w-4 shrink-0 transition-colors ${isActive ? 'text-purple-600' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                    />
                    <div className="min-w-0">
                      <div className="truncate font-heading text-sm font-medium leading-tight">
                        {srv.name}
                      </div>
                      <div className="truncate font-mono text-[11px] text-zinc-500">
                        {srv.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${isActive ? 'text-purple-600 translate-x-0.5' : 'text-zinc-600 group-hover:text-zinc-400'
                      }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Column: Display Surface Panel (8 cols on desktop) */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-black text-purple-600">
                  <Icon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                    Module 0{activeTab + 1}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {current.name}
                  </h3>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-[#09090B] px-3.5 py-1.5 font-mono text-xs text-zinc-300 self-start sm:self-auto">
                <span className="text-purple-600 font-semibold">{current.subtitle}</span>
              </div>
            </div>

            <p className="text-base font-normal leading-relaxed text-zinc-300">
              {current.desc}
            </p>

            <div className="space-y-3 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block">
                Deliverables &amp; Technical Scope:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/[0.06]">
              <span className="font-mono text-xs text-zinc-400">
                Ready to deploy this capability for your store or brand?
              </span>
              <PosterButton href="/contact" variant="primary">
                Book a Technical Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
