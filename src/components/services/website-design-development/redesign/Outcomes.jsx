'use client'

import React from 'react'
import {
  LayoutGrid,
  TrendingUp,
  Gauge,
  Smartphone,
  Search,
  FileText,
  Activity,
  ShieldCheck,
} from 'lucide-react'

const improvements = [
  {
    icon: LayoutGrid,
    title: 'Better User Experience',
    description: 'Clearer navigation, stronger information hierarchy, easier interactions, and fewer unnecessary steps help visitors find what they need faster.',
  },
  {
    icon: TrendingUp,
    title: 'Stronger Conversion Paths',
    description: 'Visitors should understand what to do next, whether that means contacting your team, requesting a quote, booking a service, buying a product, or exploring more content.',
  },
  {
    icon: Gauge,
    title: 'Faster Performance',
    description: 'The redesign should address the technical causes of slow pages instead of relying only on superficial image or asset compression.',
  },
  {
    icon: Smartphone,
    title: 'Better Mobile Experience',
    description: 'Important pages, forms, navigation, content, and conversion actions should work properly across smaller screens and different devices.',
  },
  {
    icon: Search,
    title: 'Stronger SEO Foundations',
    description: 'The new structure should protect valuable SEO assets while creating a cleaner technical and content foundation for future growth.',
  },
  {
    icon: FileText,
    title: 'Easier Content Management',
    description: 'Your team should be able to update important content without fighting an outdated, restrictive, or unnecessarily complicated system.',
  },
  {
    icon: Activity,
    title: 'Better Measurement',
    description: 'Analytics, forms, conversion tracking, and important business events should remain measurable after the redesign so future improvements can be based on real data.',
  },
  {
    icon: ShieldCheck,
    title: 'Reduced Technical Debt & Risk',
    description: 'Eliminating bloated legacy plugins, obsolete theme dependencies, and unmaintained custom scripts creates a stable, secure, and future-proof digital platform.',
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What a Successful Website Redesign Should Improve.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A redesign should produce more than a newer-looking interface. The finished website should make important parts of the business easier to use, manage, find, and measure.
          </p>
        </div>

        {/* 8 Outcomes Grid: Modality B */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {improvements.map((imp, idx) => {
            const Icon = imp.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                    <span className="font-mono text-xs text-zinc-600 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {imp.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                    {imp.description}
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
