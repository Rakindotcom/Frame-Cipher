'use client'

import React, { useState, useEffect } from 'react'
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Calendar,
  Download,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Layers,
  BarChart3,
  FileSpreadsheet,
  Target,
} from 'lucide-react'

function FacebookLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#0866FF" />
      <path
        d="M16.67 15.47l.53-3.47h-3.33V9.75c0-.95.46-1.87 1.95-1.87h1.51V4.93s-1.37-.23-2.68-.23c-2.73 0-4.52 1.66-4.52 4.66V12H7.09v3.47h3.04v8.38a12.1 12.1 0 003.74 0v-8.38h2.8z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function InstagramLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="repIgGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#repIgGrad)" />
      <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
    </svg>
  )
}

function LinkedInLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M7.5 18H4.8V9.5h2.7V18zM6.15 8.35a1.56 1.56 0 110-3.12 1.56 1.56 0 010 3.12zM19.2 18h-2.7v-4.14c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19V18h-2.7V9.5h2.59v1.16h.04c.36-.68 1.24-1.4 2.56-1.4 2.74 0 3.24 1.8 3.24 4.14V18h-.06z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function TikTokLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#000000" />
      <path
        d="M16.6 8.2c-1.1-.8-1.8-2-2-3.4h-2.4v10.1c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2 1-2.2 2.2-2.2c.2 0 .5 0 .7.1V10.3c-.2 0-.5-.1-.7-.1-2.5 0-4.6 2.1-4.6 4.6s2.1 4.6 4.6 4.6 4.6-2.1 4.6-4.6V9.7c1 .7 2.2 1.1 3.5 1.1V8.5c-.6 0-1.1-.1-1.5-.3z"
        fill="#25F4EE"
        transform="translate(-0.7,-0.5)"
      />
      <path
        d="M16.6 8.2c-1.1-.8-1.8-2-2-3.4h-2.4v10.1c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2 1-2.2 2.2-2.2c.2 0 .5 0 .7.1V10.3c-.2 0-.5-.1-.7-.1-2.5 0-4.6 2.1-4.6 4.6s2.1 4.6 4.6 4.6 4.6-2.1 4.6-4.6V9.7c1 .7 2.2 1.1 3.5 1.1V8.5c-.6 0-1.1-.1-1.5-.3z"
        fill="#FE2C55"
        transform="translate(0.7,0.5)"
      />
      <path
        d="M16.6 8.2c-1.1-.8-1.8-2-2-3.4h-2.4v10.1c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2 1-2.2 2.2-2.2c.2 0 .5 0 .7.1V10.3c-.2 0-.5-.1-.7-.1-2.5 0-4.6 2.1-4.6 4.6s2.1 4.6 4.6 4.6 4.6-2.1 4.6-4.6V9.7c1 .7 2.2 1.1 3.5 1.1V8.5c-.6 0-1.1-.1-1.5-.3z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function YouTubeLogo({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0000" />
      <polygon points="10,8.8 16.2,12 10,15.2" fill="#FFFFFF" />
    </svg>
  )
}

const SLIDES = [
  { id: 'overview', label: 'Executive KPI', icon: BarChart3 },
  { id: 'split', label: 'Organic vs Paid', icon: Layers },
  { id: 'content', label: 'Content Audit', icon: FileSpreadsheet },
  { id: 'actions', label: 'Next Actions', icon: Target },
]

export default function ReportingHeroVisual() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Main Reporting Suite Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111216] shadow-2xl">
        {/* Top Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#16171D] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            </div>
            <span className="ml-1 font-mono text-[11px] font-medium text-zinc-200">
              Framecipher Analytics &middot; Monthly Report
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#0D0E12] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
              <Calendar className="h-3 w-3 text-purple-500" aria-hidden="true" />
              Last 30 Days
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-purple-600/20 px-2 py-0.5 font-mono text-[10px] text-purple-300">
              <Download className="h-3 w-3" aria-hidden="true" />
              PDF + Walkthrough
            </span>
          </div>
        </div>

        {/* Connected Channels Strip + Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#13141A] px-4 py-2">
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => {
              const Icon = s.icon
              const isActive = activeSlide === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  <span>{s.label}</span>
                </button>
              )
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            <FacebookLogo className="h-3.5 w-3.5" />
            <InstagramLogo className="h-3.5 w-3.5" />
            <LinkedInLogo className="h-3.5 w-3.5" />
            <TikTokLogo className="h-3.5 w-3.5" />
            <YouTubeLogo className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Viewport Body */}
        <div className="min-h-[385px] p-4 sm:p-5">
          {/* SLIDE 0: EXECUTIVE KPI OVERVIEW */}
          {activeSlide === 0 && (
            <div className="space-y-4">
              {/* 4 KPI Tiles */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: 'Total Reach', val: '482.6K', delta: '+18.4%', up: true },
                  { label: 'Eng. Rate', val: '5.84%', delta: '+1.2%', up: true },
                  { label: 'Web Sessions', val: '14,290', delta: '+24.1%', up: true },
                  { label: 'Tracked Leads', val: '318', delta: '+19.5%', up: true },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-white/[0.07] bg-[#181920] p-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {kpi.label}
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-white tabular-nums">
                      {kpi.val}
                    </p>
                    <span className="mt-0.5 inline-flex items-center gap-0.5 font-mono text-[10px] text-emerald-400 tabular-nums">
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                      {kpi.delta} MoM
                    </span>
                  </div>
                ))}
              </div>

              {/* Multi-Series SVG Area Chart */}
              <div className="rounded-xl border border-white/[0.07] bg-[#16171E] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div>
                    <p className="text-xs font-medium text-white">
                      Cross-Platform Reach vs. Website Sessions
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400">
                      30-day consolidated trend &middot; UTM + GA4 verified
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    <span className="inline-flex items-center gap-1 text-purple-300">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      Reach
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Sessions
                    </span>
                  </div>
                </div>

                <svg viewBox="0 0 420 128" className="w-full h-[124px]" role="img" aria-label="30-day cross-platform reach and website sessions chart">
                  <defs>
                    <linearGradient id="repPurpleFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9333EA" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#9333EA" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="repEmeraldFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Gridlines */}
                  {[20, 50, 80, 110].map((y) => (
                    <line
                      key={y}
                      x1="28"
                      y1={y}
                      x2="412"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 3"
                    />
                  ))}

                  {/* Y-axis ticks */}
                  <text x="2" y="23" fill="#71717A" fontSize="8" fontFamily="monospace">500K</text>
                  <text x="2" y="53" fill="#71717A" fontSize="8" fontFamily="monospace">350K</text>
                  <text x="2" y="83" fill="#71717A" fontSize="8" fontFamily="monospace">200K</text>
                  <text x="2" y="113" fill="#71717A" fontSize="8" fontFamily="monospace">50K</text>

                  {/* Reach Area + Line */}
                  <path
                    d="M32 96 L82 88 L132 76 L182 82 L232 60 L282 52 L332 36 L408 22 L408 110 L32 110 Z"
                    fill="url(#repPurpleFill)"
                  />
                  <path
                    d="M32 96 L82 88 L132 76 L182 82 L232 60 L282 52 L332 36 L408 22"
                    fill="none"
                    stroke="#A855F7"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Sessions Area + Line */}
                  <path
                    d="M32 104 L82 100 L132 94 L182 95 L232 82 L282 76 L332 66 L408 54 L408 110 L32 110 Z"
                    fill="url(#repEmeraldFill)"
                  />
                  <path
                    d="M32 104 L82 100 L132 94 L182 95 L232 82 L282 76 L332 66 L408 54"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Peak Highlight Dot */}
                  <circle cx="332" cy="36" r="4" fill="#A855F7" stroke="#111216" strokeWidth="2" />
                  <circle cx="408" cy="22" r="4" fill="#A855F7" stroke="#111216" strokeWidth="2" />
                  <circle cx="408" cy="54" r="3.5" fill="#34D399" stroke="#111216" strokeWidth="2" />
                </svg>

                {/* Platform Contribution Row */}
                <div className="mt-2.5 grid grid-cols-5 gap-1.5 border-t border-white/[0.06] pt-2.5">
                  {[
                    { name: 'FB', val: '142K', Logo: FacebookLogo },
                    { name: 'IG', val: '128K', Logo: InstagramLogo },
                    { name: 'LI', val: '54K', Logo: LinkedInLogo },
                    { name: 'TT', val: '112K', Logo: TikTokLogo },
                    { name: 'YT', val: '46.6K', Logo: YouTubeLogo },
                  ].map(({ name, val, Logo }) => (
                    <div
                      key={name}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-[#111216] px-1.5 py-1.5"
                    >
                      <Logo className="h-3.5 w-3.5 shrink-0" />
                      <span className="font-mono text-[10px] text-zinc-200 tabular-nums">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 1: ORGANIC VS PAID SPLIT */}
          {activeSlide === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-500/20 bg-[#181920] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      Organic Social
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">68% of Reach</span>
                  </div>
                  <p className="mt-1.5 font-heading text-xl font-semibold text-white tabular-nums">
                    328.2K <span className="text-xs font-normal text-zinc-400">reach</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-300 tabular-nums">
                    6.4% Eng. Rate &middot; 194 Tracked Leads
                  </p>
                </div>

                <div className="rounded-xl border border-purple-500/25 bg-[#181920] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-purple-300">
                      Paid Campaigns
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">32% of Reach</span>
                  </div>
                  <p className="mt-1.5 font-heading text-xl font-semibold text-white tabular-nums">
                    154.4K <span className="text-xs font-normal text-zinc-400">reach</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-300 tabular-nums">
                    3.9% CTR &middot; 124 Tracked Leads
                  </p>
                </div>
              </div>

              {/* Channel-by-Channel Stacked Contribution Bars */}
              <div className="rounded-xl border border-white/[0.07] bg-[#16171E] p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-white">
                    Channel Contribution (Organic vs. Paid)
                  </p>
                  <span className="font-mono text-[10px] text-zinc-400">
                    Context preserved per channel
                  </span>
                </div>

                {[
                  { name: 'Facebook', Logo: FacebookLogo, org: 58, paid: 42, leads: '112 leads' },
                  { name: 'Instagram', Logo: InstagramLogo, org: 72, paid: 28, leads: '94 leads' },
                  { name: 'LinkedIn', Logo: LinkedInLogo, org: 84, paid: 16, leads: '61 leads' },
                  { name: 'TikTok', Logo: TikTokLogo, org: 90, paid: 10, leads: '29 leads' },
                  { name: 'YouTube', Logo: YouTubeLogo, org: 100, paid: 0, leads: '22 leads' },
                ].map(({ name, Logo, org, paid, leads }) => (
                  <div key={name} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                        <Logo className="h-3.5 w-3.5" />
                        {name}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 tabular-nums">
                        {org}% Org / {paid}% Paid &middot; <span className="text-zinc-200">{leads}</span>
                      </span>
                    </div>
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#0D0E12]">
                      <div className="bg-emerald-400/90" style={{ width: `${org}%` }} />
                      {paid > 0 && <div className="bg-purple-500/90" style={{ width: `${paid}%` }} />}
                    </div>
                  </div>
                ))}

                <p className="border-t border-white/[0.06] pt-2 font-mono text-[10px] text-zinc-400">
                  Attribution note: Tracked UTM/GA4 actions separated from inferred view-through impact.
                </p>
              </div>
            </div>
          )}

          {/* SLIDE 2: CONTENT PERFORMANCE AUDIT (TOP + UNDERPERFORMING) */}
          {activeSlide === 2 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white">
                  Content Performance Breakdown &mdash; Winners &amp; Gaps
                </p>
                <span className="font-mono text-[10px] text-zinc-400">
                  34 Posts Analyzed
                </span>
              </div>

              <div className="space-y-2">
                {[
                  {
                    Logo: InstagramLogo,
                    title: 'Product Comparison Carousel (FAQ Pillar)',
                    format: 'Carousel',
                    metric: '8.9% Eng &middot; 412 Saves',
                    impact: '46 DMs',
                    status: 'top',
                  },
                  {
                    Logo: LinkedInLogo,
                    title: 'Founder Case Study Breakdown (PDF)',
                    format: 'Document',
                    metric: '6.2% CTR &middot; 18.4K Imp',
                    impact: '28 Inquiries',
                    status: 'top',
                  },
                  {
                    Logo: YouTubeLogo,
                    title: 'Complete Setup Walkthrough (11:24)',
                    format: 'Long-Form',
                    metric: '54% Avg Retention',
                    impact: '390 Clicks',
                    status: 'top',
                  },
                  {
                    Logo: TikTokLogo,
                    title: 'Generic Trend Audio Promo Clip',
                    format: 'Short Video',
                    metric: '1.1% Eng &middot; 2.4s Drop-off',
                    impact: 'Low Intent',
                    status: 'weak',
                  },
                ].map((item) => {
                  const Logo = item.Logo
                  const isWeak = item.status === 'weak'
                  return (
                    <div
                      key={item.title}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                        isWeak
                          ? 'border-amber-500/25 bg-amber-500/[0.04]'
                          : 'border-white/[0.07] bg-[#181920]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <Logo className="h-4 w-4 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                            {item.format} &middot;{' '}
                            <span dangerouslySetInnerHTML={{ __html: item.metric }} />
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium ${
                            isWeak
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          {isWeak ? (
                            <TrendingDown className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          )}
                          {item.impact}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#16171E] p-3 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[11px] leading-relaxed text-zinc-300">
                  <span className="font-medium text-white">Diagnosis:</span> Trend-only promo clips underperformed educational problem-solution posts by 4.2x on inquiries. Reallocating next month&apos;s production slots.
                </p>
              </div>
            </div>
          )}

          {/* SLIDE 3: 4-LAYER ANALYTICS & NEXT-MONTH ACTION PLAN */}
          {activeSlide === 3 && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { step: '01', q: 'What Happened?', a: 'Sessions +24.1%, saves +38%, promo reels -19%.' },
                  { step: '02', q: 'Why Did It Happen?', a: 'FAQ carousels & YouTube chapters matched buyer search.' },
                  { step: '03', q: 'What Does It Mean?', a: 'High-intent education converts 3x better than broad trends.' },
                  { step: '04', q: 'What Changes Next?', a: 'Shift 40% of next calendar into proof & FAQ formats.' },
                ].map((layer) => (
                  <div
                    key={layer.step}
                    className="rounded-xl border border-white/[0.07] bg-[#181920] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-purple-400">{layer.step}</span>
                      <Sparkles className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs font-medium text-white">{layer.q}</p>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-300">{layer.a}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#16171E] p-3.5 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Next-Month Recommendations Feed
                </p>
                {[
                  { tag: 'REPEAT', color: 'text-emerald-300 bg-emerald-500/15', text: 'Scale FAQ Carousels & LinkedIn Document case studies (2x/wk)' },
                  { tag: 'TEST', color: 'text-purple-300 bg-purple-500/15', text: 'Test 3-second problem hooks on TikTok & Reels demos' },
                  { tag: 'REDUCE', color: 'text-amber-300 bg-amber-500/15', text: 'Cut generic trend-audio promos with low retention' },
                ].map((rec) => (
                  <div key={rec.tag} className="flex items-center gap-2.5 text-[11px]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold ${rec.color}`}>
                      {rec.tag}
                    </span>
                    <span className="text-zinc-200 truncate">{rec.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Progress Indicator */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#14151B] px-4 py-2">
          <span className="font-mono text-[10px] text-zinc-400">
            Performance &rarr; Learning &rarr; Planning &rarr; Content
          </span>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View ${s.label}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-colors duration-200 ${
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
