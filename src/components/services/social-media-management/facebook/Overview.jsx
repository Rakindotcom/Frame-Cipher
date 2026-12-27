'use client'

import React from 'react'
import { MapPin, ShoppingBag, Briefcase, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const businessModels = [
  {
    step: '01',
    icon: MapPin,
    title: 'For a Local Business',
    body: 'For a local business, Facebook may help customers discover your location, check reviews, and start a conversation.',
  },
  {
    step: '02',
    icon: ShoppingBag,
    title: 'For Ecommerce Brands',
    body: 'For ecommerce brands, it can support product discovery, customer questions, social proof, and repeat engagement.',
  },
  {
    step: '03',
    icon: Briefcase,
    title: 'For Service Businesses',
    body: 'For service businesses, it can help potential customers understand your expertise before they contact you.',
  },
]

const approachList = [
  'Facebook Page optimization',
  'Facebook content strategy',
  'Branded graphics and creative content',
  'Reels, Stories, and feed content',
  'Content calendar planning',
  'Publishing and scheduling',
  'Comment and Messenger management',
  'Review monitoring and response',
  'Page moderation',
  'Facebook Page SEO and discoverability',
  'Audience and competitor research',
  'Performance reporting',
  'Ongoing content optimization',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Facebook Management Built Around Your Business Goals
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Facebook management should not mean publishing random posts every week. Your Page has a different job depending on your business.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            That is why we build your Facebook management strategy around your business model, audience, customer journey, content opportunities, and measurable goals.
          </p>
        </div>

        {/* 3-Column Modality B Card Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessModels.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.step}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Approach Scope Card */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.08] pb-6">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              Our approach combines
            </h3>
            <PosterButton href="/contact" variant="primary">
              Request a Custom Facebook Management Plan
            </PosterButton>
          </div>

          <ul className="mt-8 grid gap-y-3 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {approachList.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                <Check
                  className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
