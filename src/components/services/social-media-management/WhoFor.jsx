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
} from 'lucide-react'

const audiences = [
  {
    title: 'Small Businesses',
    icon: Store,
    body: 'Small businesses can use professional social media management to maintain a consistent presence without assigning daily social tasks to an internal team.',
  },
  {
    title: 'Startups',
    icon: Rocket,
    body: 'Startups can build their initial social presence around clear messaging, audience education, brand awareness, and early community development.',
  },
  {
    title: 'Ecommerce Brands',
    icon: ShoppingBag,
    body: 'Ecommerce businesses can use social content to showcase products, explain benefits, answer common questions, highlight customer experiences, and support product discovery.',
  },
  {
    title: 'Local Businesses',
    icon: MapPin,
    body: 'Local businesses can use social media to maintain an active presence, communicate with nearby customers, showcase products or services, and support local discovery.',
  },
  {
    title: 'B2B Companies',
    icon: Building2,
    body: 'B2B businesses can use LinkedIn and other relevant platforms to share expertise, company updates, industry insights, educational content, and thought leadership.',
  },
  {
    title: 'Personal Brands & Founders',
    icon: UserCheck,
    body: 'Founders, consultants, professionals, and creators can use social media to build authority and communicate expertise through a consistent personal brand.',
  },
  {
    title: 'Established Businesses',
    icon: Building,
    body: 'Established businesses can use professional social media management to maintain multiple platforms, coordinate campaigns, manage communities, and keep brand communication consistent.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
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
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500 whitespace-nowrap">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {audience.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {audience.body}
                  </p>
                </div>
              </article>
            )
          })}

          {/* 8th Evaluator Card */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-5 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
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
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Get Free Social Audit &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
