'use client'

import React from 'react'
import { Check, Target } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const keyElements = [
  'Ideal customer profiles',
  'Buying committees',
  'Target accounts',
  'Professional audience signals',
  'B2B offers and content',
  'Lead qualification',
  'CRM and conversion data',
  'Sales feedback',
  'Pipeline outcomes',
]

const supportedOutcomes = [
  'Qualified B2B leads',
  'Demo requests',
  'Consultation bookings',
  'Enterprise enquiries',
  'Webinar registrations',
  'Content downloads',
  'Website conversions',
  'Account engagement',
  'Sales opportunities',
]

const pillars = [
  'ICP-driven targeting',
  'B2B creative',
  'Qualified-lead measurement',
  'Pipeline-focused optimization',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            LinkedIn Ads Built for B2B Demand, Qualified Leads &amp; Pipeline Growth.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            LinkedIn advertising is particularly useful when your target audience can be defined by professional characteristics such as company, industry, job function, seniority, skills, or other professional attributes.
          </p>
        </div>

        {/* 2-Column Split: Editorial Narrative vs. Campaign Foundation Ledger */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start pb-14 border-b border-white/[0.08]">
          {/* Left Column: Analytical Copy */}
          <div className="space-y-6 text-base sm:text-lg font-normal leading-relaxed text-zinc-300 lg:col-span-7">
            <p>
              But precise targeting alone does not create a strong B2B campaign. The campaign also needs a clear offer, credible messaging, appropriate creative, reliable conversion tracking, and a process for determining whether leads actually fit your sales pipeline.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              LinkedIn&rsquo;s current audience system includes AI-powered options such as Audience Expansion, Auto-Targeting, Buyer Groups, and Predictive Audiences. These can help advertisers expand or refine professional audiences while still working from business-specific signals.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              That means modern LinkedIn Ads management is not simply about selecting hundreds of job titles. It is about giving the platform useful signals while maintaining a clear understanding of who the business actually wants to reach.
            </p>

            {/* Pillar Checklist */}
            <ul className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pillars.map((pillar, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                >
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Architectural Surface Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:col-span-5 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <Target className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                09 Foundations
              </span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              We Build Campaigns Around:
            </h3>
            <ul className="divide-y divide-white/[0.06]">
              {keyElements.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0 text-sm text-zinc-200"
                >
                  <span className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Get a Free Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>

        {/* Supported Commercial Outcomes Card */}
        <div className="pt-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
              <h3 className="font-heading text-lg sm:text-xl font-medium text-white">
                Depending on the business, the primary goal may be:
              </h3>
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider whitespace-nowrap">
                Objective-First Setup
              </span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3.5">
              {supportedOutcomes.map((item, index) => (
                <li key={index} className="flex items-center gap-2.5 text-sm font-medium text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
