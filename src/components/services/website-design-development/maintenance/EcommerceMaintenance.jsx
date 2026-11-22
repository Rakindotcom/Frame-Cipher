'use client'

import React from 'react'
import { Check } from 'lucide-react'

const ecommerceChecklist = [
  'Product and category updates',
  'Product image and content changes',
  'Checkout testing',
  'Payment gateway checks',
  'Order-flow monitoring',
  'Inventory and catalog checks',
  'Shipping integration checks',
  'Coupon and promotion functionality',
  'Form and notification checks',
  'Analytics and conversion tracking',
  'Performance monitoring during campaigns and traffic spikes',
  'Plugin, app, theme, or dependency compatibility checks',
]

export default function EcommerceMaintenance() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Revenue Protection
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Ecommerce Website Maintenance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            An ecommerce website needs more than regular software updates. A small technical issue can affect product discovery, checkout, payments, orders, or customer communication.
          </p>
        </div>

        {/* Modality B Card with Checklist */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white mb-6">
            Our ecommerce maintenance can include:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ecommerceChecklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs sm:text-sm font-normal text-zinc-200 leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
