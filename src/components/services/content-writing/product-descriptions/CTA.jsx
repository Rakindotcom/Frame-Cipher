'use client'

import React from 'react'
import {
  MessageSquare,
  Search,
  Layout,
  PenTool,
  ShieldCheck,
  Send,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const stepIcons = [
  MessageSquare,
  Search,
  Layout,
  PenTool,
  ShieldCheck,
  Send,
]

const onboardingSteps = [
  {
    step: '01',
    title: 'Catalog & SKU Discovery',
    timeline: 'Within 24 Hours',
    desc: 'Share your product count, selling platforms (Shopify, WooCommerce, Amazon, Daraz), and goals.',
  },
  {
    step: '02',
    title: 'Product & Buyer Audit',
    timeline: 'Day 2',
    desc: 'Review product specs, manufacturer sheets, buyer questions, and priority SKUs.',
  },
  {
    step: '03',
    title: 'Copy Structure & Guidelines',
    timeline: 'Day 2–3',
    desc: 'Define brand voice, feature-to-benefit format, bullet structure, and variant rules.',
  },
  {
    step: '04',
    title: 'Drafting & SEO Integration',
    timeline: 'Batch Production',
    desc: 'Original, buyer-focused titles, descriptions, bullets, and metadata formatted per platform.',
  },
  {
    step: '05',
    title: 'Quality Check & Revisions',
    timeline: 'Pre-Delivery',
    desc: 'Verify accuracy, readability, originality, and incorporate your included revision feedback.',
  },
  {
    step: '06',
    title: 'Delivery & Catalog Support',
    timeline: 'Ongoing Option',
    desc: 'Publish-ready files delivered on schedule, with optional ongoing support for new launches.',
  },
]

export default function CTA() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Onboarding Roadmap */}
        <div className="mb-16">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              What happens next after you reach out
            </h2>
            <p className="mt-3 text-sm sm:text-base font-normal text-zinc-300">
              A clear 6-step ecommerce copywriting path from catalog discovery to original, platform-ready product descriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {onboardingSteps.map((step, index) => {
              const IconComponent = stepIcons[index] || MessageSquare
              return (
                <article
                  key={step.step}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.2] hover:bg-[#151518] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <IconComponent
                        className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">{step.timeline}</p>

                    <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.desc}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Master Conversion Banner (HomeCTA Pattern) */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-frame-accent/60 before:to-transparent">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
              Ready to Improve Your
              <br className="hidden sm:inline" /> Product Catalog?
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <div className="max-w-2xl space-y-3 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              <p>
                Better product copy starts with understanding what shoppers need to know before they buy.
              </p>
              <p className="text-zinc-300">
                Tell us how many products you have, where you sell them, and what needs to improve. We will review the scope and recommend a practical product-copywriting approach.
              </p>
            </div>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                Get a Free Quote
              </PosterButton>
              <PosterButton href="/contact" variant="outline" className="w-full justify-center">
                Request a Product Copy Sample
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
