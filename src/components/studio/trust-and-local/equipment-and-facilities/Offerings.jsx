'use client'

import Link from 'next/link'
import { ShieldCheck, PackageCheck } from 'lucide-react'
import { SectionIntro, PosterButton } from '../../../Kinetic'

const productionStandards = [
  "Acoustic-isolated stage decoupled from Dhaka street and construction noise",
  "Overhead softbox grid with dimming control keeping the floor trip-free",
  "High-CRI continuous LEDs, RGB accents, hair rims and calibrated 5600K daylight",
  "4K cinema cameras, prime and zoom optics, gimbals and teleprompters",
  "Broadcast microphones with discrete monitoring and close-pattern rejection",
  "Generator plus IPS backup with fibre internet on every booking"
]
const confirmedDeliverables = [
  "Seamless paper backdrops: white, black, grey and key-ready chroma green",
  "Makeup vanity, changing room, client lounge with viewing monitors",
  "Elevator access to the 6th floor with parking beside the building",
  "On-site assistant for lighting, backdrops, power and facilities",
  "Test recordings and walkthrough verification before you book"
]

export default function Offerings() {
  return (
    <section id="offerings" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Scope & Standards"
          title="What Our Facilities Include"
          index="03"
        >
          Room, kit and infrastructure standards maintained by one in-house facilities team in Dhaka.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                Isolated, Lit & Powered
              </h3>
              <ul className="mt-6 space-y-3 text-xs md:text-sm font-medium text-zinc-200">
                {productionStandards.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <PackageCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                Backdrops, Rooms & Verification
              </h3>
              <ul className="mt-6 space-y-3 text-xs md:text-sm font-medium text-zinc-200">
                {confirmedDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 md:p-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-medium">
              Single Team Accountability
            </span>
            <h4 className="mt-1 font-heading text-xl font-semibold tracking-tight text-white">
              One facilities team maintains the room, the kit and the power.
            </h4>
            <p className="mt-1 text-xs md:text-sm font-medium text-zinc-300">
              No outside vendor sits between your call time and a working stage.
            </p>
          </div>
          <PosterButton href="#booking" className="shrink-0">
            Book a Verification Visit &rarr;
          </PosterButton>
        </div>

        <p className="mt-6 text-xs md:text-sm font-medium text-zinc-300">
          Also see our{' '}
          <Link href="/studio/rental/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            studio space rental in Dhaka
          </Link>{' '}
          and{' '}
          <Link href="/studio/podcast/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            podcast recording studio in Dhaka
          </Link>{' '}
          pages for hire and recording scopes.
        </p>
      </div>
    </section>
  )
}
