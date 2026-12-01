'use client'

import React, { useState } from 'react'
import {
  Settings,
  Palette,
  Users,
  Flame,
  Target,
  Sparkles,
  ShoppingBag,
  Store,
  Activity,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'strategy',
    icon: Settings,
    name: 'Campaign Strategy & Setup',
    subtitle: 'Account Architecture & Setup',
    desc: 'Every campaign starts with the business goal rather than the ad format. We review your offer, audience, sales funnel, landing pages, conversion events, budget, and market before deciding how the account should be structured.',
    deliverables: [
      'Campaign objective and conversion goal selection',
      'TikTok Ads Manager setup and account configuration',
      'Business Center and advertising asset coordination',
      'Campaign and ad group hierarchy taxonomy',
      'Budget pacing and bidding strategy calibration',
      'Geographic and audience tier segmentation',
      'Landing-page and funnel conversion review',
      'Competitor creative analysis and benchmark research',
    ],
  },
  {
    id: 'creative',
    icon: Palette,
    name: 'Creative Strategy & Testing',
    subtitle: 'Hook Architecture & Video Scripts',
    desc: 'TikTok users scroll through an endless stream of content, so creative needs to earn attention in the first 2 seconds. We build meaningful variations testing hooks, messages, angles, and formats.',
    deliverables: [
      'Creative concept development tailored to platform culture',
      'Hook testing across the crucial opening 2–3 seconds',
      'Short-form video scripting with high-pacing storytelling',
      'Native-style ad concepts (demonstrations & problem-solution)',
      'Product-in-use showcases and testimonial angles',
      'Offer-led creative variants and seasonal messaging',
      'Multi-angle testing matrices (visuals, copy, audio)',
      'Performance-based creative refresh cycles',
    ],
  },
  {
    id: 'ugc',
    icon: Users,
    name: 'UGC & Creator Content',
    subtitle: 'Authentic Peer-to-Peer Storytelling',
    desc: 'User-generated and creator-led content helps brands communicate in a more natural format. We coordinate briefs, hooks, scripts, and paid usage requirements built around conversion performance.',
    deliverables: [
      'UGC concept development and conversion angle planning',
      'Structured creator briefing with specific hook requirements',
      'Product demonstration guides and unboxing scripting',
      'Creator content quality review and revision rounds',
      'Paid media usage rights coordination and contract terms',
      'Paid advertising adaptation with clear text overlays and CTAs',
      'Performance-based creator selection and roster scaling',
      'Direct integration into Spark Ads distribution',
    ],
  },
  {
    id: 'spark',
    icon: Flame,
    name: 'Spark Ads Management',
    subtitle: 'Amplifying Organic Social Proof',
    desc: 'Spark Ads allow eligible organic TikTok content from your brand or creators to be deployed as paid ads while retaining the original post identity, comments, shares, and music attribution.',
    deliverables: [
      'Spark Ads campaign configuration in Ads Manager',
      'High-performing organic content selection and auditing',
      'Creator authorization workflows and Spark code collection',
      'Creator content A/B testing in paid advertising auctions',
      'Paid amplification of viral organic reach and social proof',
      'Real-time comment sentiment monitoring and response guidance',
      'Creative scaling and refresh schedules for fatigue prevention',
      'Attribution tracking for organic profile lift and direct conversions',
    ],
  },
  {
    id: 'targeting',
    icon: Target,
    name: 'Audience Strategy & Retargeting',
    subtitle: 'First-Party Signals & Lookalikes',
    desc: 'TikTok audience strategy combines broad delivery, interest and behavior signals, custom audiences, lookalike audiences, and automated optimization based on real conversion feedback.',
    deliverables: [
      'Geographic, language, and demographic parameter controls',
      'Interest and category-specific behavioral targeting',
      'Custom audience creation from customer lists and CRM exports',
      'Website visitor segmentation and product-view retargeting',
      'Video engagement custom audiences (watched 25%, 50%, 100%)',
      'Lookalike audience modeling on top 5% revenue customers',
      'Multi-step retargeting sequences moving prospects to checkout',
      'Audience exclusion lists to prevent wasted media spend',
    ],
  },
  {
    id: 'smartplus',
    icon: Sparkles,
    name: 'Smart+ Campaign Management',
    subtitle: 'Automated Auction Intelligence',
    desc: 'TikTok’s Smart+ solutions leverage advanced machine learning to streamline campaign setup and optimize creative delivery across Traffic, App Promotion, Lead Gen, and Sales objectives.',
    deliverables: [
      'Smart+ campaign configuration and objective setup',
      'Automated creative asset combination and testing matrices',
      'Audience signal planning and seed list integration',
      'Automated budget allocation and real-time bid adjustments',
      'Comprehensive performance monitoring and anomaly alerts',
      'A/B evaluation between Smart+ and manual campaign structures',
      'Controlled budget scaling based on downstream ROAS evidence',
      'Strategic manual overrides where data justifies control',
    ],
  },
  {
    id: 'catalog',
    icon: ShoppingBag,
    name: 'Catalog & Ecommerce Ads',
    subtitle: 'Dynamic Merchant Feed Integration',
    desc: 'For ecommerce brands, TikTok connects dynamic product information and catalog feeds directly with video ads for seamless product discovery, consideration, and purchase.',
    deliverables: [
      'Product catalog setup and merchant feed integration',
      'Data source health checks and inventory sync validation',
      'Product-set organization by category, margin, or bestsellers',
      'Dynamic product advertising with custom video card overlays',
      'Catalog-based retargeting for cart abandoners and viewers',
      'Website sales campaign setup with value-optimized bidding',
      'Product-level creative testing and performance monitoring',
      'Multi-currency and international catalog localization',
    ],
  },
  {
    id: 'shop',
    icon: Store,
    name: 'TikTok Shop (Where Supported)',
    subtitle: 'In-Platform Social Commerce',
    desc: 'TikTok Shop provides a frictionless in-app shopping experience in eligible international markets (US, UK, select Southeast Asian and European markets).',
    deliverables: [
      'TikTok Shop advertising setup and account linking',
      'GMV Max campaign management (TikTok default standard)',
      'Video Shopping Ads with direct product anchor tags',
      'Product Shopping Ads across TikTok Shop tab placements',
      'LIVE Shopping Ads strategy and real-time event support',
      'Creator-led affiliate commerce and campaign amplification',
      'Shop-focused inventory and conversion rate optimization',
      'Alternative website/lead funnels for ineligible territories',
    ],
  },
  {
    id: 'tracking',
    icon: Activity,
    name: 'Pixel & Events API (CAPI)',
    subtitle: 'Dual-Layer Signal Infrastructure',
    desc: 'Reliable measurement begins with a resilient data connection. We configure both the browser-based TikTok Pixel and the server-side Events API for complete signal preservation.',
    deliverables: [
      'TikTok Pixel deployment across all website page templates',
      'Server-side Events API implementation and cloud setup',
      'Standard event configuration (ViewContent, AddToCart, Purchase)',
      'Custom event mapping for multi-step conversion funnels',
      'Browser and server event deduplication via event_id',
      'Enhanced data sharing with advanced customer matching',
      'Server-side payload encryption and privacy compliance',
      'Event quality health score audits and diagnostics',
    ],
  },
]

export default function Includes() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const activeIndex = services.findIndex((s) => s.id === activeTab)
  const currentService = services[activeIndex] || services[0]
  const CurrentIcon = currentService.icon

  return (
    <section id="services" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What TikTok Ads Management Includes.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            From creative scripting and Spark Ads coordination to server-side Events API tracking, Smart+ automated bidding, and international TikTok Shop execution.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="TikTok Ads Service Modules"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {services.map((service, idx) => {
            const TabIcon = service.icon
            const isActive = service.id === activeTab
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(service.id)}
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
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{idx + 1}</span>
                <span>{service.name}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage (Zero Boxed Icons / Zero Box-in-Box) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <CurrentIcon
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  0{(activeIndex >= 0 ? activeIndex : 0) + 1} / 0{services.length} · {currentService.subtitle}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {currentService.name}
              </h3>

              <p className="text-base font-normal leading-relaxed text-zinc-300">
                {currentService.desc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <h4 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  What We Deliver
                </h4>
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  {currentService.deliverables.length} Items
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {currentService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-end border-t border-white/[0.08] pt-5">
              <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                Get Free Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
