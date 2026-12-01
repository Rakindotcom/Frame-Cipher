'use client'

import React from 'react'
import { ShoppingBag, Sparkles, GraduationCap, Smartphone, Users } from 'lucide-react'

const targets = [
  {
    icon: ShoppingBag,
    title: 'Ecommerce & DTC Brands',
    desc: 'Ideal for visual products, fast checkouts, dynamic catalog retargeting, and creator-led unboxing or demonstration videos.',
  },
  {
    icon: Sparkles,
    title: 'Fashion, Beauty & Lifestyle',
    desc: 'Perfect for visual styling transformations, beauty routines, before-and-after demonstrations, and seasonal collections.',
  },
  {
    icon: GraduationCap,
    title: 'Education & Consumer Services',
    desc: 'High-performing for lead generation forms offering free consultations, enrollment guides, or specialized educational programs.',
  },
  {
    icon: Smartphone,
    title: 'Apps & Mobile Games',
    desc: 'Engineered for direct app install campaigns and in-app action optimization utilizing mobile measurement partners (MMPs).',
  },
  {
    icon: Users,
    title: 'High-Growth Consumer Brands',
    desc: 'For brands needing to build high-volume awareness and rapid consideration across Gen Z and Millennial purchasing demographics.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Is TikTok Ads Management For?
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            TikTok provides unmatched discovery when products have visual proof, strong offers, and native short-form video concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {targets.map((t, idx) => {
            const Icon = t.icon
            return (
              <div
                key={t.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-white">
                    {t.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {t.desc}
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
