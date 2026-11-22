'use client'

import React from 'react'
import {
  Palette,
  Database,
  Boxes,
  Users,
  Search,
  Globe,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react'

const marketingBenefits = [
  {
    icon: Palette,
    title: 'Design Control',
    desc: 'Webflow gives teams strong control over layouts, responsive behavior, typography, interactions, and visual systems.',
  },
  {
    icon: Database,
    title: 'Structured Content',
    desc: 'The CMS allows blogs, case studies, services, team members, resources, listings, and other structured content to be managed separately from page design.',
  },
  {
    icon: Boxes,
    title: 'Reusable Components',
    desc: 'Reusable components help teams maintain consistent layouts while allowing approved content and properties to change across instances.',
  },
  {
    icon: Users,
    title: 'Marketing-Team Independence',
    desc: 'A well-architected Webflow project lets marketing teams make routine content changes without editing source code.',
  },
  {
    icon: Search,
    title: 'SEO & Performance Foundations',
    desc: 'SEO settings, structured content, redirects, responsive design, image optimization, and technical configuration can be considered throughout the Webflow build.',
  },
  {
    icon: Globe,
    title: 'International Publishing',
    desc: 'Localization can support different languages and regions through localized content, URLs, SEO settings, and CMS publishing workflows.',
  },
  {
    icon: SlidersHorizontal,
    title: 'A Platform That Can Stay Simple',
    desc: 'Webflow is powerful, but not every project needs extensive custom code or complex integrations. We use native capabilities first and add custom development only when the business requirement justifies it.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security & Reliability',
    desc: 'Native SSL encryption, ISO 27001 compliance, Tier-1 CDN hosting, and automatic backups protect your web presence without maintenance overhead.',
  },
]

export default function WhyWebflow() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why Webflow Works for Modern Marketing Teams.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Webflow is particularly useful for organizations that need strong visual control, structured content, and the ability for marketing teams to publish without depending on developers for every routine update.
          </p>
        </div>

        {/* 8 Modality B Benefit Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketingBenefits.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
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
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.desc}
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
