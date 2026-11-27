'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import {
  Store,
  Rocket,
  ShoppingBag,
  MapPin,
  Building2,
  UserCheck,
  Building,
  ShieldCheck,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const audiences = [
  {
    title: 'Small Businesses',
    icon: Store,
    body: 'Small businesses can use professional social media management to maintain a consistent presence without assigning daily social tasks to an internal team.',
    telemetry: { speed: 'Turnkey Ops', tag: 'Resource Saver', score: 'P0 Ready' },
  },
  {
    title: 'Startups',
    icon: Rocket,
    body: 'Startups can build their initial social presence around clear messaging, audience education, brand awareness, and early community development.',
    telemetry: { speed: 'High Velocity', tag: 'Market Fit', score: 'Early Traction' },
  },
  {
    title: 'Ecommerce Brands',
    icon: ShoppingBag,
    body: 'Ecommerce businesses can use social content to showcase products, explain benefits, answer common questions, highlight customer experiences, and support product discovery.',
    telemetry: { speed: 'Catalog Feeds', tag: 'Product Sprints', score: 'High ROAS' },
  },
  {
    title: 'Local Businesses',
    icon: MapPin,
    body: 'Local businesses can use social media to maintain an active presence, communicate with nearby customers, showcase products or services, and support local discovery.',
    telemetry: { speed: 'Geo-Targeted', tag: 'Local Pack', score: 'Walk-in Leads' },
  },
  {
    title: 'B2B Companies',
    icon: Building2,
    body: 'B2B businesses can use LinkedIn and other relevant platforms to share expertise, company updates, industry insights, educational content, and thought leadership.',
    telemetry: { speed: 'Executive Cadence', tag: 'Pipeline Gen', score: 'B2B Authority' },
  },
  {
    title: 'Personal Brands & Founders',
    icon: UserCheck,
    body: 'Founders, consultants, professionals, and creators can use social media to build authority and communicate expertise through a consistent personal brand.',
    telemetry: { speed: 'Founder Voice', tag: 'Personal Brand', score: 'Authority Lift' },
  },
  {
    title: 'Established Businesses',
    icon: Building,
    body: 'Established businesses can use professional social media management to maintain multiple platforms, coordinate campaigns, manage communities, and keep brand communication consistent.',
    telemetry: { speed: 'Enterprise Scale', tag: 'Multi-Channel', score: 'Full SLA' },
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Who Is Social Media Management For?
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The plan, platform mix, and content volume are adjusted to the audience you already have and the stage your business is at.
          </p>
        </div>

        {/* 7 Audience Cards + 1 Advisory Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <article
                key={audience.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Segment 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {audience.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {audience.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{audience.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{audience.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0">
                    &gt;_
                  </span>
                </div>
              </article>
            )
          })}

          {/* 8th Evaluator Card */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-purple-500/30 bg-[#121214] p-6 sm:p-7 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4">
                <ShieldCheck className="h-7 w-7 text-purple-500" strokeWidth={1.75} />
                <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                  Custom Scope
                </span>
              </div>

              <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Not Sure Where You Fit?
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                The free initial social audit helps us understand your requirements before recommending a plan, so you never pay for scope you do not need.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="accent" className="w-full justify-center">
                Get Free Social Audit
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
