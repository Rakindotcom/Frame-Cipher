'use client'

import React from 'react'
import {
  FileCode,
  ShoppingBag,
  Store,
  LayoutGrid,
  Layers,
  Boxes,
  Code,
  Server,
} from 'lucide-react'

const platforms = [
  {
    icon: FileCode,
    title: 'WordPress Maintenance',
    description: 'WordPress maintenance can include core, plugin, and theme updates, security checks, malware monitoring, backup verification, performance reviews, and compatibility checks.',
  },
  {
    icon: ShoppingBag,
    title: 'WooCommerce Maintenance',
    description: 'WooCommerce stores need additional attention around products, checkout, payments, orders, inventory, shipping, and connected plugins or services.',
  },
  {
    icon: Store,
    title: 'Shopify Maintenance',
    description: 'Shopify maintenance can include app and theme checks, product and content updates, payment-related monitoring, integration checks, and storefront improvements within the platform.',
  },
  {
    icon: LayoutGrid,
    title: 'Wix Maintenance',
    description: 'Wix maintenance can include content updates, responsive checks, forms, bookings, connected apps, ecommerce functions, and ongoing troubleshooting within the Wix environment.',
  },
  {
    icon: Layers,
    title: 'Webflow Maintenance',
    description: 'Webflow maintenance can include CMS content updates, page changes, forms, integrations, responsive adjustments, and ongoing site checks.',
  },
  {
    icon: Boxes,
    title: 'Magento Maintenance',
    description: 'Magento stores require more specialized maintenance around platform updates, extensions, security, performance, ecommerce functionality, and integrations.',
  },
  {
    icon: Code,
    title: 'Custom / Next.js Maintenance',
    description: 'Custom applications need active technical maintenance rather than simple CMS updates. Depending on the application, support can include dependency updates, API monitoring, security improvements, deployment support, performance monitoring, bug fixes, and ongoing feature development.',
  },
  {
    icon: Server,
    title: 'Headless CMS & API Maintenance',
    description: 'Headless setups require active upkeep across frontend edge deployments, decoupled CMS backends (Sanity, Strapi, Contentful), webhooks, and third-party API contracts.',
  },
]

export default function Offerings() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Platform Expertise
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Platform-Specific Website Maintenance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Different platforms have different update cycles, dependencies, security concerns, and maintenance requirements. We tailor ongoing care around the technology your website actually uses.
          </p>
        </div>

        {/* 8 Platforms Grid - Modality B Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform, idx) => {
            const Icon = platform.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {platform.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {platform.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
