'use client'

import { Wallet, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Layers, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const glanceIcons = [Wallet, Wallet, Wallet, Layers, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Sparkles]

const glanceRows = [
  ['Single-camera stream', '৳18,000 per stream, up to 2 hours'],
  ['Multi-camera broadcast', '৳45,000 per event, up to 4 hours'],
  ['Summit command', '৳95,000 per day, multi-room'],
  ['Extra streaming hour', '৳8,000 with crew'],
  ['Highlight teaser', '৳12,000, delivered within 72 hours'],
  ['Raw recording', 'Full master within 24 hours'],
  ['Quote', 'Itemised, in writing, within 48 hours'],
  ['Payment', '50% advance confirms dates, balance on final sign-off, VAT-compliant invoices'],
  ['Studio and field', '6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206: venue streams across Bangladesh'],
  ['Phone and hours', '+880 1768-146650: Open 24 hours, sessions by advance reservation'],
]

export default function AtGlance() {
  return (
    <section id="at-a-glance" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="At a glance"
          title="Live Streaming Essentials"
          index="01"
        >
          Prices, redundancy and booking terms for live streaming from ECB Chattar and venues. Last updated October 2026.
        </SectionIntro>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {glanceRows.map(([label, value], i) => {
            const Icon = glanceIcons[i % glanceIcons.length]
            return (
              <article key={i} className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-white">{label}</h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300 tabular-nums">{value}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
