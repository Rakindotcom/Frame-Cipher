'use client'

import React from 'react'
import { Check } from 'lucide-react'

const includedItems = [
  'Security and software updates',
  'Backup management',
  'Backup verification',
  'Uptime monitoring',
  'Performance checks',
  'Malware and vulnerability checks',
  'Minor content updates',
  'Minor functionality fixes',
  'Integration checks',
  'Broken-link and error checks',
  'Routine technical support',
  'Maintenance reporting',
]

const separateProjectItems = [
  'Full website redesigns',
  'New website development',
  'Major new features',
  'Large application development',
  'Major ecommerce changes',
  'New complex integrations',
  'Platform migrations',
  'Full SEO campaigns',
  'Content writing',
  'Branding or graphic design projects',
  'Large content migrations',
  'Dedicated server infrastructure overhaul & cloud DevOps',
]

export default function Scope() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Service Boundaries
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What&apos;s Included in Website Maintenance, and What&apos;s Not.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Clear scope helps prevent confusion about what a maintenance plan is designed to cover.
          </p>
        </div>

        {/* 2-Column Comparison Cards - Modality B */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Usually Included Card */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Usually Included
            </h3>
            <p className="mt-2 text-sm font-normal text-zinc-300">
              Depending on your plan, website maintenance can include:
            </p>
            <ul className="mt-6 space-y-3 text-xs sm:text-sm font-normal text-zinc-200">
              {includedItems.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Handled as Separate Projects Card */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Usually Handled as Separate Projects
            </h3>
            <p className="mt-2 text-sm font-normal text-zinc-300">
              Some requests change the scope of the website rather than simply maintaining it. These may include:
            </p>
            <ul className="mt-6 space-y-3 text-xs sm:text-sm font-normal text-zinc-400">
              {separateProjectItems.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
