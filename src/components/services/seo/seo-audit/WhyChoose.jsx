'use client'

import React from 'react'
import { UserCheck, Users, Unlock, Globe2, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    title: 'Human Analysis, Not Automated Exports',
    icon: UserCheck,
    tag: 'Verified Manual Review',
    body: 'SEO tools are useful for collecting data. They cannot understand your entire business context or automatically determine which technical warnings matter most. Framecipher combines automated analysis with manual review so important findings are interpreted before they become recommendations.',
  },
  {
    title: 'One In-House SEO + Content + Development Team',
    icon: Users,
    tag: 'Full-Stack Execution',
    body: 'Many SEO findings require more than an SEO specialist. A technical issue may need development. A content problem may require rewriting. An architecture problem may involve both SEO and development. Framecipher brings SEO, content, and development into one workflow so recommendations remain aligned with implementation.',
  },
  {
    title: 'Standalone Audit With No Lock-In',
    icon: Unlock,
    tag: 'Zero Contract Lock-In',
    body: 'You do not need to commit to an ongoing SEO contract to use the audit. We provide the audit as a standalone deliverable that your internal team or another implementation partner can use. You can also continue with Framecipher when you need help executing the roadmap.',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe2,
    tag: 'Dhaka + Global Reach',
    body: 'Framecipher is based in Dhaka and works with businesses in Bangladesh and international markets. We audit websites targeting local customers, multiple countries, multilingual audiences, ecommerce buyers, B2B decision-makers, and global search audiences. The scope is adapted to your market rather than a generic checklist.',
  },
]

export default function WhyChoose() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why Choose Framecipher for SEO Audits.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Many SEO findings require more than an automated crawler export. Framecipher combines deep technical engineering, editorial judgment, and empirical data.
          </p>
        </div>

        {/* 4 Reasons Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Advantage 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-purple-600" />
                    <span>{item.tag}</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">Verified</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
