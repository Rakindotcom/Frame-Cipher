'use client'

import React from 'react'
import {
  FileCheck,
  Navigation,
  ShieldCheck,
  Code,
  UserCheck,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const criteria = [
  {
    title: 'Original, Useful Content',
    icon: FileCheck,
    body: 'Google says sites applying for AdSense should have high-quality, original content that provides value to visitors. It also warns against sites with insufficient content, mostly visual pages, unfinished sections, or little original value. We review whether your pages offer genuine information, useful context, complete explanations, and enough substance for visitors to understand the topic. We do not rely on a fixed article count because Google does not publish one universal number of posts required for approval.',
    speed: 'Editorial',
    tag: 'E-E-A-T',
    score: 'Topical',
  },
  {
    title: 'Clear Navigation & User Experience',
    icon: Navigation,
    body: 'Your visitors should be able to move through the site easily and find the information they are looking for. Google identifies navigation problems as a reason an AdSense application may not be approved. Issues can include broken links, restricted pages, excessive pop-ups, redirects, unfinished pages, and unclear site organization. We review menus, internal links, page hierarchy, usability, mobile presentation, and other structural issues that can make a site difficult to use.',
    speed: 'UX Audit',
    tag: 'Hierarchy',
    score: 'Crawlable',
  },
  {
    title: 'AdSense Policy Compliance',
    icon: ShieldCheck,
    body: 'Your website must comply with Google’s AdSense and publisher policies before you apply. Google can update these policies, so we review your site against the requirements that apply at the time of your engagement. We look for prohibited or restricted content, problematic implementations, misleading elements, and other policy risks that could affect your application.',
    speed: 'Policy',
    tag: 'Publisher',
    score: 'Zero Risk',
  },
  {
    title: 'Site Ownership & Technical Access',
    icon: Code,
    body: 'Google requires applicants to have access to the site’s HTML source code so AdSense can be connected and reviewed properly. We check whether your website is technically prepared for AdSense connection, including access, live pages, site configuration, and the basic setup needed to place and verify AdSense code.',
    speed: 'HTML Access',
    tag: 'AdSense Tag',
    score: 'Live Tag',
  },
  {
    title: 'Publisher Eligibility',
    icon: UserCheck,
    body: 'Google’s current eligibility guidance states that applicants need their own content, must comply with AdSense policies, and must be at least 18 years old. Additional account and product requirements can also apply depending on how AdSense is being used. We review the eligibility factors that are relevant to your website and explain any issue that should be addressed before you submit.',
    speed: 'Eligibility',
    tag: 'Account',
    score: 'Compliant',
  },
]

export default function ReadinessCheck() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Is Your Website Ready for Google AdSense?
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Google evaluates sites on content, navigation, policy compliance, technical setup, and
            eligibility before deciding on an application.
          </p>
        </div>

        {/* 5 Criteria Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {criteria.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Criteria 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
