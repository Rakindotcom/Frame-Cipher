'use client'

import React, { useState, useEffect } from 'react'
import { Check, Layers, Compass, Target, ArrowUpRight } from 'lucide-react'

const MODES = [
  { id: 'clusters', label: 'Topic Architecture' },
  { id: 'audit', label: 'Content Audit' },
  { id: 'roadmap', label: 'Priority Roadmap' },
]

export default function ContentStrategyHeroVisual() {
  const [activeMode, setActiveMode] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveMode((prev) => (prev + 1) % MODES.length)
    }, 5800)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top_right,rgba(147,51,234,0.18),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="space-y-3">
        {/* Top Mode Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#121214] p-1">
            {MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMode(idx)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors duration-200 cursor-pointer ${
                  activeMode === idx
                    ? 'bg-purple-600 text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[11px] text-emerald-400">
            Strategy First &middot; System Driven
          </span>
        </div>

        {/* Main Bento Surface */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-6 sm:p-7 min-h-[340px] flex flex-col justify-between before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/60 before:to-transparent">
          {/* VIEW 0: MODERN HUB-AND-SPOKE TOPIC ARCHITECTURE */}
          {activeMode === 0 && (
            <div className="flex-1 flex flex-col justify-between space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-zinc-400">
                    Pillar &amp; Cluster System
                  </p>
                  <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    Connected Topic Authority Architecture
                  </h3>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181B]">
                  <Compass className="h-4 w-4 text-purple-500" aria-hidden="true" />
                </div>
              </div>

              {/* Clean SVG Hub-and-Spoke Graph */}
              <div className="rounded-xl border border-white/[0.06] bg-[#0D0D10] p-4">
                <svg
                  viewBox="0 0 420 150"
                  className="w-full h-[142px]"
                  aria-hidden="true"
                >
                  {/* Connecting Bezier Lines */}
                  <path d="M 210 75 C 145 75, 130 30, 82 30" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1.5" />
                  <path d="M 210 75 C 145 75, 130 120, 82 120" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1.5" />
                  <path d="M 210 75 C 275 75, 290 30, 338 30" fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
                  <path d="M 210 75 C 275 75, 290 120, 338 120" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1.5" />

                  {/* Left Cluster Nodes */}
                  <rect x="6" y="12" width="114" height="36" rx="10" fill="#16161C" stroke="rgba(255,255,255,0.1)" />
                  <text x="18" y="27" fill="#A855F7" fontSize="8.5" fontFamily="monospace">AWARENESS</text>
                  <text x="18" y="40" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Problem Guides</text>

                  <rect x="6" y="102" width="114" height="36" rx="10" fill="#16161C" stroke="rgba(255,255,255,0.1)" />
                  <text x="18" y="117" fill="#A855F7" fontSize="8.5" fontFamily="monospace">EVALUATION</text>
                  <text x="18" y="130" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Comparisons</text>

                  {/* Center Pillar Hub */}
                  <rect x="150" y="46" width="120" height="58" rx="14" fill="#1E1430" stroke="#9333EA" strokeWidth="1.5" />
                  <text x="210" y="68" textAnchor="middle" fill="#D8B4FE" fontSize="8.5" fontFamily="monospace">CORE PILLAR</text>
                  <text x="210" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">Topic Authority</text>
                  <text x="210" y="96" textAnchor="middle" fill="#A1A1AA" fontSize="8.5">Internal Link Hub</text>

                  {/* Right Cluster Nodes */}
                  <rect x="300" y="12" width="114" height="36" rx="10" fill="#16161C" stroke="rgba(52,211,153,0.35)" />
                  <text x="312" y="27" fill="#34D399" fontSize="8.5" fontFamily="monospace">DECISION</text>
                  <text x="312" y="40" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Service Pages</text>

                  <rect x="300" y="102" width="114" height="36" rx="10" fill="#16161C" stroke="rgba(255,255,255,0.1)" />
                  <text x="312" y="117" fill="#A855F7" fontSize="8.5" fontFamily="monospace">SEO + AEO</text>
                  <text x="312" y="130" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Entity Answers</text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {[
                  { value: '4 Stages', label: 'Journey Mapped' },
                  { value: 'Zero Overlap', label: 'Cannibalization Check' },
                  { value: 'SEO + AI', label: 'Intent Aligned' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.06] bg-[#18181B] px-3 py-2.5"
                  >
                    <p className="font-heading text-sm font-semibold text-white">
                      {stat.value}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 1: CONTENT AUDIT & OPPORTUNITY MAP */}
          {activeMode === 1 && (
            <div className="flex-1 flex flex-col justify-between space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-zinc-400">
                    Existing Library Assessment
                  </p>
                  <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    Audit Before Creating New Content
                  </h3>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181B]">
                  <Layers className="h-4 w-4 text-purple-500" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    action: 'Refresh & Expand High-Potential Pages',
                    pct: '41%',
                    bar: 'w-[41%] bg-purple-600',
                    note: 'Update outdated depth & align search intent',
                  },
                  {
                    action: 'Keep & Strengthen Internal Links',
                    pct: '34%',
                    bar: 'w-[34%] bg-emerald-500',
                    note: 'Core performers feeding commercial pages',
                  },
                  {
                    action: 'Consolidate Overlapping Topics',
                    pct: '18%',
                    bar: 'w-[18%] bg-amber-500',
                    note: 'Resolve keyword cannibalization cleanly',
                  },
                  {
                    action: 'Retire or Deprioritize Thin Assets',
                    pct: '7%',
                    bar: 'w-[7%] bg-zinc-500',
                    note: 'Remove dead weight from editorial focus',
                  },
                ].map((row) => (
                  <div key={row.action} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">{row.action}</span>
                      <span className="font-mono text-zinc-300 tabular-nums">{row.pct}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div className={`h-full rounded-full ${row.bar}`} />
                    </div>
                    <p className="text-[11px] text-zinc-400">{row.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 2: PRIORITY CONTENT ROADMAP */}
          {activeMode === 2 && (
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-zinc-400">
                    Ranked Execution Sequence
                  </p>
                  <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    What to Build First, Next &amp; Later
                  </h3>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181B]">
                  <Target className="h-4 w-4 text-purple-500" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    tier: 'P1',
                    title: 'Commercial & Decision-Stage Pages',
                    meta: 'High Business Value · Month 1',
                    desc: 'Service pages, comparison guides & objection-handling assets.',
                  },
                  {
                    tier: 'P1',
                    title: 'Existing High-Impression Refreshes',
                    meta: 'Fastest Impact · Month 1–2',
                    desc: 'Expand pages already ranking on page 2 with stronger briefs.',
                  },
                  {
                    tier: 'P2',
                    title: 'Core Pillar & Supporting Topic Clusters',
                    meta: 'Authority Build · Month 2–4',
                    desc: 'Structured educational hubs mapped to buyer questions & AEO.',
                  },
                  {
                    tier: 'P3',
                    title: 'Cross-Channel Repurposing & Distribution',
                    meta: 'Compounding Reach · Ongoing',
                    desc: 'Adapt pillar insights into email, social & sales enablement.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-3.5"
                  >
                    <span className="shrink-0 rounded-md bg-purple-600/20 border border-purple-500/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-purple-300 tabular-nums">
                      {item.tier}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-white truncate">
                          {item.title}
                        </p>
                        <span className="hidden sm:inline font-mono text-[10px] text-zinc-400 shrink-0">
                          {item.meta}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-300 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom 2-Card Bento Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-4 flex items-start gap-3">
            <Check
              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <div>
              <p className="font-heading text-xs font-semibold text-white">
                Production-Ready Briefs
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                Intent, entities, structure &amp; internal links defined before writing.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#18181B] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-heading text-xs font-semibold text-white">
                Built for Real Capacity
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                Sustainable cadence aligned to team &amp; goals.
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-purple-500 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
