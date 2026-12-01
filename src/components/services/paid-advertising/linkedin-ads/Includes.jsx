'use client'

import React from 'react'
import { Check, Users, Target, Sparkles, FileText, Activity, TrendingUp, Sliders, Layout, BarChart3 } from 'lucide-react'

const serviceIcons = [Users, Target, Sparkles, FileText, Activity, TrendingUp, Sliders, Layout, BarChart3]

const services = [
  {
    title: 'ICP, Buying Committee & Audience Strategy',
    body: [
      'We start with the customer you actually want to acquire.',
      "Where appropriate, we evaluate LinkedIn's Auto-Targeting, Buyer Groups, Predictive Audiences, Audience Expansion, Matched Audiences, and other available audience tools.",
    ],
    bullets: [
      'Ideal customer profile',
      'Target industries',
      'Company size',
      'Job functions',
      'Seniority',
      'Geographic markets',
      'Buying-committee roles',
      'Named target accounts',
      'Existing customer segments',
      'Prospect lists',
      'Website audiences',
      'First-party customer data',
    ],
  },
  {
    title: 'Campaign Strategy & Objective Selection',
    body: [
      'A B2B campaign needs a clear job. We choose the campaign objective, audience, format, offer, and conversion path around that goal.',
    ],
    bullets: [
      'Building awareness in a target market',
      'Generating website engagement',
      'Promoting thought leadership',
      'Collecting leads',
      'Driving qualified leads',
      'Supporting account-based campaigns',
      'Creating sales opportunities',
    ],
  },
  {
    title: 'B2B Creative & Messaging Strategy',
    body: [
      'Professional audiences still need a compelling reason to stop, read, and act.',
    ],
    bullets: [
      'Business problems',
      'Commercial outcomes',
      'Industry challenges',
      'Product differentiation',
      'Research and insights',
      'Case studies',
      'Proof',
      'Product demonstrations',
      'Thought leadership',
      'Clear next steps',
    ],
    bullets2Label: 'Creative testing can compare',
    bullets2: [
      'Problem-led messaging',
      'Outcome-led messaging',
      'Educational content',
      'Proof-led messaging',
      'Industry-specific messaging',
      'Different offers',
      'Different CTAs',
      'Different formats',
    ],
  },
  {
    title: 'Lead Gen Forms & Qualification',
    body: [
      'Lead generation needs to balance conversion simplicity with lead quality.',
    ],
    bullets: [
      'Form headline',
      'Offer',
      'Description',
      'Fields',
      'Qualification questions',
      'Privacy requirements',
      'Confirmation message',
      'Follow-up process',
      'Lead routing',
      'CRM handoff',
    ],
  },
  {
    title: 'Insight Tag, Conversions API & CRM Measurement',
    body: [
      'The first lead is often only the beginning of a B2B sales process.',
    ],
    bullets: [
      'LinkedIn Insight Tag',
      'Website conversion tracking',
      'Conversions API',
      'CRM-connected conversion data',
      'Qualified-lead measurement',
      'Offline conversion data',
      'UTM tracking',
      'Conversion values',
      'Lead-source attribution',
    ],
  },
  {
    title: 'Qualified Lead & Pipeline Optimization',
    body: [
      'For B2B advertising, the cheapest lead is not necessarily the most valuable lead.',
    ],
    bullets: [
      'Lead-to-qualified-lead rate',
      'Sales acceptance',
      'Qualified opportunities',
      'Cost per qualified lead',
      'Opportunity creation',
      'Pipeline contribution',
      'Revenue where measurable',
      'Customer progression',
    ],
  },
  {
    title: 'Campaign, Budget & Bid Optimization',
    body: [
      'We continuously review how budget is distributed across the aspects that drive performance.',
    ],
    bullets: [
      'Audiences',
      'Campaign objectives',
      'Formats',
      'Target accounts',
      'Markets',
      'Retargeting audiences',
      'Creative variations',
    ],
    bullets2Label: 'Optimization may include',
    bullets2: [
      'Budget reallocation',
      'Audience refinement',
      'Campaign consolidation',
      'Creative rotation',
      'Bid and delivery adjustments',
      'Offer testing',
      'Geographic refinement',
      'Retargeting expansion',
      'Scaling campaigns that generate qualified outcomes',
    ],
  },
  {
    title: 'Landing Page & Funnel Alignment',
    body: [
      'A strong LinkedIn ad can still underperform when the post-click experience does not support the promise made in the ad.',
    ],
    bullets: [
      'Offer clarity',
      'Landing-page relevance',
      'Business credibility',
      'Proof and trust signals',
      'Form friction',
      'Mobile experience',
      'Call-to-action clarity',
      'Demo or consultation flow',
      'Thank-you experience',
      'CRM handoff',
    ],
  },
  {
    title: 'Sales-Aligned Reporting & Attribution',
    body: [
      'B2B advertising should be measured against the sales process wherever the available data allows.',
    ],
    bullets: [
      'Spend',
      'Impressions',
      'Reach',
      'Clicks',
      'Engagement',
      'Leads',
      'Cost per lead',
      'Qualified leads',
      'Cost per qualified lead',
      'Conversion rate',
      'Opportunities',
      'Pipeline value where measurable',
      'Revenue where measurable',
      'Audience performance',
      'Creative performance',
      'Market performance',
      'Key changes',
      'Next actions',
    ],
  },
]

export default function Includes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our LinkedIn Ads Management Service Includes.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            LinkedIn Ads management covers ICP research, professional audience targeting, creative, Lead Gen Forms, conversion tracking, CRM measurement, and sales-aligned reporting. Each part is managed as one connected process.
          </p>
        </div>

        {/* 3-Column Modality B Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length]
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="space-y-2 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {item.bullets?.length > 0 && (
                    <div className="pt-2">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3">
                        {item.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                            <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.bullets2?.length > 0 && (
                    <div className="pt-2 border-t border-white/[0.06]">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block mb-2 font-semibold">
                        {item.bullets2Label}
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                        {item.bullets2.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                            <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
