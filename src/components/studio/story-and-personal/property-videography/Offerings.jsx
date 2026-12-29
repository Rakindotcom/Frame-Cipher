'use client'

import Link from 'next/link'
import { ShieldCheck, PackageCheck } from 'lucide-react'
import { SectionIntro, PosterButton } from '../../../Kinetic'

const productionStandards = [
  "Orientation-based scheduling: morning light for east-facing rooms, dusk for towers",
  "Motorised gimbal walkthroughs that mimic a real in-person visit",
  "Window-balancing exposure with no blown-out skies or crushed interiors",
  "Practical-accent lighting for luxury fittings and smart-home features",
  "Licensed drone aerials of the property and neighbourhood context",
  "Host and agent direction with broadcast wireless audio and teleprompter option"
]
const confirmedDeliverables = [
  "Cinematic property tour, 2 to 3 minutes, graded in DaVinci Resolve",
  "Vertical 9:16 reels for Facebook, Instagram and portal ads",
  "High-resolution architectural still captures for listings",
  "Teaser, full tour and vertical ads set on luxury tiers",
  "Sales-gallery loop and agent briefing versions on tower projects"
]

export default function Offerings() {
  return (
    <section id="offerings" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Scope & Standards"
          title="What Our Property Videography Service Includes"
          index="03"
        >
          Staging guidance, architectural capture and listing-ready cuts from one in-house team.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                Shot for Architecture, Not Just Rooms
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
                Tours, Reels and Stills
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
              One team coordinates staging, the shoot crew, drone and editors.
            </h4>
            <p className="mt-1 text-xs md:text-sm font-medium text-zinc-300">
              No outside vendor sits between your listing date and your tour film.
            </p>
          </div>
          <PosterButton href="#booking" className="shrink-0">
            Book a Property Shoot &rarr;
          </PosterButton>
        </div>

        <p className="mt-6 text-xs md:text-sm font-medium text-zinc-300">
          Also see our{' '}
          <Link href="/studio/video-production/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            video production in Dhaka
          </Link>{' '}
          and{' '}
          <Link href="/studio/commercial-video-production/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            commercial video production in Dhaka
          </Link>{' '}
          pages for launch-campaign scopes.
        </p>
      </div>
    </section>
  )
}
