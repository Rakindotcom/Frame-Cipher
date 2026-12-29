'use client'

import { Wallet, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Layers, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const glanceIcons = [Wallet, Wallet, Wallet, Layers, Clock, CalendarClock, BadgeCheck, MapPin, Phone, Sparkles]

const glanceRows = [
  ['Starter band', '৳25,000 to 80,000, interviews and shorts'],
  ['Signature band', '৳1,00,000 to 3,00,000, profiles and OVCs'],
  ['Flagship band', '৳5,00,000+, TVCs and campaigns'],
  ['Private showreel', 'Free on request, industry-matched'],
  ['Grading reels', 'Before-and-after DaVinci comparisons'],
  ['Walkthrough visit', 'Free by appointment at ECB Chattar'],
  ['Quote', 'Itemised, in writing, within 48 hours'],
  ['Payment', '50% advance confirms dates, balance on final sign-off, VAT-compliant invoices'],
  ['Studio', '6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206'],
  ['Phone and WhatsApp', '+880 1768-146650'],
  ['Hours', 'Open 24 hours (sessions by advance reservation)'],
]

export default function AtGlance() {
  return (
    <section id="at-a-glance" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="At a glance"
          title="Portfolio Essentials"
          index="01"
        >
          Budget bands, verification options and booking terms for work at ECB Chattar. Last updated October 2026.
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
