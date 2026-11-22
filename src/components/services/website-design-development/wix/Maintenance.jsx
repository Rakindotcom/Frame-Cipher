'use client'

import React from 'react'
import { Check } from 'lucide-react'

const maintenanceItems = [
  'Content and page updates',
  'Layout and responsive fixes',
  'App and integration checks',
  'Performance reviews',
  'SEO updates',
  'Troubleshooting',
  'Minor functionality improvements',
  'Wix Studio refinements',
  'Ongoing website enhancements',
]

export default function Maintenance() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Post-Launch Wix Support &amp; Maintenance.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Launching the website is only the beginning. Businesses often need updates, fixes, improvements, and occasional technical support after launch.
          </p>
        </div>

        {/* Maintenance Container */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <p className="text-sm md:text-base font-medium text-white mb-6">
            Our ongoing Wix support can include:
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {maintenanceItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs md:text-sm font-normal text-zinc-200"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-sm md:text-base font-normal leading-relaxed text-zinc-400">
            <p>
              Ongoing support is scoped separately based on the level of assistance your website requires.
            </p>
            <p>
              For businesses that prefer to manage the website independently, we provide the agreed editor handover and basic guidance during launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
