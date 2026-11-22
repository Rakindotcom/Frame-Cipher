'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'

export default function CTA() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-12 md:p-16 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          {/* Heading with Oversized Arrow */}
          <div className="flex items-baseline justify-between gap-6 border-b border-white/[0.08] pb-10">
            <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.92] tracking-[-0.03em] text-white">
              Start Your Custom / Next.js Project.
            </h2>
            <span
              className="hidden lg:block select-none font-mono text-7xl xl:text-8xl font-light text-white/20 shrink-0 transition-[transform,color] duration-200 group-hover:translate-x-3 group-hover:text-white/40"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </div>

          {/* Bottom Split: Running Description & Actions Stack */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-2xl">
                Have a custom website, SaaS product, dashboard, customer portal, ecommerce experience, or business application in mind? Tell us about your business, users, required functionality, existing systems, integrations, and development goals. We&apos;ll assess the requirements and recommend whether Next.js and custom development are the right approach for your project.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
              <PosterButton href="/contact" className="w-full">
                Start Your Custom / Next.js Project
              </PosterButton>
              <PosterButton href="/contact" variant="outline" className="w-full">
                Talk to Our Development Team
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
