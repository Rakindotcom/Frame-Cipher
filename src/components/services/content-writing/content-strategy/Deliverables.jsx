'use client'

import React from 'react'
import {
  Search,
  Users,
  GitCompare,
  Network,
  ListOrdered,
  FileText,
  Calendar,
  BarChart3,
} from 'lucide-react'

const deliverables = [
  {
    num: '01',
    icon: Search,
    title: 'Content Audit & Opportunity Map',
    description:
      'A structured assessment of your existing content, performance, gaps, overlaps, and improvement opportunities.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Audience & Intent Framework',
    description:
      'Audience segments, buyer needs, search intent, questions, objections, and journey-stage requirements.',
  },
  {
    num: '03',
    icon: GitCompare,
    title: 'Competitive Content Gap Analysis',
    description:
      'A view of important topics, formats, and opportunities across your competitive content environment.',
  },
  {
    num: '04',
    icon: Network,
    title: 'Topic Cluster & Internal Linking Map',
    description:
      'Pillar topics, supporting clusters, page relationships, and internal-linking opportunities.',
  },
  {
    num: '05',
    icon: ListOrdered,
    title: 'Priority Content Roadmap',
    description:
      'A ranked production and optimization plan showing what should happen first.',
  },
  {
    num: '06',
    icon: FileText,
    title: 'Production-Ready Content Briefs',
    description:
      'Clear instructions for priority content so writers and subject-matter experts can execute the strategy consistently.',
  },
  {
    num: '07',
    icon: Calendar,
    title: 'Editorial Calendar',
    description:
      'A realistic publishing schedule based on priorities, capacity, campaigns, and content requirements.',
  },
  {
    num: '08',
    icon: BarChart3,
    title: 'Measurement Framework',
    description:
      'Relevant KPIs and review points that help determine whether the strategy is working and where it should change.',
  },
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What You Receive From Framecipher
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The exact deliverables depend on your business, content library, market, and
            strategy scope. A typical engagement can include:
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {deliverables.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
