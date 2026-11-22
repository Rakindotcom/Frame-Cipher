'use client'

import React from 'react'
import {
  BookOpen,
  Layers,
  ShoppingBag,
  Newspaper,
  Globe,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const websiteTypes = [
  {
    title: 'Blogs & Content Publishers',
    icon: BookOpen,
    body: 'We help bloggers and independent publishers prepare content-focused websites for AdSense by reviewing content depth, originality, navigation, policy compliance, and overall site readiness.',
    closing: null,
    speed: 'Editorial',
    tag: 'Publishers',
    score: 'Deep Posts',
  },
  {
    title: 'Niche & Informational Websites',
    icon: Layers,
    body: 'Informational websites need more than a collection of short pages. We review topic coverage, content usefulness, internal structure, originality, and whether the site provides enough value beyond basic or repetitive information.',
    closing: null,
    speed: 'Topic Map',
    tag: 'Niche Info',
    score: 'Contextual',
  },
  {
    title: 'Affiliate & Review Websites',
    icon: ShoppingBag,
    body: 'Affiliate sites can face additional quality challenges when much of their content provides little value beyond product listings or third-party information. We review whether your pages add genuine original value and whether affiliate content forms an appropriate part of the overall site.',
    closing:
      'Google’s own guidance specifically warns against affiliate content that does not provide sufficient additional value.',
    speed: 'Value-Add',
    tag: 'Affiliate',
    score: 'Original',
  },
  {
    title: 'News & Magazine Websites',
    icon: Newspaper,
    body: 'We review category structure, article organization, publishing quality, navigation, author or publication information where relevant, and the broader policy-readiness of the site.',
    closing: null,
    speed: 'News QA',
    tag: 'Media',
    score: 'Authority',
  },
  {
    title: 'Multilingual Publishing Websites',
    icon: Globe,
    body: 'Multilingual websites need careful attention to language support, navigation, page organization, and content quality across different versions.',
    closing:
      'Google currently supports several publisher languages, including Bengali and English, but unsupported primary-language content can create AdSense eligibility issues.',
    speed: 'Multi-Locale',
    tag: 'Bilingual',
    score: 'Bangla / EN',
  },
]

export default function WebsiteTypes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            AdSense Approval Support for Different Website Types.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Publishing models differ, and AdSense review priorities reflect those differences. Here
            is how we approach readiness for each major category.
          </p>
        </div>

        {/* 5 Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {websiteTypes.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Category 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                  {item.closing && (
                    <p className="mt-3 text-xs text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-3">
                      {item.closing}
                    </p>
                  )}
                </div>

                {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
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
