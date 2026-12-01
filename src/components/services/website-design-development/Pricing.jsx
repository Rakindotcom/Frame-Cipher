import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const packages = [
  {
    name: 'Landing Page',
    tier: 'TIER 01',
    price: '৳20,000 to ৳40,000',
    description: 'Single-offer campaign page with focused copy and core lead capture.',
    timeline: '1 to 2 weeks',
    featured: false,
    features: [
      'Campaign strategy & goal definition',
      'Conversion-focused copy & design',
      'Mobile-first responsive build',
      'Lead capture form setup',
      'Analytics & conversion tracking',
      'Launch support',
    ],
  },
  {
    name: 'Business Website',
    tier: 'TIER 02',
    price: '৳50,000 to ৳100,000',
    description: 'Multi-page conversion website with CMS, lead forms, and buyer journey mapping.',
    timeline: '3 to 5 weeks',
    featured: true,
    features: [
      'Buyer-journey site architecture',
      'Custom UI/UX design',
      'CMS-backed page structure',
      'Lead capture & routing forms',
      'On-page SEO foundation',
      'Analytics setup',
      'Revision cycles',
    ],
  },
  {
    name: 'eCommerce Website',
    tier: 'TIER 03',
    price: '৳80,000 to ৳180,000+',
    description: 'Online store with bKash/Nagad/Cards checkout, inventory, and logistics.',
    timeline: '6 to 10 weeks',
    featured: false,
    features: [
      'Store architecture & catalog setup',
      'Product & UI/UX design',
      'bKash / Nagad checkout integration',
      'International payment gateway',
      'Inventory & order management',
      'Shipping & logistics integration',
      'SEO & product schema setup',
      'Launch support',
    ],
  },
  {
    name: 'Website Redesign',
    tier: 'TIER 04',
    price: '৳45,000 to ৳100,000+',
    description: 'Rebuilding underperforming sites while preserving valuable SEO rankings.',
    timeline: '4 to 8 weeks',
    featured: false,
    features: [
      'Technical & UX audit',
      'SEO-preserving URL / redirect plan',
      'Visual redesign & responsive rebuild',
      'Content migration',
      'Performance optimization',
      'Testing & launch support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-20 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Website Development Pricing.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            Website design and development pricing depends on the platform, page count, custom functionality required, and whether you need ongoing maintenance included.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 4-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className={`group relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all duration-300 overflow-hidden ${
                pkg.featured
                  ? 'border-purple-600/60 bg-[#121214] shadow-[0_10px_35px_rgba(147,51,234,0.15)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100'
              }`}
            >
              <div>
                {/* Plan Tier Badge & Timeline */}
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-5">
                  <span className="font-mono text-xs text-purple-600 font-semibold tabular-nums">
                    {pkg.tier}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {pkg.timeline}
                  </span>
                </div>

                {/* Plan Name */}
                <h3 className="font-heading text-xl font-semibold text-white tracking-tight">
                  {pkg.name}
                </h3>

                {/* Price Display with Tabular Nums */}
                <p className="mt-3 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white tabular-nums">
                  {pkg.price}
                </p>

                {/* Description */}
                <p className="mt-2 text-xs font-normal leading-relaxed text-zinc-400">
                  {pkg.description}
                </p>

                {/* Key Deliverables Checklist with Canonical Emerald Checkmark (Directive 10) */}
                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-400 block mb-3 font-semibold">
                    Key Deliverables
                  </span>
                  <ul className="space-y-3">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs font-normal text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Symmetrical CTA Button in Card Footer */}
              <div className="mt-8 border-t border-white/[0.06] pt-6">
                <PosterButton
                  href="/contact"
                  variant={pkg.featured ? 'accent' : 'outline'}
                  className="w-full text-center"
                >
                  Request Quote
                </PosterButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
