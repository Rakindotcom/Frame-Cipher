'use client'

import React from 'react'
import {
  Users,
  ShieldCheck,
  ShoppingBag,
  Briefcase,
  Building2,
  TrendingUp,
  Globe,
} from 'lucide-react'

const audiences = [
  {
    title: 'Businesses Managing Social Media In-House',
    icon: Users,
    desc: 'If your team creates and publishes content internally, we can provide an independent performance review and recommendations.',
  },
  {
    title: 'Businesses Using Social Media Management Services',
    icon: ShieldCheck,
    desc: 'If another team handles your social media, reporting can provide a separate layer of accountability and analysis.',
  },
  {
    title: 'Ecommerce & Product Brands',
    icon: ShoppingBag,
    desc: 'For businesses tracking product discovery, website activity, customer engagement, campaigns, and ecommerce actions.',
  },
  {
    title: 'Service Businesses',
    icon: Briefcase,
    desc: 'For businesses focused on inquiries, website traffic, bookings, consultations, or other lead-related actions.',
  },
  {
    title: 'B2B & Professional Businesses',
    icon: Building2,
    desc: 'For businesses where audience quality, professional engagement, thought leadership, traffic, and qualified inquiries matter.',
  },
  {
    title: 'Startups & Growing Businesses',
    icon: TrendingUp,
    desc: 'For teams that need a clear measurement framework while their social presence develops.',
  },
  {
    title: 'International Businesses',
    icon: Globe,
    desc: 'For brands operating across multiple markets where platform performance, audience composition, geography, and market context can vary.',
  },
]

export default function WhoFor() {
  return (
    <section
      id="who-for"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Our Monthly Reporting &amp; Analytics Service Is For
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
