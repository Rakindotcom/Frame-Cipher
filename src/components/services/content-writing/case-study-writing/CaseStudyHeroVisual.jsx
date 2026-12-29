'use client'

import React, { useState, useEffect } from 'react'
import { Check, Quote, ArrowUpRight, ShieldCheck } from 'lucide-react'

const STORIES = [
  {
    id: 'saas',
    tab: 'B2B SaaS',
    company: 'Northstar Logistics',
    industry: 'Enterprise Operations · 14 Regional Hubs',
    headline: 'Cut enterprise onboarding time from 6 weeks to 3.5 weeks',
    metric: '-42%',
    metricLabel: 'Onboarding Cycle Time',
    beforeLabel: 'Before: 6.0 wks',
    afterLabel: 'After: 3.5 wks',
    subMetrics: [
      { value: '3.1x', label: 'Faster handoff' },
      { value: '94%', label: '90-day adoption' },
    ],
    curvePath: 'M 0 68 C 48 64, 88 54, 132 42 C 176 30, 220 20, 280 10',
    areaPath: 'M 0 68 C 48 64, 88 54, 132 42 C 176 30, 220 20, 280 10 L 280 84 L 0 84 Z',
    points: [
      { x: 0, y: 68 },
      { x: 96, y: 52 },
      { x: 192, y: 26 },
      { x: 280, y: 10 },
    ],
    steps: [
      { label: 'Challenge', text: 'Fragmented hub spreadsheets stalled new enterprise rollouts.' },
      { label: 'Process', text: 'Unified intake workflow + weekly hub-lead interviews.' },
      { label: 'Result', text: 'Verified 42% faster onboarding measured across Q2–Q3.' },
    ],
    quote:
      'Every regional hub now runs the exact same handoff standard. We saw measurable time savings within 30 days.',
    author: 'Operations Director, Northstar Logistics',
  },
  {
    id: 'ecommerce',
    tab: 'Ecommerce',
    company: 'Atelier Home',
    industry: 'DTC Retail · Dhaka & UK',
    headline: 'Increased repeat purchase conversion after catalog & retention overhaul',
    metric: '+68%',
    metricLabel: 'Repeat Order Rate',
    beforeLabel: 'Before: 14.2%',
    afterLabel: 'After: 23.9%',
    subMetrics: [
      { value: '+31%', label: 'Cart recovery' },
      { value: '2.4x', label: 'LTV in 6 mos' },
    ],
    curvePath: 'M 0 72 C 54 68, 102 58, 152 38 C 202 22, 238 16, 280 8',
    areaPath: 'M 0 72 C 54 68, 102 58, 152 38 C 202 22, 238 16, 280 8 L 280 84 L 0 84 Z',
    points: [
      { x: 0, y: 72 },
      { x: 96, y: 58 },
      { x: 192, y: 24 },
      { x: 280, y: 8 },
    ],
    steps: [
      { label: 'Challenge', text: 'High one-time acquisition cost with low second-order rate.' },
      { label: 'Process', text: 'Customer interviews uncovered sizing & care-guide friction.' },
      { label: 'Result', text: '68% lift in 90-day repeat orders with lower return volume.' },
    ],
    quote:
      'Turning our customer interviews into structured proof assets immediately improved both sales calls and retention.',
    author: 'Head of Growth, Atelier Home',
  },
  {
    id: 'b2b',
    tab: 'B2B Services',
    company: 'Veridian Advisory',
    industry: 'B2B Consulting · UK & UAE',
    headline: 'Shortened enterprise proposal sign-off with interview-backed proof',
    metric: '2.6x',
    metricLabel: 'Proposal Win Rate',
    beforeLabel: 'Before: 19%',
    afterLabel: 'After: 49%',
    subMetrics: [
      { value: '-18d', label: 'Sales cycle' },
      { value: '5 Assets', label: 'Per interview' },
    ],
    curvePath: 'M 0 70 C 60 66, 110 48, 164 34 C 212 22, 246 14, 280 12',
    areaPath: 'M 0 70 C 60 66, 110 48, 164 34 C 212 22, 246 14, 280 12 L 280 84 L 0 84 Z',
    points: [
      { x: 0, y: 70 },
      { x: 96, y: 51 },
      { x: 192, y: 26 },
      { x: 280, y: 12 },
    ],
    steps: [
      { label: 'Challenge', text: 'Enterprise prospects stalled during final procurement review.' },
      { label: 'Process', text: 'Documented 3 full client engagements with verified ROI.' },
      { label: 'Result', text: 'Decision-makers had concrete peer evidence before sign-off.' },
    ],
    quote:
      'Prospects finally stopped asking if we had handled similar complexity—the case studies answered it before the call.',
    author: 'Managing Partner, Veridian Advisory',
  },
]

export default function CaseStudyHeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORIES.length)
    }, 5800)
    return () => clearInterval(timer)
  }, [paused])

  const story = STORIES[activeIndex]

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle ambient glow behind Bento showcase */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top_right,rgba(147,51,234,0.18),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="space-y-3">
        {/* Top Minimal Story Selector Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#121214] p-1">
            {STORIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors duration-200 cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-purple-600 text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Client-Approved Proof
          </span>
        </div>

        {/* Main Hero Impact Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-6 sm:p-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/60 before:to-transparent">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-zinc-400">
                {story.company} &middot; {story.industry}
              </p>
              <h3 className="mt-2 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white leading-snug">
                {story.headline}
              </h3>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181B]">
              <ArrowUpRight className="h-4 w-4 text-purple-500" aria-hidden="true" />
            </div>
          </div>

          {/* Primary KPI + Modern Smooth Trajectory Curve */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-5 space-y-3">
              <div>
                <p className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums leading-none">
                  {story.metric}
                </p>
                <p className="mt-1.5 font-mono text-xs text-purple-400">
                  {story.metricLabel}
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/[0.08] pt-3">
                {story.subMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-heading text-base font-semibold text-white tabular-nums">
                      {m.value}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean SVG Area Growth Visual */}
            <div className="sm:col-span-7 rounded-xl border border-white/[0.06] bg-[#0D0D10] p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 mb-2 tabular-nums">
                <span>{story.beforeLabel}</span>
                <span className="text-emerald-400 font-medium">{story.afterLabel}</span>
              </div>
              <svg
                viewBox="0 0 280 84"
                className="w-full h-[76px] overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`grad-${story.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9333EA" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Subtle horizontal baseline grid */}
                <line x1="0" y1="24" x2="280" y2="24" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <line x1="0" y1="54" x2="280" y2="54" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

                <path d={story.areaPath} fill={`url(#grad-${story.id})`} />
                <path
                  d={story.curvePath}
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {story.points.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={i === story.points.length - 1 ? 4.5 : 2.5}
                    fill={i === story.points.length - 1 ? '#FFFFFF' : '#A855F7'}
                    stroke="#9333EA"
                    strokeWidth={i === story.points.length - 1 ? 2 : 0}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom 2-Card Bento Split: Narrative Arc + Direct Quote */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          {/* Narrative Structure Card */}
          <div className="sm:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 space-y-3">
            {story.steps.map((step) => (
              <div key={step.label} className="flex items-start gap-2.5">
                <Check
                  className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-zinc-300">
                  <span className="font-medium text-white">{step.label}: </span>
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          {/* Direct Client Quote Card */}
          <div className="sm:col-span-5 flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#18181B] p-5">
            <div>
              <Quote className="h-5 w-5 text-purple-600 mb-2.5" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-zinc-200">
                “{story.quote}”
              </p>
            </div>
            <p className="mt-4 border-t border-white/[0.08] pt-3 font-mono text-[10px] text-zinc-400">
              {story.author}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
