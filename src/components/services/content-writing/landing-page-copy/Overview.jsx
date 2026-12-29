'use client'

import React from 'react'
import { Target, Check } from 'lucide-react'

const focusAreas = [
  'A clear offer and value proposition',
  'Audience-specific messaging',
  'One primary conversion goal',
  'Strong headline and hero copy',
  'Benefit-led sections',
  'Relevant proof and trust signals',
  'Objection handling',
  'Clear calls to action',
  'Message match with the traffic source',
  'Mobile-friendly content structure',
  'SEO-aware recommendations where relevant',
  'Test-ready copy variations when required',
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Landing Page Copy Built Around One Primary Conversion Goal
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A landing page should have a clear reason for existing.
              </p>
              <p>
                That reason might be a form submission, purchase, booking, registration, demo request, free trial, phone call, or another defined action. The copy should support that action from the first headline to the final CTA.
              </p>
              <p className="text-zinc-300">
                The goal is not to make the page sound persuasive for its own sake. The goal is to help the right visitor understand the offer, trust it, and know what to do next.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Target className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">12 Focus Areas</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Our landing page copywriting focuses on:
              </h3>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-6">
                {focusAreas.map((item) => (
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
