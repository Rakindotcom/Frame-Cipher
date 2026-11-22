'use client'

import React from 'react'
import { Briefcase, ShoppingBag, Newspaper, User, Users, ListFilter } from 'lucide-react'

const businessSolutions = [
  {
    number: '01',
    icon: Briefcase,
    title: 'Business & Corporate Websites',
    description: 'Structured around lead generation and credibility, with editorial control for teams that update service pages and content regularly.',
  },
  {
    number: '02',
    icon: ShoppingBag,
    title: 'Ecommerce Stores (WooCommerce)',
    description: "Product catalogs, payment integration, and inventory management built on WordPress's most widely used ecommerce plugin are a strong fit for merchants who want content and commerce managed in one place.",
  },
  {
    number: '03',
    icon: Newspaper,
    title: 'Blogs & Content Publications',
    description: 'Fast, clean publishing workflows for teams producing regular content: category structure, author management, and SEO-friendly architecture built to scale with volume.',
  },
  {
    number: '04',
    icon: User,
    title: 'Portfolios & Personal Brands',
    description: 'Visually driven builds for creatives, consultants, or personal brands where presentation matters as much as content structure.',
  },
  {
    number: '05',
    icon: Users,
    title: 'Membership & Community Sites',
    description: 'Gated content, user accounts, and subscription functionality for businesses building a paid or member-only audience.',
  },
  {
    number: '06',
    icon: ListFilter,
    title: 'Directories & Listings',
    description: 'Structured, filterable content for businesses running job boards, classifieds, or resource directories.',
  },
]

export default function Solutions() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            WordPress Solutions for Different Business Needs.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            WordPress isn&apos;t one type of website; it&apos;s a platform flexible enough to power almost any kind of site, and each type needs its own approach.
          </p>
        </div>

        {/* 3-Column Modality B Grid of Solutions */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessSolutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {solution.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg md:text-xl font-medium tracking-tight text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {solution.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
