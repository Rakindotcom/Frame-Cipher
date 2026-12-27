'use client'

import React from 'react'
import {
  ShoppingBag,
  Store,
  Briefcase,
  Sparkles,
  Building2,
  UserCheck,
  Globe,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const audiences = [
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Product Brands',
    body: 'For brands that need consistent product content, Reels, social proof, product education, launches, UGC, and customer communication.',
  },
  {
    icon: Store,
    title: 'Local Businesses',
    body: 'For restaurants, salons, clinics, retail stores, service providers, and other businesses that want to build local visibility and stronger customer relationships through Instagram.',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    body: 'For businesses that need to explain services, demonstrate expertise, answer customer questions, build trust, and generate inquiries.',
  },
  {
    icon: Sparkles,
    title: 'Fashion, Beauty & Lifestyle Brands',
    body: 'For visually driven brands that benefit from Reels, product storytelling, creator content, UGC, visual consistency, and community engagement.',
  },
  {
    icon: Building2,
    title: 'Professional & B2B Businesses',
    body: 'For professional firms and B2B brands that want to communicate expertise, people, company culture, services, case studies, and industry insights.',
  },
  {
    icon: UserCheck,
    title: 'Founders & Personal Brands',
    body: 'For founders, consultants, professionals, and creators who want a consistent content system built around their expertise, personality, experience, and business goals.',
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'For businesses targeting audiences outside Bangladesh. Content planning can be adapted to the target market, audience, language, cultural context, competitors, publishing patterns, and business objectives.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Who Our Instagram Management Service Is For
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              We adapt the Instagram management strategy to your audience, offer, sales process, content requirements, and business goals.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Instagram Strategy
            </PosterButton>
          </div>
        </div>

        {/* Modality B Audience Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
