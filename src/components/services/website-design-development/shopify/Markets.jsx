'use client'

import React from 'react'
import { Check, MapPin, Globe } from 'lucide-react'

const bangladeshShopifyPoints = [
  'Local payment-provider availability',
  'Mobile-first shopping behavior',
  'Local shipping and fulfillment requirements',
  'Bangla-English content where relevant',
]

const internationalShopifyPoints = [
  'Store structure per market and segment',
  'Currencies, languages, and localized domains',
  'Content and integrations matched to each country',
  'International reach across the US, UK, Australia, Canada & UAE',
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Shopify Development for Bangladesh &amp; Global Businesses.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Framecipher is based in Dhaka, Bangladesh, and builds Shopify stores for businesses across Bangladesh as well as international markets.
          </p>
        </div>

        {/* 2-Column Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Domestic Merchant Focus */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between gap-4">
                <MapPin className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  01
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                For Bangladesh-Based Merchants
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                For Bangladesh-based merchants, we consider local payment-provider availability, mobile-first shopping behavior, local shipping and fulfillment requirements, and Bangla-English content where relevant:
              </p>
              <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                {bangladeshShopifyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-white/[0.08] pt-4 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              Shopify&apos;s payment-provider availability varies by merchant location. Shopify Payments is currently available only in Shopify&apos;s listed supported countries, and Bangladesh is not currently listed among those supported locations. Businesses in unsupported countries need to use an available third-party payment provider. For Bangladesh-based businesses, we evaluate currently available third-party payment options and configure the appropriate provider or integration based on the merchant&apos;s location, customers, and business requirements.
            </div>
          </div>

          {/* Worldwide Reach */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between gap-4">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  02
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                For International Businesses
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                For international businesses, we adapt the store structure, markets, currencies, languages, domains, content, and integrations around the countries and customer segments being served:
              </p>
              <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                {internationalShopifyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-white/[0.08] pt-4 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              We plan international expansion around the actual countries and customer segments you serve rather than creating duplicate storefronts without a clear operational reason.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
