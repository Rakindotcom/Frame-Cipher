'use client'

import React from 'react'
import { Store, Truck, Building2, Check } from 'lucide-react'

const businessModels = [
  {
    icon: Store,
    title: 'Storefront Businesses',
    subtitle: 'Physical Locations Serving In-Person Walk-ins',
    description:
      'Storefront businesses operate from a designated physical address where customers visit directly. Local search helps nearby buyers discover your exact street address, opening hours, photos, reviews, and turn-by-turn driving directions.',
    examples: [
      'Retail stores & showrooms',
      'Restaurants & cafes',
      'Salons, spas & barbershops',
      'Medical clinics & dental practices',
      'Gyms & fitness studios',
      'Law firms, accountants & local offices',
    ],
  },
  {
    icon: Truck,
    title: 'Service-Area Businesses (SABs)',
    subtitle: 'Mobile Providers Visiting Customer Homes & Sites',
    description:
      'Service-area businesses travel to clients rather than welcoming visitors to a commercial office. Their local strategy communicates verified geographic coverage radiuses while strictly adhering to Google’s SAB address-hiding and verification guidelines.',
    examples: [
      'Plumbing & electrical contractors',
      'Commercial & home cleaning services',
      'Pest control & exterminators',
      'Home repair, roofing & HVAC',
      'Moving, packing & logistics',
      'Appliance repair technicians',
    ],
  },
  {
    icon: Building2,
    title: 'Multi-Location & Franchise Brands',
    subtitle: 'Multi-Branch Networks Competing Across Cities',
    description:
      'Multi-location enterprises operate across dozens of branches, each with distinct local competitors, proximity radiuses, and neighborhood dynamics. We implement centralized brand governance paired with hyper-localized landing page optimization.',
    examples: [
      'Retail chains & franchise networks',
      'Restaurant groups & food franchises',
      'Diagnostic & hospital branch networks',
      'Coaching centers & education institutes',
      'Bank branches & financial services',
      'Regional multi-facility operations',
    ],
  },
]

export default function WhoFor() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Commercial Alignment
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Who Is Local SEO For?
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local SEO supports three distinct operational business models. The strategy adapts directly to how your customers discover, evaluate, and transact with your business.
          </p>
        </div>

        {/* 3 Business Model Cards Grid - Modality B Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {businessModels.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-purple-400">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-4 space-y-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
                      Typical Businesses
                    </span>
                    <ul className="space-y-2">
                      {item.examples.map((ex, eIdx) => (
                        <li key={eIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
