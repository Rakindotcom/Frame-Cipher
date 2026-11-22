'use client'

import React from 'react'
import {
  Users,
  Sparkles,
  ShieldCheck,
  Globe,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const reasons = [
  {
    code: 'SYS_01',
    tag: 'In-House',
    icon: Users,
    title: 'One In-House Team',
    body: 'Strategy, outreach, content creation, SEO analysis, and reporting are handled entirely within one cohesive team. The people planning outreach understand your technical website structure, priority content assets, and wider SEO roadmap, eliminating outsourced agency disconnects.',
  },
  {
    code: 'SYS_02',
    tag: 'Relevance',
    icon: Sparkles,
    title: 'Manual, Relevance-First Outreach',
    body: 'We never judge a prospect solely by third-party DA or DR metric scores. We rigorously evaluate the real publication context, editorial standards, readership relevance, and commercial fit before investing outreach effort.',
  },
  {
    code: 'SYS_03',
    tag: 'Transparent',
    icon: ShieldCheck,
    title: 'Transparent Publisher & Placement Review',
    body: 'You maintain full visibility into campaign activity: target publisher lists, outreach communication status, approved opportunities, verified live placements, exact target destination URLs, and ongoing backlink health monitoring.',
  },
  {
    code: 'SYS_04',
    tag: 'Global Reach',
    icon: Globe,
    title: 'Bangladesh & International Experience',
    body: 'Based in Dhaka, we run tailored campaigns across domestic Bangladeshi publications as well as competitive international media ecosystems in the US, UK, Australia, Canada, and UAE, avoiding single-market assumptions.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header - Pure Unobstructed Heading */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for{' '}
            <span className="text-purple-600">Off-Page SEO.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Link building works best when relevance and editorial quality come before volume. The way a campaign is run decides whether the authority it builds lasts.
          </p>
        </div>

        {/* 4 Reasons Grid - Nuxt Module Modality B Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.code}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors hover:border-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {reason.code}
                    </span>
                    <Icon className="h-7 w-7 text-purple-600 strokeWidth={1.75} transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {reason.body}
                  </p>
                </div>

                {/* Telemetry Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] font-mono text-zinc-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Download className="h-3 w-3 text-purple-400/80" /> 100%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-purple-400/80" /> {reason.tag}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Activity className="h-3 w-3 text-purple-400/80" /> Active
                    </span>
                  </div>
                  <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-zinc-400">&gt;_</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
