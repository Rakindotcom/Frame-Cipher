'use client'

import React from 'react'
import { Activity, Database, LineChart, ShieldCheck } from 'lucide-react'

const trackingLayers = [
  {
    icon: Activity,
    title: 'TikTok Pixel',
    desc: 'Browser-based tracking configured across all key touchpoints—ViewContent, AddToCart, InitiateCheckout, and CompletePayment with advanced parameter matching.',
  },
  {
    icon: Database,
    title: 'Events API (Server-Side)',
    desc: 'Direct server-to-server connection bypassing iOS restrictions, cookie expirations, and browser blockers, with rigorous event_id deduplication against browser hits.',
  },
  {
    icon: LineChart,
    title: 'GA4 & UTM Taxonomy',
    desc: 'Standardized UTM parameters aligning TikTok outbound traffic with Google Analytics 4, allowing cross-channel multi-touch attribution and bounce rate diagnostics.',
  },
  {
    icon: ShieldCheck,
    title: 'CRM & Lead Stage Tracking',
    desc: 'Connecting lead generation forms directly into your CRM to track downstream sales stages (MQL to closed customer) rather than optimizing purely for raw form volume.',
  },
]

export default function Tracking() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Tracking TikTok Ads From Click to Conversion.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Good TikTok Ads management needs more than Ads Manager reporting. We build measurement around your business&rsquo;s actual commercial conversion path—configuring standard and custom conversion events with dual browser/server deduplication to maximize TikTok algorithm learning stability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {trackingLayers.map((layer, idx) => {
            const Icon = layer.icon
            return (
              <div
                key={layer.title}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {layer.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {layer.desc}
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
