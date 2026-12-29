'use client'

import React, { useState, useEffect } from 'react'
import {
  Layout,
  GitCompare,
  Layers,
  Network,
  Lock,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Sparkles,
} from 'lucide-react'

const SLIDES = [
  { id: 'inspector', label: 'Live Copy Review', icon: Layout },
  { id: 'diff', label: 'Rewrite Diff', icon: GitCompare },
  { id: 'wireframe', label: 'Page Wireframe', icon: Layers },
  { id: 'sitemap', label: 'Site Sitemap', icon: Network },
]

export default function WebsiteContentHeroVisual() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#141418] shadow-2xl">
        {/* Top Browser / Tool Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111114] px-3.5 py-2.5">
          <div className="flex items-center gap-1">
            {SLIDES.map((s, idx) => {
              const Icon = s.icon
              const isActive = activeSlide === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${isActive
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
            Website Copy Studio
          </span>
        </div>

        {/* Viewport Canvas */}
        <div className="min-h-[420px]">
          {/* =============================================================== */}
          {/* SLIDE 0: REALISTIC LIVE HOMEPAGE + FIGMA COPY ANNOTATIONS       */}
          {/* =============================================================== */}
          {activeSlide === 0 && (
            <div className="bg-[#0F0F13] min-h-[420px] flex flex-col">
              {/* Realistic Dark Browser Bar */}
              <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#18181D] px-3.5 py-2">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
                </div>
                <div className="flex flex-1 items-center gap-2 rounded-md bg-[#0F0F13] border border-white/[0.07] px-3 py-1 text-[11px] font-mono text-zinc-300">
                  <Lock className="h-3 w-3 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">https://framecipher.info</span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 rounded bg-purple-600/20 px-2 py-0.5 font-mono text-[10px] text-purple-300">
                  <MessageSquare className="h-3 w-3" aria-hidden="true" />
                  3 Notes
                </span>
              </div>

              {/* Mini Rendered Website Canvas */}
              <div className="flex-1 p-4 sm:p-5 space-y-4">
                {/* Mini Website Navbar */}
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="Framecipher" width={18} height={18} className="h-4.5 w-4.5 object-contain" />
                    <span className="font-heading text-xs font-semibold text-white">Framecipher</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-zinc-400">
                    <span>Services</span>
                    <span>About</span>
                    <span>Pricing</span>
                    <span className="rounded-full bg-white text-[#09090B] px-2.5 py-0.5 font-medium">
                      Get Quote
                    </span>
                  </div>
                </div>

                {/* Annotated Hero Block */}
                <div className="grid gap-4 sm:grid-cols-12 items-start">
                  <div className="sm:col-span-8 space-y-3">
                    {/* H1 Highlight Frame */}
                    <div className="relative rounded-xl border border-dashed border-purple-500/60 bg-purple-600/[0.06] p-3">
                      <span className="absolute -top-2.5 left-2.5 rounded bg-purple-600 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
                        H1 &middot; Value Proposition
                      </span>
                      <p className="font-heading text-base sm:text-lg font-semibold leading-tight text-white pt-1">
                        Revenue-Focused Websites &amp; Copy Built for Growing Brands
                      </p>
                    </div>

                    {/* Subcopy Highlight Frame */}
                    <div className="relative rounded-xl border border-dashed border-emerald-500/50 bg-emerald-500/[0.04] p-3">
                      <span className="absolute -top-2.5 left-2.5 rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
                        Subcopy &middot; Audience Clarity
                      </span>
                      <p className="text-[11.5px] leading-relaxed text-zinc-300 pt-1">
                        Clear messaging for your homepage, About, and service pages—so visitors understand your offer in seconds and know the next step.
                      </p>
                    </div>

                    {/* CTA Row */}
                    <div className="flex items-center gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 px-3.5 py-1.5 text-[11px] font-medium text-white">
                        Book a Consultation <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-zinc-300">
                        View Samples
                      </span>
                    </div>
                  </div>

                  {/* Right Figma-Style Review Notes */}
                  <div className="sm:col-span-4 space-y-2">
                    {[
                      { label: '5-Sec Test', val: 'Passed', desc: 'Offer & audience clear above the fold' },
                      { label: 'Tone Check', val: 'Unified', desc: 'Confident, zero hype or filler' },
                      { label: 'SEO H1/Meta', val: 'Ready', desc: 'Natural intent alignment' },
                    ].map((note) => (
                      <div key={note.label} className="rounded-xl border border-white/[0.08] bg-[#18181E] p-2.5 space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-zinc-400">{note.label}</span>
                          <span className="font-mono text-[10px] text-emerald-400">{note.val}</span>
                        </div>
                        <p className="text-[10.5px] text-zinc-200 leading-snug">{note.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 1: REALISTIC LINE-BY-LINE REWRITE DIFF EDITOR             */}
          {/* =============================================================== */}
          {activeSlide === 1 && (
            <div className="bg-[#141519] min-h-[420px] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-200">
                  homepage-hero.copy &mdash; Rewrite Diff
                </span>
                <div className="flex items-center gap-2 font-mono text-[10px] tabular-nums">
                  <span className="text-rose-400">-2 vague blocks</span>
                  <span className="text-emerald-400">+2 conversion blocks</span>
                </div>
              </div>

              {/* Unified Code-Style Copy Diff */}
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0E12] font-mono text-[11px]">
                {/* Removed Lines */}
                <div className="border-b border-white/[0.06] bg-rose-500/[0.09] px-3.5 py-2.5 text-rose-200/90 space-y-1">
                  <div className="flex gap-2.5">
                    <span className="text-rose-400 select-none">-</span>
                    <span className="line-through opacity-80">
                      We provide high-quality, professional solutions tailored to your unique business needs.
                    </span>
                  </div>
                  <div className="flex gap-2.5">
                    <span className="text-rose-400 select-none">-</span>
                    <span className="line-through opacity-80">
                      Contact us today to learn more about our world-class team and services!
                    </span>
                  </div>
                </div>

                {/* Added Lines */}
                <div className="bg-emerald-500/[0.08] px-3.5 py-3 text-emerald-100 space-y-1.5">
                  <div className="flex gap-2.5">
                    <span className="text-emerald-400 select-none">+</span>
                    <span>
                      Clear homepage, About, and service page copy built around how your buyers actually evaluate and choose a partner.
                    </span>
                  </div>
                  <div className="flex gap-2.5">
                    <span className="text-emerald-400 select-none">+</span>
                    <span>
                      Request a free content consultation &mdash; we review your current pages and map what to keep, refresh, or rewrite.
                    </span>
                  </div>
                </div>
              </div>

              {/* Diff Quality Improvements */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Clarity Score', val: '96/100', delta: '+41 pts' },
                  { label: 'Filler Removed', val: '100%', delta: 'Zero clichés' },
                  { label: 'CTA Specificity', val: 'High', delta: 'Clear next step' },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/[0.08] bg-[#1B1C22] p-3">
                    <p className="font-mono text-[10px] text-zinc-400">{m.label}</p>
                    <p className="mt-1 font-heading text-base font-semibold text-white tabular-nums">{m.val}</p>
                    <p className="font-mono text-[10px] text-emerald-400">{m.delta}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 2: REALISTIC SERVICE PAGE WIREFRAME + COPY JOBS           */}
          {/* =============================================================== */}
          {activeSlide === 2 && (
            <div className="bg-[#15161B] min-h-[420px] p-4 sm:p-5 grid sm:grid-cols-12 gap-4">
              {/* Left Mini Visual Wireframe Scroll */}
              <div className="sm:col-span-5 rounded-xl border border-white/[0.08] bg-[#0D0E12] p-3 space-y-2.5">
                <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                  Visual Page Flow
                </p>
                <div className="rounded-lg bg-purple-600/20 border border-purple-500/35 p-2.5 space-y-1">
                  <div className="h-2 w-3/4 rounded bg-white/80" />
                  <div className="h-1.5 w-full rounded bg-zinc-400/50" />
                  <div className="h-3.5 w-16 rounded-full bg-purple-500 mt-1.5" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-[#181920] border border-white/[0.06] p-2 space-y-1">
                    <div className="h-1.5 w-10 rounded bg-purple-400/70" />
                    <div className="h-1.5 w-full rounded bg-zinc-500/40" />
                  </div>
                  <div className="rounded-lg bg-[#181920] border border-white/[0.06] p-2 space-y-1">
                    <div className="h-1.5 w-10 rounded bg-purple-400/70" />
                    <div className="h-1.5 w-full rounded bg-zinc-500/40" />
                  </div>
                </div>
                <div className="rounded-lg bg-[#181920] border border-white/[0.06] p-2 space-y-1.5">
                  <div className="h-1.5 w-1/2 rounded bg-white/60" />
                  <div className="h-1.5 w-full rounded bg-emerald-400/40" />
                  <div className="h-1.5 w-5/6 rounded bg-emerald-400/40" />
                </div>
                <div className="rounded-lg bg-[#181920] border border-white/[0.06] p-2 space-y-1">
                  <div className="h-1.5 w-2/3 rounded bg-white/60" />
                  <div className="h-1.5 w-full rounded bg-zinc-500/40" />
                </div>
                <div className="rounded-lg bg-purple-600/15 border border-purple-500/30 p-2 flex items-center justify-between">
                  <div className="h-2 w-1/2 rounded bg-white/75" />
                  <div className="h-3.5 w-12 rounded-full bg-purple-500" />
                </div>
              </div>

              {/* Right Section-by-Section Copy Role */}
              <div className="sm:col-span-7 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Every Section Has One Clear Job
                </p>
                {[
                  { n: '01', name: 'Hero & Value Proposition', job: 'Identifies offer, audience & primary CTA immediately.' },
                  { n: '02', name: 'Scope & Key Deliverables', job: 'Breaks down what is included without ambiguity.' },
                  { n: '03', name: 'Evidence & Process Proof', job: 'Builds credibility with real workflow & examples.' },
                  { n: '04', name: 'Objection-Handling FAQs', job: 'Answers pricing, timeline & revision questions upfront.' },
                  { n: '05', name: 'Stage-Matched Conversion CTA', job: 'Guides ready visitors to consult or request a quote.' },
                ].map((s) => (
                  <div key={s.n} className="rounded-xl border border-white/[0.07] bg-[#1B1C22] px-3 py-2 flex items-start gap-2.5">
                    <span className="font-mono text-[10px] text-purple-400 pt-0.5 tabular-nums">{s.n}</span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-medium text-white">{s.name}</p>
                      <p className="text-[10.5px] text-zinc-400 leading-snug">{s.job}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 3: VISUAL MULTI-PAGE SITEMAP & CONSISTENCY TREE           */}
          {/* =============================================================== */}
          {activeSlide === 3 && (
            <div className="bg-[#15161B] min-h-[420px] p-4 sm:p-5 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Root Node */}
                <div className="mx-auto max-w-xs rounded-xl border border-purple-500/45 bg-purple-600/15 p-3 text-center">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-purple-300">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    MASTER BRAND VOICE &amp; HOMEPAGE (/)
                  </div>
                  <p className="mt-1 text-xs font-medium text-white">
                    Core Positioning &middot; Value Prop &middot; Primary Navigation
                  </p>
                </div>

                {/* SVG Connector Lines */}
                <svg viewBox="0 0 400 28" className="w-full h-7" aria-hidden="true">
                  <path d="M200 0 L200 14 M55 14 L345 14 M55 14 L55 28 M152 14 L152 28 M248 14 L248 28 M345 14 L345 28" stroke="rgba(168,85,247,0.45)" strokeWidth="1.5" fill="none" />
                </svg>

                {/* 4 Connected Core Pages */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { path: '/about', name: 'About', role: 'Trust & Story' },
                    { path: '/services', name: 'Services', role: 'Offer Clarity' },
                    { path: '/pricing', name: 'Pricing', role: 'Scope Fit' },
                    { path: '/contact', name: 'Contact', role: 'Conversion' },
                  ].map((node) => (
                    <div key={node.path} className="rounded-xl border border-white/[0.08] bg-[#1C1D24] p-2.5 text-center space-y-1">
                      <p className="font-mono text-[9.5px] text-purple-400">{node.path}</p>
                      <p className="text-xs font-medium text-white">{node.name}</p>
                      <p className="text-[10px] text-zinc-400">{node.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cross-Page QA Bar */}
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.08] pt-4">
                {[
                  { label: 'Voice Sync', val: '100% Unified' },
                  { label: 'Internal Links', val: '14 Mapped' },
                  { label: 'SEO Metadata', val: 'All Pages' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2 rounded-lg bg-[#1B1C22] px-2.5 py-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-medium text-white truncate">{stat.val}</p>
                      <p className="font-mono text-[9.5px] text-zinc-400 truncate">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Progress Indicator */}
        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111114] px-4 py-2">
          <span className="font-mono text-[10px] text-zinc-400">
            Discovery &rarr; Messaging &rarr; Page Copy &rarr; Cross-Page QA
          </span>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View ${s.label}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-colors duration-200 cursor-pointer ${activeSlide === idx ? 'w-5 bg-purple-500' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
