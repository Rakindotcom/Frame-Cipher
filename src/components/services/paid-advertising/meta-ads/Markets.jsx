'use client'

import React from 'react'
import { Check, Globe, MapPin, ArrowRight } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const areas = [
  {
    eyebrow: 'Domestic Market',
    title: 'Meta Ads for Businesses in Bangladesh',
    icon: MapPin,
    badge: 'Dhaka & Nationwide',
    body: [
      'Facebook and Instagram have massive consumer adoption in Bangladesh. We manage campaigns that account for local language nuances, mobile-dominant browsing, local payment models including cash-on-delivery, Click-to-WhatsApp preferences, and seasonal demand peaks (Eid, Pohela Boishakh, year-end sales).',
      'Campaigns can target specific districts, metro divisions, or nationwide audiences depending on distribution capacity.',
    ],
    bullets: [
      'Dhaka metro & divisional urban centers',
      'Nationwide consumer brands & ecommerce',
      'Local clinics, schools & service providers',
      'Click-to-WhatsApp direct sales channels',
      'Bangla & English localized ad creative copy',
      'Cash-on-delivery conversion optimization',
      'Bangladeshi exporters scaling overseas',
    ],
    tail: 'Calibrated to the specific buying psychology and payment habits of Bangladeshi social consumers.',
  },
  {
    eyebrow: 'Global Delivery',
    title: 'International Meta Ads Campaigns',
    icon: Globe,
    badge: 'US, UK, Australia, Canada, UAE',
    body: [
      'We also manage Facebook and Instagram campaigns for businesses targeting international audiences. Tier-1 English markets (US, UK, Australia, Canada) and GCC markets (UAE, Saudi Arabia) have distinct auction dynamics, creative standards, and customer expectations.',
      'We build country-specific campaign structures with local messaging, appropriate currency and pricing context, and tailored conversion paths.',
    ],
    bullets: [
      'Country-specific campaign & ad set silos',
      'Tier-1 market high-CPM auction bidding',
      'Localized UGC & direct-response creative',
      'Stripe, PayPal & multi-currency checkouts',
      'US/UK consumer trust badges & social proof',
      'GDPR & CCPA compliant CAPI tracking',
      'Time-zone synchronized ad schedules',
      'Audience saturation surveillance & cycling',
    ],
    tail: 'Every international market is treated as a separate economic silo with tailored CPA and ROAS thresholds.',
  },
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Meta Ads for Bangladesh &amp; International Markets.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Campaign structure, creative tone, language, and conversion flows are calibrated to the actual buying psychology of each region.
          </p>
        </div>

        {/* Modality 2 Symmetrical Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {areas.map((area) => {
            const Icon = area.icon
            return (
              <div
                key={area.eyebrow}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151518]"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-600">
                      <Icon className="h-4 w-4 text-purple-600" />
                      <span>{area.eyebrow}</span>
                    </div>
                    <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-3 py-0.5 font-mono text-[11px] text-zinc-400">
                      {area.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                    {area.title}
                  </h3>

                  <div className="space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {area.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <div className="pt-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-purple-600 block mb-3 font-semibold">
                      Target Capabilities &amp; Localization:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
                      {area.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.08] bg-[#09090B]/50 -mx-8 sm:-mx-10 -mb-8 sm:-mb-10 p-6 sm:p-8 rounded-b-2xl">
                  <p className="text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                    <span className="font-semibold text-zinc-200">Execution Standard: </span>
                    {area.tail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Market Assessment Action Banner */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <p className="text-base sm:text-lg font-normal text-zinc-200 max-w-2xl leading-relaxed">
            Tell us your target audience and monthly growth goals, and we will model the ad spend, creative volume, and conversion flow needed to acquire customers profitably.
          </p>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Get a Free Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}