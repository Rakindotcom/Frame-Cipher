'use client'

import React from 'react'
import {
  ShoppingBag,
  Briefcase,
  Cpu,
  Building2,
  GraduationCap,
  UserCheck,
  Mic,
  Globe,
} from 'lucide-react'

const audiences = [
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Product Brands',
    body: 'For brands that need product education, demonstrations, comparisons, tutorials, and product discovery content.',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    body: 'For businesses that need to explain services, answer customer questions, build trust, and generate qualified inquiries.',
  },
  {
    icon: Cpu,
    title: 'SaaS & Technology Businesses',
    body: 'For software and technology companies that need product education, tutorials, feature explanations, demos, and educational content.',
  },
  {
    icon: Building2,
    title: 'Professional & B2B Businesses',
    body: 'For consultants, agencies, professional firms, and B2B companies that want to communicate expertise and support longer buying journeys.',
  },
  {
    icon: GraduationCap,
    title: 'Education & Training Businesses',
    body: 'For educators, training companies, coaches, and organizations that rely on educational content to attract and engage audiences.',
  },
  {
    icon: UserCheck,
    title: 'Personal Brands & Experts',
    body: 'For founders, professionals, creators, consultants, and subject-matter experts building authority around their knowledge.',
  },
  {
    icon: Mic,
    title: 'Podcasts & Media Brands',
    body: 'For podcast and media businesses that need structured video publishing, clips, Shorts, thumbnails, metadata, and channel organization.',
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'For businesses targeting audiences outside Bangladesh, including the US, UK, Australia, Canada, UAE, and other international markets. International channel strategies can be adapted around market-specific audiences, language, search behavior, topics, and business goals.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Our YouTube Management Service Is For
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We build YouTube strategies around the business model rather than forcing every client into the same content formula.
          </p>
        </div>

        {/* Modality B Audience Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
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
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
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
