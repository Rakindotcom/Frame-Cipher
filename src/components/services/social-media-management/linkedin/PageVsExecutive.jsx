'use client'

import React from 'react'
import { Building2, UserCheck, GitMerge, Check } from 'lucide-react'

const companyPagePoints = [
  'Corporate credibility',
  'Business information',
  'Company updates',
  'Products and services',
  'Industry content',
  'Employer branding',
  'Recruitment communication',
  'Customer-facing information',
  'Company announcements',
  'Professional community building',
]

const executiveProfilePoints = [
  'Thought leadership',
  'Industry commentary',
  'Founder storytelling',
  'Professional experience',
  'Expertise sharing',
  'Relationship building',
  'Personal credibility',
  'Executive visibility',
  'Professional networking',
]

export default function PageVsExecutive() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Company Pages and Executive Profiles Play Different Roles
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A company page and an executive profile can support the same business strategy without serving the same communication purpose.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            The company page represents the organization. The executive profile represents the person, expertise, experience, and perspective behind the organization. The strongest strategy depends on coordinating those roles rather than treating them as interchangeable.
          </p>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Company Page */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Building2
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Company Page: Credibility &amp; Corporate Presence
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Your Company Page provides an official destination for your organization on LinkedIn. It can support:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {companyPagePoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                LinkedIn also recommends maintaining complete Page information, publishing regularly, engaging with the community, and using employee participation to expand reach.
              </p>
            </div>
          </article>

          {/* Executive Profile */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <UserCheck
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Executive Profile: Expertise &amp; Personal Authority
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                An executive profile provides a more personal space for professional expertise and perspective. It can support:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {executiveProfilePoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                Executive content works best when it reflects the person&apos;s actual knowledge, experience, and point of view.
              </p>
            </div>
          </article>
        </div>

        {/* Connecting Both Into One Strategy */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <GitMerge className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
          </div>

          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            Connecting Both Into One Strategy
          </h3>
          <p className="mt-3 max-w-3xl text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Your company page and executive profiles should not publish identical content all the time. Instead, we can coordinate them around shared business themes. For example:
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.06] bg-[#18181B] p-5">
              <h4 className="font-heading text-base font-medium text-white">Company Page</h4>
              <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">
                Company announcement, research, case study, service insight, or business update.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#18181B] p-5">
              <h4 className="font-heading text-base font-medium text-white">Executive Profile</h4>
              <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">
                Personal perspective, lesson, experience, analysis, or industry viewpoint connected to the same broader subject.
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm font-normal leading-relaxed text-zinc-300">
            This creates a connected LinkedIn presence without turning every executive profile into another copy of the company page.
          </p>
        </div>
      </div>
    </section>
  )
}
