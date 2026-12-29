'use client'

import React from 'react'
import { MapPin, Clock, Wallet, BadgeCheck, Captions, Phone, CalendarClock } from 'lucide-react'

const rows = [
  { icon: MapPin, label: 'Location', value: '6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206' },
  { icon: Clock, label: 'Hours', value: 'Open 24 hours (sessions by advance reservation)' },
  { icon: Wallet, label: 'Studio hire', value: 'From ৳2,000 per hour (room only)' },
  { icon: Wallet, label: 'Studio + crew', value: 'From ৳8,000 per session' },
  { icon: Wallet, label: 'Full production', value: 'From ৳35,000 per project' },
  { icon: CalendarClock, label: 'Quote turnaround', value: 'Itemised written quote within 48 hours' },
  { icon: BadgeCheck, label: 'Payment', value: '50% advance confirms dates, balance on final sign-off, VAT-compliant invoices' },
  { icon: Captions, label: 'Subtitles', value: 'English and Bangla' },
  { icon: Phone, label: 'Phone and WhatsApp', value: '+880 1768-146650' },
]

export default function StudioAtGlance() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Studio Essentials
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The facts you need before you book: verified rates, soundstage location, operational hours, and payment terms.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row, i) => {
            const Icon = row.icon
            return (
              <article
                key={i}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-white">
                    {row.label}
                  </h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300 tabular-nums">
                    {row.value}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
