'use client'

import Link from 'next/link'
import { ShieldCheck, PackageCheck } from 'lucide-react'
import { SectionIntro, PosterButton } from '../../../Kinetic'

const productionStandards = [
  "Written scope with deliverables, milestones and timelines before scheduling",
  "Shot lists, participant schedules and technical setups pre-checked before call time",
  "Calibrated studio capture with live audio monitoring and 4K coverage",
  "Timestamped cloud review links for structured stakeholder feedback",
  "Two structured revision rounds with grade, sound finish and platform masters",
  "60-day archive with free re-exports to new aspect ratios"
]
const confirmedDeliverables = [
  "Itemised written quote within 48 hours of a completed brief",
  "Scheduled shoot with pre-checked setups at ECB Chattar",
  "Assembly cut with timestamped review and 2 revision rounds",
  "Finished masters, vertical cuts and subtitle files by cloud drive",
  "Raw captures within 24 hours on every production"
]

export default function Offerings() {
  return (
    <section id="offerings" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Scope & Standards"
          title="What Our Production Process Guarantees"
          index="03"
        >
          Discipline, review structure and delivery promises handled by one in-house team in Dhaka.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                Scoped, Checked & Reviewed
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
                Quotes, Cuts & Archives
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
              One team owns the brief, the shoot, the edit and the archive.
            </h4>
            <p className="mt-1 text-xs md:text-sm font-medium text-zinc-300">
              No handoff gaps between scoping, capture and delivery.
            </p>
          </div>
          <PosterButton href="#booking" className="shrink-0">
            Start Your Project &rarr;
          </PosterButton>
        </div>

        <p className="mt-6 text-xs md:text-sm font-medium text-zinc-300">
          Also see our{' '}
          <Link href="/studio/pricing/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            studio pricing in Dhaka
          </Link>{' '}
          and{' '}
          <Link href="/studio/faq/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            studio FAQ in Dhaka
          </Link>{' '}
          pages for rate and answer detail.
        </p>
      </div>
    </section>
  )
}
