'use client'

import Link from 'next/link'
import { ShieldCheck, PackageCheck } from 'lucide-react'
import { SectionIntro, PosterButton } from '../../../Kinetic'

const productionStandards = [
  "Pre-shoot hook review for every script before recording day",
  "Vertical-composed 4K rig with backdrop and styling changes mid-session",
  "Batch workflow: 10 clips in a half-day visit, up to 20 in a full day",
  "Kinetic Bangla and English captions with highlighted keyword styling",
  "Trend-aware sound design with viral cues, transitions and licensed music",
  "Direct handoff into our vertical edit suite, with no outside vendor in between"
]
const confirmedDeliverables = [
  "10, 20 or 30+ finished 9:16 verticals of 15 to 60 seconds",
  "Custom cover frames and thumbnail stills for feeds and Shorts",
  "SRT caption files with every clip plus platform-ready MP4s",
  "30-day posting calendar with caption drafts on the Batch-20 tier",
  "Trend-jacking scripts and reply clips on the monthly engine"
]

export default function Offerings() {
  return (
    <section id="offerings" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Scope & Standards"
          title="What Our Social Media Video Service Includes"
          index="03"
        >
          Planning, capture and delivery handled by one in-house team in Dhaka.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <ShieldCheck className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                Planned, Captured & Directed In-House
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
                Clips, Captions & Calendars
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
              One team coordinates the director, camera crew, audio engineer and editor.
            </h4>
            <p className="mt-1 text-xs md:text-sm font-medium text-zinc-300">
              No outside vendor sits between your shoot and your final export.
            </p>
          </div>
          <PosterButton href="#booking" className="shrink-0">
            Book a Social Video Session &rarr;
          </PosterButton>
        </div>

        <p className="mt-6 text-xs md:text-sm font-medium text-zinc-300">
          Also see our{' '}
          <Link href="/studio/video-marketing/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            video marketing services in Dhaka
          </Link>{' '}
          and{' '}
          <Link href="/studio/promotional-video-production/" className="font-bold text-white underline decoration-frame-accent/40 hover:text-frame-accent transition-colors">
            promotional video production in Dhaka
          </Link>{' '}
          pages for format-specific scopes.
        </p>
      </div>
    </section>
  )
}
