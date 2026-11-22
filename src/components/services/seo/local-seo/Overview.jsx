'use client'

import React from 'react'
import { Map, Globe, PhoneCall } from 'lucide-react'

const coreAreas = [
  {
    icon: Map,
    title: 'Google Maps Visibility',
    desc: 'Prominent Map Pack placements so nearby buyers discover your storefront or service radius instantly.',
  },
  {
    icon: Globe,
    title: 'Local Organic Visibility',
    desc: 'Optimized local landing pages and localized signals capturing searches beyond the 3-Pack.',
  },
  {
    icon: PhoneCall,
    title: 'Real Customer Actions',
    desc: 'Driving phone calls, direction requests, website clicks, appointment bookings, and high-intent enquiries.',
  },
]

export default function Overview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Core Strategy
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Local SEO Built for Maps, Search Visibility, and Local Customers.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local customers often search with a specific place, area, or service in mind—whether it is a restaurant nearby, a clinic in their city, a repair service in their area, or a company serving their neighborhood.
          </p>
        </div>

        {/* Narrative & Cards Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            <p>
              Your business needs to appear right where those high-intent local searches happen. We do not treat your Google Business Profile and website as separate marketing channels. We connect the relevant local signals so your business presents consistent, verified information across every layer of Google Search and Maps.
            </p>
            <p className="text-zinc-400">
              The goal is not simply to inflate impressions on an analytics dashboard. It is to create commanding local visibility that directly supports real customer actions: calls, store visits, direction requests, and bookings.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {coreAreas.map((area, idx) => {
              const Icon = area.icon
              return (
                <div
                  key={idx}
                  className="group relative flex items-start gap-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <Icon className="h-7 w-7 text-purple-600 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-lg font-medium text-white">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
