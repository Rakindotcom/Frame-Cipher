'use client'

import React from 'react'
import {
  UtensilsCrossed,
  Stethoscope,
  Wrench,
  Network,
  Check,
} from 'lucide-react'

const strategies = [
  {
    icon: UtensilsCrossed,
    title: 'Retail, Restaurants & Physical Storefronts',
    focus: 'Immediate Discovery & High-Frequency Walk-ins',
    desc: 'Customers often need immediate information before walking in: opening hours, live directions, high-resolution food/store photos, menus, and recent reviews.',
    points: [
      'Cuisine, menu items & dining occasion optimization',
      'In-store product category and local inventory schema',
      'Real-time opening hours and holiday schedule updates',
      'Store-specific localized landing pages',
    ],
  },
  {
    icon: Stethoscope,
    title: 'Clinics, Professional Services & Offices',
    focus: 'High-Trust Research & Qualified Bookings',
    desc: 'Professional practices require deeper customer research before booking: doctor credentials, patient testimonials, case histories, and transparent service details.',
    points: [
      'Comprehensive medical / legal / financial service pages',
      'Practitioner schema and specialized board certifications',
      'Strict HIPAA / medical advertising policy adherence',
      'Direct appointment booking widget integrations',
    ],
  },
  {
    icon: Wrench,
    title: 'Service-Area Businesses (SABs)',
    focus: 'Territory Coverage & Mobile Inquiries',
    desc: 'Contractors traveling to clients need explicit service-territory clarity without falling into low-value, duplicate "city page" traps.',
    points: [
      'Service-to-location mapping based on verified travel radiuses',
      'Compliant address-hidden Google Business Profile setup',
      'Emergency / urgent 24/7 localized search targeting',
      'Real job photos and neighborhood case studies',
    ],
  },
  {
    icon: Network,
    title: 'Multi-Location & Franchise Brands',
    focus: 'Centralized Governance & Scaled Local Authority',
    desc: 'Enterprises managing dozens of branches need central brand consistency paired with distinct, hyper-local community authority for each outlet.',
    points: [
      'Dedicated branch landing pages with unique local NAP & staff',
      'Bulk Google Business Profile verification & centralized governance',
      'Individual branch geo-grid rank tracking & call attribution',
      'Automated multi-location review collection workflows',
    ],
  },
]

export default function Strategies() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Sector Playbooks
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Local SEO Strategies by Business Type.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Different businesses compete in vastly different local search environments. We tailor your optimization playbook to how buyers actually research, evaluate, and purchase in your sector.
          </p>
        </div>

        {/* 4 Strategy Cards Grid - Modality B Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {strategies.map((item, idx) => {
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

                  <p className="mt-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                    Target: {item.focus}
                  </p>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-4 space-y-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
                      Implementation Focus
                    </span>
                    <ul className="space-y-2">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span>{pt}</span>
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
