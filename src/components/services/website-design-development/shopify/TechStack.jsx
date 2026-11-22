'use client'

import React from 'react'
import { Palette, Boxes, Database, Network, Cpu, CreditCard, Code, ShieldCheck } from 'lucide-react'

const techStack = [
  {
    icon: Palette,
    name: 'Shopify Themes & Liquid',
    desc: "Custom theme development using Shopify's Liquid templating language, responsive frontend development, reusable components, and structured theme architecture.",
  },
  {
    icon: Boxes,
    name: 'Online Store 2.0',
    desc: 'JSON templates, reusable sections, blocks, section settings, app blocks, and merchant-friendly editing managed directly through the theme editor.',
  },
  {
    icon: Database,
    name: 'Metafields & Structured Content',
    desc: 'Custom product, collection, and content data used to create flexible storefront experiences and reusable components.',
  },
  {
    icon: Network,
    name: 'Shopify APIs',
    desc: 'Admin APIs, Storefront API, webhooks, and supported integration methods for connecting Shopify with external business systems.',
  },
  {
    icon: Cpu,
    name: 'Shopify Functions',
    desc: 'Custom commerce logic for supported use cases such as discounts, cart validation, delivery customization, fulfillment constraints, and other platform-supported workflows.',
  },
  {
    icon: CreditCard,
    name: 'Checkout Extensions',
    desc: "Custom checkout experiences within the capabilities available to the store's Shopify plan, including checkout UI extensions on Shopify Plus.",
  },
  {
    icon: Code,
    name: 'Hydrogen & Headless Commerce',
    desc: "Custom storefront architecture using Shopify's Storefront API and Hydrogen when a traditional theme is not the right frontend approach.",
  },
  {
    icon: ShieldCheck,
    name: 'Shopify Markets & Global Edge CDN',
    desc: 'High-speed edge caching, Cloudflare infrastructure, automated currency conversion, and global multi-region localization architecture.',
  },
]

export default function TechStack() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Shopify Technology Stack.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Shopify development is more than configuring a theme. The right implementation depends on how the storefront, commerce data, apps, APIs, checkout, integrations, and merchant editing experience work together.
          </p>
        </div>

        {/* 8 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {tech.name}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {tech.desc}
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
