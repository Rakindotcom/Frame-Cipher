'use client'

import React from 'react'
import { ShoppingCart, Users, MapPin, Briefcase, Globe, ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

const audiences = [
  {
    icon: ShoppingCart,
    num: '01',
    title: 'D2C Ecommerce & Retail Brands',
    focus: 'Blended ROAS & First-Time Customer Acquisition',
    body: [
      'For consumer product brands, Meta Ads provide visual reach and audience scale. We manage product launches, catalog integration, Advantage+ shopping campaigns, dynamic retargeting, and seasonal promotions.',
      'The focus is profitable acquisition economics and customer lifetime value rather than isolated vanity traffic.',
    ],
    highlight: 'Creative testing matrix paired with Advantage+ shopping campaigns and real-time catalog feeds.',
  },
  {
    icon: Users,
    num: '02',
    title: 'Lead Generation & Professional Services',
    focus: 'Cost Per Qualified Lead (CPQL) & Sales Conversion %',
    body: [
      'For service businesses, healthcare providers, education institutions, agencies, and B2B providers, Meta Ads generate qualified inquiries through instant forms and dedicated landing pages.',
      'We focus on lead quality with qualifying questions, verification steps, and CRM synchronization rather than form fill volume alone.',
    ],
    highlight: 'Pre-qualifying Instant Forms with conditional logic and immediate sales routing via webhooks.',
  },
  {
    icon: MapPin,
    num: '03',
    title: 'Local & Service-Area Businesses',
    focus: 'Direct Phone Calls, Store Visits & Local Bookings',
    body: [
      'For businesses serving a defined city or region, we build campaigns around geographic targeting, store visits, phone calls, and direct messaging.',
      'Campaigns can target specific districts, postal codes, or radius parameters around physical locations across Bangladesh or abroad.',
    ],
    highlight: 'Hyper-local radius targeting with click-to-WhatsApp and click-to-call action prompts.',
  },
  {
    icon: Briefcase,
    num: '04',
    title: 'B2B & High-Value Ticket Offers',
    focus: 'Pipeline Generation & Account Nurturing',
    body: [
      'B2B transactions rarely happen on impulse. We use Meta Ads to build awareness, distribute case studies, retarget decision-makers, and support longer sales cycles alongside search and email channels.',
      'Campaigns are evaluated against pipeline value, booked consultations, and deal progression.',
    ],
    highlight: 'Authority-building video creative and custom audience nurturing from matched CRM lists.',
  },
  {
    icon: Globe,
    num: '05',
    title: 'International Exporters & Cross-Border Brands',
    focus: 'Country-by-Country Scaling & Market Economics',
    body: [
      'For businesses in Bangladesh selling to the US, UK, Australia, Canada, UAE, and other markets, Meta Ads offer broad international reach.',
      'We build country-specific campaign structures with local messaging, appropriate currency and pricing context, and tailored conversion paths.',
    ],
    highlight: 'Tier-1 English and GCC market structures calibrated to country-specific purchasing power.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Who Meta Ads Management Is Built For.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Campaign architecture, creative format, and conversion tracking should reflect your commercial model, customer buying cycle, and unit economics.
          </p>
        </div>

        {/* Modality B Matrix (5 Business Categories) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151518]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Category {item.num}
                    </span>
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="inline-block rounded-md border border-white/[0.06] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                    Primary Metric: <span className="text-purple-600">{item.focus}</span>
                  </div>

                  <div className="space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Telemetry Token Anti-Breakdown Guardrail */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 overflow-hidden">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Check className="h-3.5 w-3.5 text-purple-600" /> Focus
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      Validated
                    </span>
                  </div>
                  <div className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </div>
                </div>
              </div>
            )
          })}

          {/* Strategic Consultation Callout */}
          <div className="group flex flex-col justify-between rounded-2xl border border-dashed border-white/[0.12] bg-purple-500/[0.03] p-6 sm:p-7">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold block">
                Custom Architecture
              </span>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                Have a specialized acquisition model?
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Whether you run an omnichannel retail network, a subscription box, or a multi-location clinic, we tailor creative angles and conversion pipelines to your actual customer journey.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/[0.08]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-600 hover:text-white transition-colors"
              >
                <span>Discuss Your Economics</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}