import React from 'react'
import { Check, ShieldCheck } from 'lucide-react'

const bangladeshPoints = [
  'Local payment integrations (bKash & Nagad) for eligible commerce platforms',
  'Bangla-English dual content and language requirements',
  'Mobile-first performance and responsive data considerations',
  'Local business location mapping and domestic workflow alignment',
]

const internationalPoints = [
  'Target market, regional localization, and international currency expectations',
  'Platform requirements per market (Shopify, Webflow, Magento, or custom Next.js)',
  'Global performance optimization, CDNs, and international SEO structure',
  'Streamlined cross-border workflows and customer conversion pathways',
]

export default function Markets() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Website Development for Bangladesh and Worldwide.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            Frame Cipher works with businesses in Dhaka and across Bangladesh, as well as clients worldwide. We build websites for startups, small businesses, eCommerce brands, and established companies.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 2-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bangladesh Market Card */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-5">
                <span className="font-mono text-xs text-purple-600 font-semibold tabular-nums">
                  MARKET 01 &middot; DOMESTIC
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  Bangladesh
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Tailored for Domestic Growth
              </h3>

              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                For Bangladesh-based businesses, we can consider local payment options, Bangla-English content requirements, and relevant business workflows where needed.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                {bangladeshPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-400">
              Headquartered in Dhaka · Serving clients nationwide
            </div>
          </article>

          {/* International Market Card */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-5">
                <span className="font-mono text-xs text-purple-600 font-semibold tabular-nums">
                  MARKET 02 &middot; INTERNATIONAL
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  Global
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Global Client Reach
              </h3>

              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                For international projects, we consider the target market, platform requirements, and business goals. Our website development services are available for clients in Bangladesh, the UAE, the US, the UK, Australia, Canada, and other markets.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                {internationalPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-400">
              Serving businesses across US, UK, Australia, Canada &amp; UAE
            </div>
          </article>
        </div>

        {/* Website Warranty and Ongoing Support Architectural Card */}
        <div className="relative overflow-hidden mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="h-5 w-5 text-purple-600" />
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Quality Assurance Guarantee
            </span>
          </div>

          <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Website Warranty and Ongoing Support
          </h3>

          <div className="mt-4 grid gap-6 md:grid-cols-2 text-sm font-normal leading-relaxed text-zinc-300">
            <p>
              We review design and development milestones with you before moving to the next stage. This helps keep the project aligned with your expectations and reduces surprises at launch. After launch, we can provide guidance on maintenance, updates, and future improvements.
            </p>
            <p>
              Every production build includes warranty coverage against software bugs, broken responsive breakpoints, and script errors for an agreed initial warranty window post-launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
