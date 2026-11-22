'use client'

import React from 'react'

const comparisonData = [
  {
    requirement: 'Custom application logic',
    nextjs: 'Strong fit',
    wordpress: 'Possible with development',
    platforms: 'More limited for complex logic',
    highlight: 'nextjs',
  },
  {
    requirement: 'Content-driven websites',
    nextjs: 'Strong',
    wordpress: 'Strong',
    platforms: 'Strong for many use cases',
  },
  {
    requirement: 'Visual editing',
    nextjs: 'Depends on CMS setup',
    wordpress: 'Strong with the right setup',
    platforms: 'Strong',
  },
  {
    requirement: 'Complex integrations',
    nextjs: 'Strong',
    wordpress: 'Strong with development',
    platforms: 'Depends on available integrations',
    highlight: 'nextjs',
  },
  {
    requirement: 'SaaS / dashboards',
    nextjs: 'Strong fit',
    wordpress: 'Possible with additional architecture',
    platforms: 'Usually less suitable',
    highlight: 'nextjs',
  },
  {
    requirement: 'Headless architecture',
    nextjs: 'Strong fit',
    wordpress: 'Strong option',
    platforms: 'Depends on platform',
    highlight: 'nextjs',
  },
  {
    requirement: 'Technical flexibility',
    nextjs: 'High',
    wordpress: 'High with development',
    platforms: 'Varies by platform',
    highlight: 'nextjs',
  },
  {
    requirement: 'Platform maintenance',
    nextjs: 'More development responsibility',
    wordpress: 'More ongoing management',
    platforms: 'Lower for many hosted solutions',
  },
  {
    requirement: 'Best fit',
    nextjs: 'Custom websites, applications, SaaS, portals, advanced systems',
    wordpress: 'Content-driven and extensible CMS websites',
    platforms: 'Businesses prioritizing managed editing and faster implementation',
  },
]

export default function Comparison() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js vs WordPress, Webflow &amp; Other Platforms.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The right technology depends on what your website or application needs to accomplish.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="overflow-x-auto scrollbar-none">
            <table className="w-full min-w-[720px] text-left">
              <thead className="border-b border-white/[0.08] bg-[#18181B]/50">
                <tr>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">Requirement</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-white bg-purple-600/[0.06]">Next.js</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">WordPress</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">Webflow / Hosted Platforms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm sm:text-base font-normal">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="transition-colors duration-200 hover:bg-[#18181B]/60">
                    <td className="p-5 font-medium text-white">{row.requirement}</td>
                    <td className="p-5 font-medium text-white bg-purple-600/[0.04]">
                      {row.nextjs}
                    </td>
                    <td className="p-5 text-zinc-300">{row.wordpress}</td>
                    <td className="p-5 text-zinc-300">{row.platforms}</td>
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
