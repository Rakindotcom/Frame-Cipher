'use client'

import React, { useState } from 'react'
import {
  Settings,
  Search,
  ShoppingBag,
  Briefcase,
  Users,
  Sparkles,
  Activity,
  ArrowRightLeft,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'strategy',
    icon: Settings,
    shortName: 'Strategy & Setup',
    name: 'Campaign Strategy & Setup',
    subtitle: 'Account Architecture & Planning',
    desc: 'Effective Microsoft Ads management starts with understanding the business, market, offer, conversion path, and available search demand rather than blindly importing a Google Ads setup.',
    deliverables: [
      'Campaign objective and multi-tier account hierarchy setup',
      'Search, Shopping, and Audience campaign-type selection',
      'Budget allocation and target CPA/ROAS bidding calibration',
      'Geographic targeting and localized keyword match-type planning',
      'Landing-page message-match and funnel review',
      'UET and server conversion tracking blueprint',
      'Competitor search query landscape and benchmark analysis',
      'Standardized naming conventions and reporting dashboards',
    ],
  },
  {
    id: 'search',
    icon: Search,
    shortName: 'Search Ads',
    name: 'Search Ads Management',
    subtitle: 'Bing & Syndicated Network Reach',
    desc: 'Search is the commercial core of Microsoft Ads. We engineer Search campaigns around high-intent queries, responsive text variations, and aggressive negative keyword filtering.',
    deliverables: [
      'In-depth commercial keyword research on Bing and Yahoo networks',
      'Strategic match-type allocation (Exact, Phrase, Broad)',
      'High-converting Responsive Search Ads (RSA) copywriting',
      'Continuous search-term audit and negative keyword pruning',
      'Ad asset optimization (sitelinks, callouts, structured snippets)',
      'Network distribution management (Bing vs. Search Partners)',
      'Device bid adjustments (desktop-skew optimization)',
      'Landing-page relevance score enhancement',
    ],
  },
  {
    id: 'shopping',
    icon: ShoppingBag,
    shortName: 'Shopping Ads',
    name: 'Shopping & Ecommerce Ads',
    subtitle: 'Microsoft Merchant Center Integration',
    desc: 'Microsoft Shopping connects product catalogs with visual product listing ads across Bing search results, Edge browser shopping hubs, and retail placements.',
    deliverables: [
      'Microsoft Merchant Center catalog setup and feed integration',
      'Feed health diagnostics, attribute validation, and sync scheduling',
      'Product-group organization by margin, category, and season',
      'Product title, description, and pricing data optimization',
      'Dedicated Shopping campaign structures with tiered bidding',
      'Ecommerce revenue, checkout, and cart addition tracking',
      'Search-term query audits tailored for product SKUs',
      'Dynamic product retargeting for previous store visitors',
    ],
  },
  {
    id: 'linkedin',
    icon: Briefcase,
    shortName: 'LinkedIn Targeting',
    name: 'LinkedIn Profile Targeting',
    subtitle: 'Native B2B Professional Signals',
    desc: 'Exclusively available through Microsoft Advertising, LinkedIn Profile Targeting overlays professional attributes—company, industry, job function, and seniority—directly onto search queries.',
    deliverables: [
      'Target company list integration and ABM tiering',
      'Industry sector segmentation matching your ideal customer profile',
      'Job function targeting (e.g., Engineering, Finance, Operations)',
      'Job Seniority targeting (Director, VP, CXO, Owner)',
      'Bid adjustment multipliers (+10% to +50%) for target executives',
      'Audience exclusions to filter non-decision makers',
      'Search + LinkedIn professional audience layered experiments',
      'Pipeline quality measurement and MQL-to-SQL analytics',
    ],
  },
  {
    id: 'audience',
    icon: Users,
    shortName: 'Audience & Remarketing',
    name: 'Audience Ads & Remarketing',
    subtitle: 'MSN, Edge & Outlook Inventory',
    desc: 'Audience campaigns extend reach beyond active search into native display placements across MSN, Microsoft Edge, Outlook, and syndicated partner media.',
    deliverables: [
      'Audience campaign setup with native visual asset curation',
      'Website visitor remarketing lists and cart-abandoner pools',
      'First-party customer list matching and CRM segment uploads',
      'In-market audience targeting across commercial categories',
      'Predictive targeting and similar audience exploration',
      'Strict placement exclusions protecting brand safety',
      'Cross-device frequency capping to prevent ad fatigue',
      'View-through and click-through conversion attribution analysis',
    ],
  },
  {
    id: 'automation',
    icon: Sparkles,
    shortName: 'PMax & AI Max',
    name: 'Performance Max & AI Max',
    subtitle: 'Machine-Learned Search Expansion',
    desc: 'Microsoft Performance Max and AI Max for Search bring automated machine learning into standard campaigns—expanding query reach while respecting strict business thresholds.',
    deliverables: [
      'Microsoft Performance Max campaign setup and asset group creation',
      'AI Max for Search configuration (search-term matching & URL expansion)',
      'Audience signal planning to guide algorithmic machine learning',
      'Target CPA and Target ROAS bid strategy governance',
      'Negative keyword list application to prevent budget waste',
      'Asset performance monitoring (headlines, images, video assets)',
      'Dynamic Search Ads (DSA) deployment for large site catalogs',
      'Controlled A/B testing against manual campaign structures',
    ],
  },
  {
    id: 'tracking',
    icon: Activity,
    shortName: 'UET & Tracking',
    name: 'Conversion Tracking & UET',
    subtitle: 'Accurate Revenue & Lead Attribution',
    desc: 'Universal Event Tracking (UET) is the measurement backbone of Microsoft Advertising. We ensure events, purchases, and leads are accurately captured and attributed.',
    deliverables: [
      'UET tag implementation across site headers and checkout pages',
      'Conversion goal configuration (Destination, Event, Pages/Visit)',
      'Variable revenue and currency tracking for ecommerce checkouts',
      'Enhanced conversion tracking with hashed first-party user data',
      'UET Tag Helper testing and conversion QA verification',
      'Google Analytics 4 and UTM tracking alignment',
      'CRM offline conversion import setup for closed B2B deals',
      'Data-loss troubleshooting and attribution window calibration',
    ],
  },
  {
    id: 'migration',
    icon: ArrowRightLeft,
    shortName: 'Google Ads Migration',
    name: 'Google Ads Migration',
    subtitle: 'Deliberate Platform Adaptation',
    desc: 'Microsoft provides an official Google Ads import workflow, but an unmonitored import creates severe budget waste. We review, clean, and adapt imported campaigns for Microsoft.',
    deliverables: [
      'Structured Google Ads campaign import via official API',
      'Detailed audit of imported match types, bids, and budgets',
      'Pruning of irrelevant keywords with low Microsoft search volume',
      'Search partner network setting review and placement controls',
      'Conversion goal re-mapping and UET verification',
      'Re-writing ad copy to match Microsoft audience demographics',
      'Removal of duplicate or conflicting campaign elements',
      'Post-migration launch monitoring and bid calibration',
    ],
  },
]

export default function Includes() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const activeIndex = services.findIndex((s) => s.id === activeTab)
  const currentService = services[activeIndex] || services[0]
  const ActiveIcon = currentService.icon

  return (
    <section id="services" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Microsoft Ads Management Services.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            From search keyword strategy and LinkedIn profile overlays to merchant product shopping feeds, UET tracking, and clean Google Ads account migration.
          </p>
        </div>

        {/* Single-Row Segmented Pill Tabs */}
        <div
          role="tablist"
          aria-label="Microsoft Ads management services"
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
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${isActive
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
                What We Deliver:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {currentService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {item}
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
