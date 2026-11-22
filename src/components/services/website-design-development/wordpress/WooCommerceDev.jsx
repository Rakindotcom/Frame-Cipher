'use client'

import React from 'react'
import { Boxes, CreditCard, Layers, Cpu, FileSearch, Link2 } from 'lucide-react'

const woocommerceFeatures = [
  {
    icon: Boxes,
    title: 'Product & Catalog Setup',
    description: 'Organize products, categories, variations, attributes, images, pricing, and stock information around how customers browse your catalog.',
  },
  {
    icon: CreditCard,
    title: 'Checkout & Payment Integration',
    description: 'Configure checkout and supported payment gateways based on your target market, platform requirements, and business workflow.',
  },
  {
    icon: Layers,
    title: 'Inventory & Order Management',
    description: 'Set up products, stock, orders, customer information, and administrative workflows around how your team manages fulfillment.',
  },
  {
    icon: Cpu,
    title: 'Custom WooCommerce Functionality',
    description: 'Extend WooCommerce with custom checkout features, product logic, shipping rules, subscriptions, integrations, or other functionality where required.',
  },
  {
    icon: FileSearch,
    title: 'Product SEO & Structured Data',
    description: 'Build product and category structures with appropriate URLs, metadata, internal linking, and structured data foundations.',
  },
  {
    icon: Link2,
    title: 'WooCommerce Integrations',
    description: 'Connect supported CRM, shipping, marketing, analytics, payment, and third-party systems based on project requirements.',
  },
]

export default function WooCommerceDev() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            WooCommerce Development.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Build a WordPress-powered online store around your products, customers, payment methods, and fulfillment workflow. WooCommerce can be a strong fit for businesses that want ecommerce and content management within the same WordPress environment.
          </p>
        </div>

        {/* 3-Column Modality B Grid of Features */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {woocommerceFeatures.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {feat.description}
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
