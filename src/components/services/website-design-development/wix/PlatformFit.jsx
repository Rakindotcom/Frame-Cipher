'use client'

import React from 'react'
import { Check, ArrowRight } from 'lucide-react'

const wixGoodFitPoints = [
  'You need a professional website without managing a complex technical stack',
  'Your team wants to edit content easily',
  'You need a relatively fast website launch',
  'Your site needs business features such as forms, bookings, CMS, or ecommerce',
  'You want design flexibility without managing separate hosting infrastructure',
  'Your website does not require highly specialized backend architecture',
]

const anotherPlatformBetterPoints = [
  'The project depends on highly specialized backend functionality',
  'The ecommerce operation has unusually complex requirements',
  'The website needs a highly customized application architecture',
  'Your team needs platform capabilities that Wix does not support',
  'Long-term technical requirements make another ecosystem a better fit',
]

export default function PlatformFit() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Is Wix the Right Platform for Your Business.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Platform selection should be driven by business logic, editorial velocity, and infrastructure constraints, not platform loyalty. Wix can be an excellent fit for many businesses, but choosing a website platform should start with requirements rather than trends. We recommend Wix when its editing experience, built-in features, development options, and long-term flexibility match what your business actually needs.
          </p>
        </div>

        {/* Two Comparison Columns */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* GOOD FIT */}
          <div className="relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Recommended For
              </span>
              <h3 className="mt-3 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                Wix Can Be a Good Fit When:
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm sm:text-base font-normal text-zinc-300">
                {wixGoodFitPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ANOTHER PLATFORM */}
          <div className="relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Alternative Architecture
              </span>
              <h3 className="mt-3 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                Another Platform May Be Better When:
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm sm:text-base font-normal text-zinc-300">
                {anotherPlatformBetterPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* OUR ADVISORY STANDARD */}
        <div className="relative overflow-hidden mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Our Advisory Standard
          </span>
          <h3 className="mt-2 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
            Our Approach
          </h3>
          <p className="mt-4 text-base md:text-lg font-normal leading-relaxed text-zinc-300">
            We do not recommend Wix simply because Wix is what you asked for. We first review the business model, content structure, integrations, functionality, SEO requirements, ecommerce needs, and future plans. Then we recommend the platform that makes the most practical sense for the project.
          </p>
        </div>
      </div>
    </section>
  )
}
