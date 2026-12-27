'use client'

import React from 'react'
import { Store, ShoppingBag, Briefcase, Building2, MapPinned, Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const audiences = [
  {
    icon: Store,
    title: 'Local Businesses',
    body: 'Ideal for businesses that depend on local customers, inquiries, appointments, visits, or service areas.',
    listLabel: 'Examples include:',
    points: [
      'Restaurants',
      'Clinics',
      'Salons',
      'Retail stores',
      'Service providers',
      'Local professional services',
      'Education businesses',
      'Hospitality businesses',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Product Brands',
    body: 'We manage content and customer interactions around products, offers, product education, social proof, and customer questions.',
    closing:
      'This can include product-focused posts, Reels, promotional content, reviews, and Messenger inquiries.',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    body: 'For service companies, Facebook can help explain what you do before someone contacts you.',
    listLabel: 'We build content around:',
    points: [
      'Services',
      'Expertise',
      'Customer questions',
      'Case examples',
      'Testimonials',
      'Educational content',
      'FAQs',
      'Offers',
    ],
  },
  {
    icon: Building2,
    title: 'Professional & B2B Businesses',
    body: 'B2B businesses can use Facebook to support brand visibility, employer presence, customer trust, company updates, and audience education.',
    closing:
      'Facebook may not be the primary lead-generation channel for every B2B company, so we assess its role within the broader marketing strategy.',
  },
  {
    icon: MapPinned,
    title: 'Multi-Location Businesses',
    body: 'Businesses operating across multiple locations need consistent information without making every Page look identical.',
    listLabel: 'We can structure content and management around:',
    points: [
      'Location-specific information',
      'Local offers',
      'Regional content',
      'Reviews',
      'Customer questions',
      'Consistent brand standards',
    ],
  },
  {
    icon: Globe,
    title: 'International Brands',
    body: 'We manage Facebook Pages for businesses targeting markets outside Bangladesh.',
    listLabel:
      'Our approach can adapt content, communication style, publishing workflow, and audience considerations for markets including:',
    points: [
      'United States',
      'United Kingdom',
      'Australia',
      'Canada',
      'United Arab Emirates',
    ],
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Action */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Who Our Facebook Management Service Is For
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Talk to Us About Your Market
            </PosterButton>
          </div>
        </div>

        {/* 3-Column Modality B Audience Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <article
                key={audience.title}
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
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {audience.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {audience.body}
                  </p>

                  {audience.points && audience.points.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {audience.listLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">
                          {audience.listLabel}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {audience.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {audience.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {audience.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
