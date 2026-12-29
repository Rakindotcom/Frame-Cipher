'use client'

import React from 'react'
import { FileText, Database, Check } from 'lucide-react'

const bulkFactors = [
  'Number of SKUs',
  'Product complexity',
  'Research requirements',
  'Priority products',
  'Platform requirements',
  'Review process',
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Timeline &amp; Delivery
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Individual Products */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <FileText
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                01 &middot; 2–3 Business Days
              </span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Individual Products
            </h3>

            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              A standard product description typically takes 2–3 business days, depending on product complexity and the availability of source information.
            </p>
          </article>

          {/* Bulk Catalog Projects */}
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Database
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                02 &middot; Priority Batches
              </span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Bulk Catalog Projects
            </h3>

            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Bulk projects are scheduled according to:
            </p>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
              {bulkFactors.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-white/[0.06] pt-3 text-sm text-zinc-300">
              For larger catalogs, we can begin with a priority batch before moving through the remaining SKUs on an agreed schedule.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
