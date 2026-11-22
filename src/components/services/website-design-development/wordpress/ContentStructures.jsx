'use client'

import React from 'react'
import { FileCode, FolderTree, SlidersHorizontal, LayoutTemplate } from 'lucide-react'

const dynamicFeatures = [
  {
    tag: '01',
    icon: FileCode,
    title: 'Custom Post Types',
    description: 'Create structured content types for properties, jobs, team members, case studies, products, locations, or other business-specific information.',
  },
  {
    tag: '02',
    icon: FolderTree,
    title: 'Custom Taxonomies',
    description: "Organize content with custom categories, filters, and relationships beyond WordPress's standard taxonomy system.",
  },
  {
    tag: '03',
    icon: SlidersHorizontal,
    title: 'Dynamic Fields',
    description: 'Use structured fields and reusable content components to make large websites easier for your team to manage.',
  },
  {
    tag: '04',
    icon: LayoutTemplate,
    title: 'Dynamic Templates',
    description: 'Build templates that automatically display structured content consistently across relevant pages.',
  },
]

export default function ContentStructures() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Custom Content Structures &amp; Dynamic WordPress.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Some WordPress websites need more than standard pages and posts. We can create structured content systems that make complex information easier to manage and display.
          </p>
        </div>

        {/* 4-Column Modality B Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dynamicFeatures.map((struct, idx) => {
            const Icon = struct.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {struct.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {struct.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {struct.description}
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
