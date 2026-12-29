'use client'

import Link from 'next/link'
import { ShieldCheck, PackageCheck } from 'lucide-react'
import { SectionIntro, PosterButton } from '../../../Kinetic'

const productionStandards = [
  "Every case tagged with its real budget band before the first call",
  "Full films shared per industry, not trailers or highlight montages alone",
  "Grading before-and-after reels demonstrating DaVinci dynamic range and craft",
  "Crew sheets showing the exact roles deployed on each production",
  "Performance context where clients permit: retention, ROAS and watch-time",
  "Private industry-matched showreels curated over WhatsApp within hours"
]
const confirmedDeliverables = [
  "Starter-band references: ৳25,000 to 80,000 interviews, shorts and teasers",
  "Signature-band references: ৳1,00,000 to 3,00,000 profiles, OVCs and narratives",
  "Flagship-band references: ৳5,00,000+ TVCs, campaigns and documentaries",
  "Replication timelines quoted per reference for your scope",
  "Walkthrough verification visits at ECB Chattar by appointment"
]

export default function Offerings() {
  return (
    <section id="offerings" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Scope & Standards"
          title="What Our Portfolio Page Gives You"
          index="03"
        >
          Verification standards and reference formats handled by one in-house team in Dhaka.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                How We Present Real Work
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
                References You Can Verify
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
              The team that shot the reference is the team that scopes your project.
            </h4>
            <p className="mt-1 text-xs md:text-sm font-medium text-zinc-300">
              No sales layer sits between the work you see and the quote you receive.
            </p>
          </div>
          <PosterButton href="#booking" className="shrink-0">
            Request a Curated Showreel &rarr;
          </PosterButton>
        </div>

        <p className="mt-6 text-xs md:text-sm font-medium text-zinc-300">
          Also see our{' '}
          <Link href="/studio/video-production/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            video production in Dhaka
          </Link>{' '}
          and{' '}
          <Link href="/studio/pricing/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            studio pricing in Dhaka
          </Link>{' '}
          pages for production and rate-card detail.
        </p>
      </div>
    </section>
  )
}
