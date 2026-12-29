'use client'

import React from 'react'
import {
  Users,
  Megaphone,
  ShoppingBag,
  Cpu,
  Calendar,
  Video,
  Download,
  Rocket,
} from 'lucide-react'

const pages = [
  {
    title: 'Lead Generation Landing Pages',
    icon: Users,
    desc: 'Built for businesses that want visitors to submit an inquiry, request a quote, book a call, or become a qualified lead.',
  },
  {
    title: 'Paid Advertising Landing Pages',
    icon: Megaphone,
    desc: 'Designed around traffic from Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads, and other paid campaigns.',
  },
  {
    title: 'Product & Ecommerce Campaign Pages',
    icon: ShoppingBag,
    desc: 'Focused on a specific product, offer, promotion, collection, or campaign rather than the entire ecommerce store.',
  },
  {
    title: 'SaaS Demo & Free-Trial Pages',
    icon: Cpu,
    desc: 'Built around product value, use cases, benefits, trust, objections, and the action required to start a demo or trial.',
  },
  {
    title: 'Consultation & Appointment Pages',
    icon: Calendar,
    desc: 'Useful for agencies, professional services, healthcare-related businesses where appropriate, consultants, education providers, and other appointment-based offers.',
  },
  {
    title: 'Webinar, Event & Registration Pages',
    icon: Video,
    desc: 'Focused on communicating the event value, audience relevance, key details, credibility, and registration action.',
  },
  {
    title: 'Lead Magnet & Download Pages',
    icon: Download,
    desc: 'Designed for ebooks, guides, reports, checklists, templates, research, and other gated resources.',
  },
  {
    title: 'Product Launch & Promotional Pages',
    icon: Rocket,
    desc: 'Built around a specific launch, limited campaign, new offer, seasonal promotion, or market introduction.',
  },
]

export default function PagesWeWrite() {
  return (
    <section
      id="pages-we-write"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Landing Pages We Write
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pages.map((item, idx) => {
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

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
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
