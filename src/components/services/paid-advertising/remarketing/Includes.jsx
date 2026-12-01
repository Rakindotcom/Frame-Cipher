'use client'

import React, { useState } from 'react'
import {
  Server,
  Users,
  Globe2,
  ShoppingBag,
  FileText,
  Repeat,
  Gauge,
  Palette,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'infrastructure',
    icon: Server,
    shortName: 'Tracking & CAPI',
    name: 'Tracking & Audience Infrastructure',
    subtitle: 'Foundation, CAPI & Signal Integrity',
    desc: 'Before scaling audience campaigns, we engineer the tracking foundation across browser pixels, server-side Conversion APIs (CAPI), and CRM data pipelines to guarantee signal fidelity.',
    deliverables: [
      'Multi-platform pixel and tag implementation audit',
      'Standardized business event taxonomy configuration',
      'Server-side CAPI implementation for Meta and TikTok',
      'First-party CRM audience integration and offline conversions',
      'Audience suppression logic and conversion deduplication',
      'End-to-end event payload verification and QA testing',
      'Data-quality match scoring (EMQ) optimization',
    ],
  },
  {
    id: 'segmentation',
    icon: Users,
    shortName: 'Segmentation',
    name: 'Audience Segmentation & List Building',
    subtitle: 'Intent, Depth & Recency Architecture',
    desc: 'We construct a multi-tiered audience hierarchy based on on-site behavior, page depth, recency windows, customer status, and commercial buying intent.',
    deliverables: [
      'Funnel-stage segmentation (bounces vs. high-intent researchers)',
      'Product and service specific viewer custom audiences',
      'Cart and checkout abandoner high-priority lists',
      'Lead form and quote request abandoner segments',
      'In-platform video and engagement audience harvesting',
      'Recency window tiers (1-day, 7-day, 14-day, 30-day, 90-day)',
      'Customer lifetime value (LTV) and VIP segment creation',
      'Automated audience hygiene and exclusion routines',
    ],
  },
  {
    id: 'cross-platform',
    icon: Globe2,
    shortName: 'Cross-Platform',
    name: 'Cross-Platform Remarketing',
    subtitle: 'Omnichannel Retargeting Alignment',
    desc: 'Translating the unified customer journey across Google, Meta, TikTok, Pinterest, LinkedIn, and Amazon while respecting the unique bidding and audience mechanics of each platform.',
    deliverables: [
      'Google Display Network (GDN) and YouTube video remarketing',
      'Meta (Facebook & Instagram) dynamic feed and story retargeting',
      'TikTok custom audience and Spark Ads re-engagement',
      'Pinterest consideration and shopping catalog retargeting',
      'LinkedIn website demographic and matched CRM audiences',
      'Amazon Sponsored Display view and purchase remarketing',
      'Unified cross-channel messaging and promotional alignment',
      'Cross-platform budget pacing and attribution comparison',
    ],
  },
  {
    id: 'dynamic-catalog',
    icon: ShoppingBag,
    shortName: 'Dynamic Catalog',
    name: 'Dynamic Catalog Remarketing',
    subtitle: 'Product-Level Precision for Ecommerce',
    desc: 'For ecommerce brands with expanding catalogs, dynamic retargeting serves personalized ad units featuring the exact products or complementary accessories a shopper previously browsed.',
    deliverables: [
      'Merchant product feed audit and catalog synchronization',
      'Product-view and cart-abandoner dynamic product ad (DPA) setups',
      'Automated product pricing, inventory, and promo badge overlays',
      'Post-purchase cross-sell and related category recommendation logic',
      'Replenishment reminder campaigns timed to average product usage cycles',
      'Feed error diagnosis and attribute enrichment (titles, Google product category)',
      'Out-of-stock item automatic suppression from active ad delivery',
    ],
  },
  {
    id: 'lead-service',
    icon: FileText,
    shortName: 'Lead & Service',
    name: 'Lead & Service-Based Remarketing',
    subtitle: 'High-Consideration B2B & Service Funnels',
    desc: 'Remarketing for B2B and high-ticket service businesses focuses on overcoming friction, answering unspoken objections, demonstrating case studies, and driving calendar bookings.',
    deliverables: [
      'Service-page and solutions-pillar visitor segmentation',
      'Pricing-page visitor high-intent follow-up sequences',
      'Consultation form start and abandonment retargeting',
      'Case study and testimonial social proof video deployments',
      'Webinar attendee and gated content re-engagement workflows',
      'Direct WhatsApp and calendar booking call-to-action integration',
      'Account-based marketing (ABM) support for key enterprise accounts',
    ],
  },
  {
    id: 'sequential',
    icon: Repeat,
    shortName: 'Sequential Ads',
    name: 'Sequential Messaging Strategy',
    subtitle: 'Narrative Storytelling Across Time',
    desc: 'One creative never carries the entire burden of conversion. We deploy timed creative sequences that walk prospects through distinct cognitive stages of buying.',
    deliverables: [
      'Day 1–3: High-urgency objection handling and primary value reinforcement',
      'Day 4–10: Social proof, third-party press, customer reviews, and video case studies',
      'Day 11–21: Unspoken barrier resolution, comparison charts, and risk-reversal offers',
      'Day 22–30: Final conversion incentive or transition to low-frequency brand re-engagement',
      'Post-Conversion: Automated transition to onboarding, cross-sell, or referral loops',
    ],
  },
  {
    id: 'frequency',
    icon: Gauge,
    shortName: 'Frequency Caps',
    name: 'Frequency & Exposure Management',
    subtitle: 'Preventing Ad Burnout & Preserving Brand Trust',
    desc: 'Maintaining high recall without annoying your prospective customers. We actively calibrate frequency caps, audience window decay, and creative rotation to prevent ad blindness.',
    deliverables: [
      'Platform manual frequency cap configuration where supported',
      'Impression velocity monitoring per audience segment',
      'Audience decay windows that lower bids as time from visit elapses',
      'Dynamic creative variation rotation within active ad sets',
      'Exclusion rules preventing duplicate cross-campaign impression waste',
      'Fatigue alert triggers (CTR drop > 25% or frequency > 4x weekly)',
      'Impression distribution balancing between mobile feed and desktop placements',
    ],
  },
  {
    id: 'creative-testing',
    icon: Palette,
    shortName: 'Creative Testing',
    name: 'Creative Testing & Refresh Cycles',
    subtitle: 'Continuous Visual & Copy Iteration',
    desc: 'Remarketing creative burns out 3x faster than prospecting ads. We execute structured creative refreshes testing fresh hooks, visual formats, and value propositions.',
    deliverables: [
      'Offer variation testing (free shipping vs. percentage off vs. bundled value)',
      'Customer review quotes and UGC video testimonial integration',
      'Comparison graphics contrasting your solution against competitors',
      'Static, carousel, collection, and short-form video format diversification',
      'Call-to-action (CTA) testing (Shop Now vs. Learn More vs. Claim Offer)',
      'Seasonal and holiday promotional creative refreshes',
      'Monthly creative fatigue audits and underperforming asset sunsetting',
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
            Remarketing Services We Deliver.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Everything required to build, orchestrate, and optimize an omnichannel remarketing engine that re-engages qualified prospects and maximizes customer lifetime value.
          </p>
        </div>

        {/* Single-Row Segmented Pill Tabs */}
        <div
          role="tablist"
          aria-label="Remarketing services"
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
                What We Do &amp; Deliver:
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
