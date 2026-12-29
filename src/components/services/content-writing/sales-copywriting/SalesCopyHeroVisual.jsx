'use client'

import React, { useState, useEffect } from 'react'
import {
  Presentation,
  Video,
  FileText,
  Briefcase,
  Play,
  Volume2,
  Maximize2,
  Check,
  ArrowRight,
  Lock,
  ShieldCheck,
  Star,
} from 'lucide-react'

const SLIDES = [
  { id: 'deck', label: 'Pitch Deck', icon: Presentation },
  { id: 'vsl', label: 'VSL Studio', icon: Video },
  { id: 'salespage', label: 'Sales Page', icon: FileText },
  { id: 'proposal', label: 'B2B Proposal', icon: Briefcase },
]

const WAVEFORM_BARS = [24, 42, 68, 52, 84, 60, 38, 76, 92, 64, 48, 72, 86, 54, 40, 62, 78, 44, 30, 56]

export default function SalesCopyHeroVisual() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5600)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216] shadow-2xl">
        {/* Top App Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#16161C] px-3.5 py-2.5">
          <div className="flex items-center gap-1">
            {SLIDES.map((s, idx) => {
              const Icon = s.icon
              const isActive = activeSlide === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{s.label}</span>
                </button>
              )
            })}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
            <img src="/logo.webp" alt="Frame Cipher brand logo" width={14} height={14} className="h-3.5 w-3.5 object-contain" />
            Sales Copy Suite
          </span>
        </div>

        {/* Viewport Canvas */}
        <div className="min-h-[420px]">
          {/* =============================================================== */}
          {/* SLIDE 0: AUTHENTIC KEYNOTE / PITCH DECK CANVAS                  */}
          {/* =============================================================== */}
          {activeSlide === 0 && (
            <div className="bg-[#0D0D11] min-h-[420px] p-4 sm:p-5 flex flex-col justify-between gap-3.5">
              {/* Keynote Header */}
              <div className="flex items-center justify-between text-[10.5px] font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-purple-500" />
                  <span className="text-zinc-200">Enterprise_Sales_Deck.key</span>
                </div>
                <span className="tabular-nums">Slide 04 / 10</span>
              </div>

              {/* Main 16:9 Presentation Slide */}
              <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#1A1826] via-[#13131A] to-[#0B0B0F] p-5 shadow-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-purple-600/25 blur-3xl"
                />

                <div className="relative grid gap-4 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <img src="/logo.png" alt="Framecipher" width={16} height={16} className="h-4 w-4 object-contain" />
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-purple-300">
                        Commercial Case &middot; B2B
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-[19px] font-semibold leading-[1.15] text-white">
                      Turn Complex Offers Into a Clear Case Decision-Makers Trust
                    </h3>

                    <p className="text-[11px] leading-relaxed text-zinc-300">
                      Every slide connects the buyer&apos;s operational bottleneck to verified proof, transparent scope, and one obvious next step.
                    </p>
                  </div>

                  {/* Right Slide Visual: Argument Strength Bars */}
                  <div className="sm:col-span-5 rounded-xl border border-white/[0.08] bg-[#0B0B10]/90 p-3 space-y-2.5">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                      Argument Clarity Audit
                    </p>
                    {[
                      { label: 'Offer Clarity', pct: 96, color: 'bg-purple-500' },
                      { label: 'Proof Placement', pct: 92, color: 'bg-emerald-400' },
                      { label: 'Objection Fit', pct: 94, color: 'bg-purple-400' },
                    ].map((bar) => (
                      <div key={bar.label} className="space-y-1">
                        <div className="flex justify-between font-mono text-[9.5px]">
                          <span className="text-zinc-300">{bar.label}</span>
                          <span className="text-white tabular-nums">{bar.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                          <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Mini Slide Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { n: '01', t: 'Buyer Problem' },
                  { n: '02', t: 'Real Stakes' },
                  { n: '03', t: 'Verified Proof' },
                  { n: '04', t: 'Commercial Case', active: true },
                ].map((thumb) => (
                  <div
                    key={thumb.n}
                    className={`rounded-lg border p-2 transition-colors ${
                      thumb.active
                        ? 'border-purple-500 bg-purple-600/15'
                        : 'border-white/[0.07] bg-[#15151C]'
                    }`}
                  >
                    <span className="block font-mono text-[9px] text-purple-400 tabular-nums">{thumb.n}</span>
                    <span className="block truncate text-[10px] font-medium text-zinc-200 mt-0.5">{thumb.t}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 1: AUTHENTIC VSL VIDEO STUDIO + TELEPROMPTER SCRIPT       */}
          {/* =============================================================== */}
          {activeSlide === 1 && (
            <div className="bg-[#0D0D11] min-h-[420px] p-4 sm:p-5 space-y-3.5">
              {/* Realistic Video Player Canvas */}
              <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#1C1929] via-[#111118] to-[#09090D] p-4 space-y-4">
                <div className="flex items-center justify-between font-mono text-[9.5px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    VSL_Main_Offer_Cut.mp4
                  </span>
                  <span>16:9 &middot; 03:15</span>
                </div>

                {/* Center Play + Live Audio Waveform */}
                <div className="flex items-center justify-center gap-4 py-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-600/35 shrink-0">
                    <Play className="h-5 w-5 fill-white ml-0.5" aria-hidden="true" />
                  </div>
                  <div className="flex items-end gap-1 h-10">
                    {WAVEFORM_BARS.map((h, i) => (
                      <span
                        key={i}
                        className={`w-1 rounded-full ${i < 11 ? 'bg-purple-500' : 'bg-zinc-700'}`}
                        style={{ height: `${Math.round(h * 0.4)}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Caption Overlay */}
                <div className="mx-auto max-w-md rounded-lg bg-black/75 border border-white/[0.08] px-3 py-1.5 text-center text-[11px] text-white">
                  &ldquo;When proof appears before the pitch, serious buyers stop hesitating.&rdquo;
                </div>

                {/* Scrub Timeline Bar */}
                <div className="space-y-1.5">
                  <div className="relative h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[54%] rounded-full bg-purple-500" />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[9.5px] text-zinc-400">
                    <div className="flex items-center gap-2">
                      <span className="text-white tabular-nums">01:42 / 03:15</span>
                      <span className="text-purple-400">&middot; Chapter 3: Proof</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-3 w-3" aria-hidden="true" />
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Synchronized Teleprompter Cue Strip */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-purple-500/35 bg-purple-600/10 p-3 space-y-1">
                  <span className="font-mono text-[9.5px] text-purple-300">ACTIVE SPOKEN LINE</span>
                  <p className="text-[11px] text-white leading-snug">
                    Walk through the exact client bottleneck, rewritten case, and verified outcome.
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#16161D] p-3 space-y-1">
                  <span className="font-mono text-[9.5px] text-emerald-400">VISUAL / B-ROLL NOTE</span>
                  <p className="text-[11px] text-zinc-300 leading-snug">
                    Cut to side-by-side proposal screenshot + lower-third CTA card at 02:30.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 2: HIGH-TICKET LONG-FORM SALES PAGE PREVIEW               */}
          {/* =============================================================== */}
          {activeSlide === 2 && (
            <div className="bg-[#0D0D11] min-h-[420px] flex flex-col">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2.5 border-b border-white/[0.07] bg-[#17171E] px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
                </div>
                <div className="flex flex-1 items-center gap-1.5 rounded-md bg-[#0C0C10] border border-white/[0.07] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                  <Lock className="h-2.5 w-2.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">framecipher.com/offer/b2b-growth-program</span>
                </div>
              </div>

              <div className="flex-1 p-4 sm:p-5 space-y-3.5">
                <div className="space-y-1.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-purple-400">
                    Dedicated Sales Page &middot; Long-Form Argument
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-white leading-snug">
                    Build a Predictable B2B Pipeline Without Relying on Cold Guesswork
                  </h3>
                  <p className="text-[11.5px] leading-relaxed text-zinc-300">
                    Structured around real buyer criteria: clear scope, transparent timelines, verified proof, and honest boundaries before you commit.
                  </p>
                </div>

                {/* Verified Client Proof Strip */}
                <div className="rounded-xl border border-white/[0.08] bg-[#16161D] p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-3 w-3 fill-amber-400" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-emerald-400">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Substantiated Proof
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-zinc-200">
                    &ldquo;The rewritten sales page answered every procurement question upfront—prospects started booking calls ready to discuss scope.&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 px-4 py-2 text-[11px] font-medium text-white shadow-lg shadow-purple-600/25">
                    Request Commercial Proposal <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    Zero fake timers &middot; Real terms
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 3: EXECUTIVE B2B PROPOSAL DOC (PANDADOC / NOTION UI)      */}
          {/* =============================================================== */}
          {activeSlide === 3 && (
            <div className="bg-[#0D0D11] min-h-[420px] grid sm:grid-cols-12">
              {/* Left Document Outline */}
              <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-white/[0.08] bg-[#121218] p-3.5 space-y-2">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-500">
                  Proposal Sections
                </p>
                {[
                  { t: '1. Executive Summary', active: true },
                  { t: '2. Current Bottlenecks', active: false },
                  { t: '3. Proposed Solution', active: false },
                  { t: '4. Verified Proof', active: false },
                  { t: '5. Investment & Terms', active: false },
                ].map((s) => (
                  <div
                    key={s.t}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] ${
                      s.active ? 'bg-purple-600/20 text-white font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {s.t}
                  </div>
                ))}
              </div>

              {/* Right Proposal Document Page */}
              <div className="sm:col-span-8 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div>
                    <p className="font-mono text-[9.5px] text-purple-400">B2B COMMERCIAL PROPOSAL</p>
                    <p className="text-sm font-semibold text-white">Q3 Enterprise Conversion Rewrite</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-0.5 font-mono text-[9.5px] text-emerald-300">
                    Ready to Send
                  </span>
                </div>

                <p className="text-[11.5px] leading-relaxed text-zinc-300">
                  Prepared for the buying committee: summarizes commercial impact, implementation timeline, risk mitigation, and deliverables in plain executive language.
                </p>

                <ul className="space-y-2 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-200">
                  {[
                    'Clarifies ROI logic without inflated projections',
                    'Addresses internal switching & timeline objections',
                    'Includes clear commercial scope & approval path',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#16161C] px-4 py-2">
          <span className="font-mono text-[10px] text-zinc-400">
            Problem &rarr; Offer &rarr; Proof &rarr; Objections &rarr; Action
          </span>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View ${s.label}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-colors duration-200 cursor-pointer ${
                  activeSlide === idx ? 'w-5 bg-purple-500' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
