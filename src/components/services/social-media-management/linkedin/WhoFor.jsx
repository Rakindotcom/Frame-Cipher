'use client'

import React from 'react'
import {
  Building2,
  Cpu,
  Briefcase,
  Factory,
  Compass,
  UserCheck,
  Globe,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const audiences = [
  {
    icon: Building2,
    title: 'B2B Companies',
    body: 'For B2B businesses that need stronger professional visibility, company content, executive positioning, thought leadership, and relationship building.',
  },
  {
    icon: Cpu,
    title: 'SaaS & Technology Businesses',
    body: 'For technology companies that need to explain complex products, demonstrate expertise, communicate product value, and build credibility with professional audiences.',
  },
  {
    icon: Briefcase,
    title: 'Professional Services',
    body: 'For law firms, consulting firms, accounting firms, financial services businesses, agencies, IT companies, and other professional service providers that sell expertise and trust.',
  },
  {
    icon: Factory,
    title: 'Manufacturers & Exporters',
    body: 'For manufacturers, suppliers, exporters, and industrial businesses that need to communicate capabilities, products, certifications, expertise, company milestones, and international positioning.',
  },
  {
    icon: Compass,
    title: 'Consultants & Agencies',
    body: 'For consultants and agencies that need to demonstrate expertise, communicate their methodology, share industry insights, and build relationships with potential clients.',
  },
  {
    icon: UserCheck,
    title: 'Founders & Executives',
    body: 'For founders, CEOs, directors, consultants, and subject-matter experts who want to build a stronger professional presence around their knowledge and experience.',
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'For businesses targeting customers, partners, talent, or professional audiences outside Bangladesh. Content can be adapted to the target market, audience, language, industry conventions, cultural context, competitors, and business objectives.',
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
              Who Our LinkedIn Management Service Is For
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              We adapt LinkedIn management to your industry, audience, sales process, expertise, content requirements, and business goals.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your LinkedIn Strategy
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
