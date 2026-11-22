'use client'

import React from 'react'
import {
  Palette,
  Database,
  Boxes,
  Code,
  Network,
  Cpu,
  Globe,
  Gauge,
} from 'lucide-react'

const techStack = [
  {
    icon: Palette,
    name: 'Webflow Designer',
    desc: 'Responsive page development, reusable styles, components, layouts, interactions, and responsive breakpoints.',
  },
  {
    icon: Database,
    name: 'Webflow CMS',
    desc: 'Structured Collections, dynamic templates, reference relationships, filtering, sorting, and CMS-driven page experiences.',
  },
  {
    icon: Boxes,
    name: 'Webflow Components',
    desc: 'Reusable design elements that help keep large websites consistent and easier to manage.',
  },
  {
    icon: Code,
    name: 'Custom Code',
    desc: 'HTML, CSS, JavaScript, embeds, and custom functionality where native Webflow capabilities are not enough.',
  },
  {
    icon: Network,
    name: 'Webflow APIs & Integrations',
    desc: 'Site data integrations, CMS workflows, external systems, automation, and custom application connections.',
  },
  {
    icon: Cpu,
    name: 'Webflow Apps',
    desc: 'Apps and extensions selected around genuine business requirements rather than unnecessary third-party functionality.',
  },
  {
    icon: Globe,
    name: 'Webflow Localization',
    desc: 'Localized pages, CMS content, components, URLs, and SEO configurations for multilingual or multi-region websites.',
  },
  {
    icon: Gauge,
    name: 'Performance & SEO',
    desc: 'Semantic structure, image optimization, metadata, redirects, accessibility checks, mobile performance, and other technical considerations.',
  },
]

export default function TechStack() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Webflow Technology Stack.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Webflow development works best when the visual system, CMS, components, integrations, custom code, SEO, and publishing workflow are planned together.
          </p>
        </div>

        {/* 8 Modality B Stack Layer Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {tech.name}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed font-normal">
                    {tech.desc}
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
