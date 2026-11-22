'use client'

import React from 'react'
import { Check, ShoppingBag, Building2, MapPin, Award, Globe2, Download, Star, Activity } from 'lucide-react'

const typeIcons = [ShoppingBag, Building2, MapPin, Award, Globe2]

const businessTypes = [
  {
    title: 'Ecommerce & Product Brands',
    speed: 'SKU Synthesis',
    tag: 'Ecommerce',
    score: 'Product GEO',
    body: 'AI-driven product discovery can involve:',
    points: [
      'Product recommendations',
      'Product comparisons',
      'Feature questions',
      'Buying guides',
      'Alternatives',
      'Use cases',
      'Category recommendations',
    ],
    closing:
      'We can optimize product, category, comparison, and supporting content so important product information is easier to understand and reference.',
  },
  {
    title: 'B2B & SaaS Companies',
    speed: 'RFP Pipeline',
    tag: 'B2B & SaaS',
    score: 'High-ACV Intent',
    body: 'B2B buyers often use AI tools to research solutions before contacting a vendor.',
    lead: 'We can support visibility across:',
    points: [
      'Problem-based queries',
      'Software comparisons',
      'Alternatives',
      'Use cases',
      'Feature questions',
      'Industry solutions',
      'Integration questions',
      'Expert content',
      'Buyer education',
    ],
    closing:
      'The goal is to make your expertise visible throughout the research and evaluation process.',
  },
  {
    title: 'Local & Service Businesses',
    speed: 'Geo-Proximity',
    tag: 'Local AEO',
    score: 'Service Citations',
    body: 'Local and service businesses can appear in AI-assisted recommendations, comparisons, and problem-solving searches.',
    lead: 'We assess:',
    points: [
      'Service descriptions',
      'Location information',
      'Expertise',
      'Reviews and reputation',
      'Local content',
      'Business profiles',
      'Relevant third-party sources',
      'Local query visibility',
    ],
    closing:
      'This helps establish clearer signals around what the business does, where it operates, and which customers it serves.',
  },
  {
    title: 'Professional & Expert Brands',
    speed: 'Entity Link',
    tag: 'Author Signals',
    score: 'Knowledge Graph',
    body: 'Professionals and expert-led businesses can benefit from stronger connections between their name, expertise, work, publications, and business.',
    lead: 'We can improve:',
    points: [
      'Author information',
      'Expertise pages',
      'Professional profiles',
      'Published work',
      'Topic coverage',
      'Expert contributions',
      'Entity relationships',
      'Brand consistency',
    ],
    closing:
      'The objective is to strengthen the connection between the expert, the subject they cover, and the organization they represent.',
  },
  {
    title: 'International & Multi-Market Businesses',
    speed: 'Multi-Region',
    tag: 'Global AEO',
    score: 'Native Context',
    body: 'Businesses operating across countries need AI-search visibility that accounts for regional differences.',
    lead: 'We can evaluate:',
    points: [
      'Country-specific queries',
      'Regional terminology',
      'Localized content',
      'Market-specific competitors',
      'International brand information',
      'Country-level entity signals',
      'Regional source authority',
    ],
    closing:
      'This helps businesses maintain a consistent core identity while adapting to different markets and languages.',
  },
]

export default function BusinessTypes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            AI Search Optimization for Different Business Types.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            AI search behavior varies by business model, audience, query type, and purchase journey.
          </p>
        </div>

        {/* 5 Business Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessTypes.map((item, index) => {
            const Icon = typeIcons[index] || Building2
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Segment 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>

                  {item.lead && (
                    <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {item.lead}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs sm:text-sm text-zinc-300">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" strokeWidth={2.5} />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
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
