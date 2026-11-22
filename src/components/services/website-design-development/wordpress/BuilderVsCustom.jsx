'use client'

import React from 'react'

const comparisonData = [
  { factor: 'Initial Cost', builder: 'Lower', custom: 'Higher' },
  { factor: 'Launch Speed', builder: 'Faster', custom: 'Longer' },
  { factor: 'Design Flexibility', builder: 'Good', custom: 'High' },
  { factor: 'Performance Control', builder: 'Depends on implementation', custom: 'Greater control' },
  { factor: 'Content Editing', builder: 'Easy visual editing', custom: 'Gutenberg/custom editing' },
  { factor: 'Plugin Dependency', builder: 'Can be higher', custom: 'Can be lower' },
  { factor: 'Best For', builder: 'Smaller sites and businesses needing easy editing', custom: 'Brands needing custom structure and greater control' },
  { factor: 'Custom Functionality', builder: 'Possible within limits', custom: 'Greater flexibility' },
]

export default function BuilderVsCustom() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Page Builder vs Custom WordPress Theme.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Both approaches can work well. The right choice depends on your budget, design requirements, editing workflow, performance needs, and future plans.
          </p>
        </div>

        {/* Architecture Comparison Table Container - §6 Modality G */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="overflow-x-auto scrollbar-none">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#18181B]/50">
                  <th className="p-4 md:p-5 font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold w-1/3">
                    Factor
                  </th>
                  <th className="p-4 md:p-5 font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold w-1/3">
                    Page Builder
                  </th>
                  <th className="p-4 md:p-5 font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold w-1/3 bg-purple-600/[0.04]">
                    Custom WordPress Theme
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs md:text-sm">
                {comparisonData.map((row, i) => (
                  <tr key={i} className="hover:bg-[#18181B]/60 transition-colors duration-200">
                    <td className="p-4 md:p-5 font-medium text-white">
                      {row.factor}
                    </td>
                    <td className="p-4 md:p-5 text-zinc-300">
                      {row.builder}
                    </td>
                    <td className="p-4 md:p-5 text-white font-medium bg-purple-600/[0.04]">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
