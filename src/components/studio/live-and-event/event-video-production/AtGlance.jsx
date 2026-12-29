'use client'

import { Wallet, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Layers, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const glanceIcons = [Wallet, Wallet, Wallet, Layers, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Sparkles]

const glanceRows = [
  ['Half-day cover', '৳25,000, up to 4 hours, single crew'],
  ['Full-day crew', '৳48,000, up to 9 hours, two cameras'],
  ['Multi-day summit', '৳1,25,000+, 2 to 3 days, 3-person crew'],
  ['Drone aerial slot', '৳25,000, permission liaised'],
  ['24-hour teaser', 'Standard on full-day tiers, not a surcharge'],
  ['Same-day edit', 'Evening delivery, +30%'],
  ['Raw recordings', 'Full sessions within 24 hours'],
  ['Quote and payment', 'Itemised within 48 hours: 50% advance, VAT invoices'],
  ['Studio and field', '6th Floor, Eurasia Building, Matikata ECB Chattar, Dhaka 1206: shoots on-location across Bangladesh'],
  ['Phone and hours', '+880 1768-146650: Open 24 hours, sessions by advance reservation'],
]

export default function AtGlance() {
  return (
    <section id="at-a-glance" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="At a glance"
          title="Event Videography Essentials"
          index="01"
        >
          Prices, turnarounds and booking terms for event coverage in Dhaka and beyond. Last updated October 2026.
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
