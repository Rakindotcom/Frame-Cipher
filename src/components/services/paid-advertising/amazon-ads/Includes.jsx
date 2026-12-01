'use client'

import React, { useState } from 'react'
import {
  Settings,
  GitBranch,
  Search,
  Sparkles,
  Monitor,
  Radio,
  Check,
  ShoppingBag,
  Sliders,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'strategy',
    icon: Settings,
    shortName: 'Strategy & Setup',
    name: 'Campaign Strategy & Account Setup',
    subtitle: 'Account Architecture & Profitability Framework',
    desc: 'The account structure affects how easily performance can be understood, isolated, and scaled. We start with product economics, category dynamics, profit margins, and historical advertising data before launching or restructuring any campaign.',
    deliverables: [
      'Marketplace and product category competitive assessment',
      'Account hierarchy, portfolio structure, and naming taxonomy',
      'Target ACOS and Break-Even ACOS modeling per SKU/ASIN',
      'Budget pacing and initial testing capital allocation',
      'Brand Registry verification and format eligibility checks',
      'Conversion tracking and attribution setup verification',
      'Competitor listing benchmarks and price-positioning analysis',
      'Structured 90-day growth and testing roadmap',
    ],
  },
  {
    id: 'structure',
    icon: GitBranch,
    shortName: 'Auto & Manual',
    name: 'Automatic & Manual Campaign Structure',
    subtitle: 'Discovery, Isolation & Scale Workflows',
    desc: 'Amazon campaigns require a deliberate balance between algorithmic discovery and manual control. Automatic campaigns harvest new customer search queries and ASIN targets, while manual campaigns isolate proven high-converting keywords.',
    deliverables: [
      'Automatic targeting campaigns (Close Match, Loose Match, Substitutes, Complements)',
      'Single-keyword ad groups (SKAGs) for top-converting hero terms',
      'Exact-match campaigns for maximum bid control and impression share',
      'Phrase and Broad match campaigns for targeted query discovery',
      'Product targeting campaigns targeting competitor detail pages',
      'Category targeting refined by price range, star rating, and Prime status',
      'Negative keyword and ASIN harvesting routines to eliminate wasted ad spend',
      'Search-term migration pipeline moving winners from auto to manual exact',
    ],
  },
  {
    id: 'sponsored-products',
    icon: Search,
    shortName: 'Sponsored Products',
    name: 'Sponsored Products & Keywords',
    subtitle: 'The Primary Marketplace Revenue Engine',
    desc: 'Sponsored Products represent the highest-converting real estate on Amazon. We manage keyword research, negative matching, placement bid adjustments, and SKU-level profitability with relentless daily discipline.',
    deliverables: [
      'Deep keyword research across Amazon Brand Analytics and search tools',
      'Exact, phrase, and broad match targeting deployment',
      'Competitor ASIN defense and offensive targeting campaigns',
      'Top-of-search (first page) placement multiplier optimization',
      'Product pages placement multiplier controls',
      'Negative exact and negative phrase search term pruning',
      'Bid adjustments based on conversion velocity and ACOS targets',
      'Hero ASIN prioritization and low-performing variant suppression',
    ],
  },
  {
    id: 'sponsored-brands',
    icon: Sparkles,
    shortName: 'Sponsored Brands',
    name: 'Sponsored Brands & Storefronts',
    subtitle: 'High-Impact Brand Presence & Multi-Product Showcases',
    desc: 'For Brand Registry enrolled accounts, Sponsored Brands build brand equity, capture top-of-search headline banners, and funnel qualified shoppers into branded storefronts free from competitor distractions.',
    deliverables: [
      'Sponsored Brands headline banners with custom copy and creative imagery',
      'Sponsored Brands Video campaign creation and performance testing',
      'Store Spotlight ads routing shoppers directly to specific Brand Store sub-pages',
      'Amazon Brand Store layout, navigation, and conversion optimization',
      'New-to-brand (NTB) customer acquisition analysis',
      'Brand defense campaigns preventing competitors from bidding on your brand name',
      'Competitor brand conquesting targeting adjacent market leaders',
      'Creative asset A/B testing (imagery, headlines, product selections)',
    ],
  },
  {
    id: 'display-ads',
    icon: Monitor,
    shortName: 'Display & Retargeting',
    name: 'Display Ads & Retargeting',
    subtitle: 'Shopper Remarketing & Competitor Conquesting',
    desc: 'Display advertising (previously Sponsored Display) reaches shoppers across their entire consideration journey—on product detail pages beneath competitor buy boxes, in customer review sections, and across off-Amazon partner destinations.',
    deliverables: [
      'Purchases remarketing targeting past buyers for replenishment or cross-sell',
      'Views remarketing re-engaging shoppers who viewed your detail pages without buying',
      'Similar product view retargeting capturing lost competitor traffic',
      'Custom image creative and automated promotional badge testing',
      'Detail page placement conquesting directly beneath competitor Buy Boxes',
      'Cross-category audience interest and lifestyle targeting',
      'vCPM (viewable CPM) and CPC cost model optimization',
      'Off-Amazon audience reach extensions to capture consideration early',
    ],
  },
  {
    id: 'amazon-dsp',
    icon: Radio,
    shortName: 'Amazon DSP',
    name: 'Amazon DSP (Programmatic)',
    subtitle: 'Exclusive First-Party Shopper Audiences at Scale',
    desc: 'Amazon DSP gives established brands programmatic access to Amazon first-party audience segments across Amazon sites, Prime Video, Twitch, Freevee, Fire TV, and top open-web exchanges.',
    deliverables: [
      'Account eligibility and DSP opportunity assessment',
      'Custom audience segmentation based on Amazon browsing and buying behavior',
      'In-market, lifestyle, and demographic programmatic audience targeting',
      'Video and interactive display ad creative deployment across connected TV and web',
      'Cross-device attribution and full-funnel customer journey analysis',
      'Off-Amazon traffic generation driving back to Amazon or direct-to-consumer DTC',
      'Frequency capping and programmatic supply path optimization',
      'Consolidated DSP reporting and incremental reach measurement',
    ],
  },
  {
    id: 'retail-readiness',
    icon: ShoppingBag,
    shortName: 'Listing Readiness',
    name: 'Listing Readiness & Retail Health',
    subtitle: 'Detail Page Foundation & Buy Box Protection',
    desc: 'Ads can only convert when the underlying listing is retail-ready. We monitor and advise on title optimization, bullet benefits, image gallery compliance, A+ content, pricing competitiveness, and Buy Box stability.',
    deliverables: [
      'Comprehensive listing retail-readiness audit prior to scaling ad spend',
      'Product title, bullet points, and search-term backend keyword alignment',
      'A+ Content and Brand Story structure recommendations',
      'Featured Offer (Buy Box) win percentage monitoring and suppression alerts',
      'Price competitiveness audits against adjacent category leaders',
      'Review velocity and negative feedback risk flagging',
      'FBA/FBM inventory availability monitoring to avoid ad outages',
      'Parent-child variation structure review for optimal review pooling',
    ],
  },
  {
    id: 'bid-optimization',
    icon: Sliders,
    shortName: 'Bid Optimization',
    name: 'Bid, Placement & Budget Optimization',
    subtitle: 'Dynamic Algorithmic & Manual Bidding Control',
    desc: 'Managing Amazon PPC requires continuous calibration of bids, placement adjustments (Top of Search vs. Product Pages), dayparting pacing, and budget allocation between high-margin hero SKUs and emerging products.',
    deliverables: [
      'Dynamic bidding strategy configuration (Up and Down, Down Only, Fixed Bids)',
      'Placement bid multipliers for Top of Search (first page) and Product Pages',
      'Hourly budget pacing and dayparting schedule calibration',
      'Rule-based and algorithmic bid adjustments tied to target ACOS',
      'Budget re-allocation from unprofitable search terms to proven converters',
      'Seasonal and promotional event bid pacing (Prime Day, Q4 Black Friday, Cyber Monday)',
      'Inventory-aware bidding that lowers bids as inventory levels deplete',
      'Transparent weekly bid change logs and performance impact tracking',
    ],
  },
]

export default function Includes() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const activeIndex = services.findIndex((s) => s.id === activeTab)
  const currentService = services[activeIndex] || services[0]
  const ActiveIcon = currentService.icon

  return (
    <section id="services" className="scroll-mt-20 relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Amazon Ads Management Services.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Everything required to launch, scale, and protect Amazon advertising around measurable business profit, qualified sales, and marketplace rank.
          </p>
        </div>

        {/* Single-Row Segmented Pill Tabs */}
        <div
          role="tablist"
          aria-label="Amazon Ads management services"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            const isActive = service.id === activeTab
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(service.id)}
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'border-purple-600/60 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#18181B] hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{service.shortName}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage */}
        <div
          role="tabpanel"
          className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:p-10 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Service Overview */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <ActiveIcon
                    className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-medium leading-tight text-white">
                  {currentService.name}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  {currentService.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {currentService.desc}
                </p>
              </div>

              <div className="pt-2">
                <PosterButton href="/contact" variant="outline" className="whitespace-nowrap">
                  Discuss {currentService.shortName} &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Deliverables Checklist */}
            <div className="lg:col-span-7 border-t border-white/[0.08] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                Key Deliverables &amp; Technical Execution:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {currentService.deliverables.map((del) => (
                  <div key={del} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {del}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
