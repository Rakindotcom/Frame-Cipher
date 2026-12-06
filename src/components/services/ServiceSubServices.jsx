import React from 'react'
import Link from 'next/link'
import { getServiceDisplayName, getSubServicesForPillar } from '../../data/serviceCatalog'
import { ArrowRight, Code2 } from 'lucide-react'

export default function ServiceSubServices({ service }) {
  if (!service || service.pageType !== 'Pillar Service') return null

  const subServices = getSubServicesForPillar(service.slug)
  if (!subServices.length) return null

  return (
    <section id="sub-services-directory" className="relative isolate scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Choose the Right {getServiceDisplayName(service)} Service.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            Start with the focused capability that matches your immediate goal, or combine several services into one coordinated engagement.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent Cards with gap-6) */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${subServices.length % 4 === 0 && subServices.length <= 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {subServices.map((subService, index) => (
            <Link
              key={subService.slug}
              href={subService.fullPath}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0D0F] p-7 sm:p-8 transition-colors duration-200 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-5">
                  <span className="font-mono text-xs text-purple-600 font-semibold tabular-nums">
                    DISCIPLINE {String(index + 1).padStart(2, '0')}
                  </span>
                  <Code2 className="h-4 w-4 text-purple-600" />
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-semibold leading-snug tracking-tight text-white group-hover:text-purple-400 transition-colors">
                  {getServiceDisplayName(subService)}
                </h3>
              </div>
              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-400">
                  Inspect Scope
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-purple-400 font-semibold transition-transform duration-200 group-hover:translate-x-1">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 text-purple-600" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
