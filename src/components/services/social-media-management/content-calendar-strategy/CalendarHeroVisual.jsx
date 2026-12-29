'use client'

import React, { useState, useEffect } from 'react'
import {
  CalendarDays,
  GitBranch,
  CheckCircle2,
  BarChart3,
  ArrowUpRight,
  Clock,
  Layers,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react'

function FacebookLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#0866FF" />
      <path
        d="M15.5 12h-2v7h-3v-7h-1.5v-2.5h1.5v-1.7c0-2 1.2-3.1 3-3.1.9 0 1.6.07 1.8.1v2.1h-1.2c-1 0-1.2.5-1.2 1.2v1.4h2.4l-.3 2.5z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function InstagramLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="calIgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA77" />
          <stop offset="30%" stopColor="#F58529" />
          <stop offset="65%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5.5" stroke="url(#calIgGrad)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" stroke="url(#calIgGrad)" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="#DD2A7B" />
    </svg>
  )
}

function LinkedInLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#0A66C2" />
      <path
        d="M8.5 10v6H6.5v-6h2zm.2-2.5c0 .6-.5 1-1.2 1s-1.2-.4-1.2-1c0-.6.5-1 1.2-1s1.2.4 1.2 1zm8.8 8.5h-2v-3.2c0-.9-.3-1.5-1.2-1.5-.7 0-1 .5-1.2.9v3.8h-2V10h1.9v.8c.3-.5.9-1.2 2.1-1.2 1.5 0 2.4 1 2.4 3v3.4z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function TikTokLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect width="22" height="22" x="1" y="1" rx="5" fill="#09090B" stroke="#27272A" strokeWidth="1" />
      <path
        d="M17.2 8.2a3.7 3.7 0 0 1-2.9-3.2V4.8h-2.6v10.2a2.2 2.2 0 1 1-2.2-2.2c.2 0 .4 0 .6.1v-2.6a4.8 4.8 0 1 0 4.2 4.7V9.8a6.2 6.2 0 0 0 3.6 1.1V8.4c-.2 0-.5-.1-.7-.2z"
        fill="#25F4EE"
        transform="translate(-0.7 -0.5)"
      />
      <path
        d="M17.2 8.2a3.7 3.7 0 0 1-2.9-3.2V4.8h-2.6v10.2a2.2 2.2 0 1 1-2.2-2.2c.2 0 .4 0 .6.1v-2.6a4.8 4.8 0 1 0 4.2 4.7V9.8a6.2 6.2 0 0 0 3.6 1.1V8.4c-.2 0-.5-.1-.7-.2z"
        fill="#FE2C55"
        transform="translate(0.7 0.5)"
      />
      <path
        d="M17.2 8.2a3.7 3.7 0 0 1-2.9-3.2V4.8h-2.6v10.2a2.2 2.2 0 1 1-2.2-2.2c.2 0 .4 0 .6.1v-2.6a4.8 4.8 0 1 0 4.2 4.7V9.8a6.2 6.2 0 0 0 3.6 1.1V8.4c-.2 0-.5-.1-.7-.2z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function YouTubeLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="22" height="16" x="1" y="4" rx="4.5" fill="#FF0000" />
      <polygon points="10,8.2 16.2,12 10,15.8" fill="#FFFFFF" />
    </svg>
  )
}

const PLATFORM_LOGOS = {
  youtube: YouTubeLogo,
  instagram: InstagramLogo,
  facebook: FacebookLogo,
  linkedin: LinkedInLogo,
  tiktok: TikTokLogo,
}

const slides = [
  { id: 'calendar', label: 'Master Calendar' },
  { id: 'repurpose', label: 'Repurposing Map' },
  { id: 'workflow', label: 'Approval Board' },
  { id: 'analytics', label: 'Strategy Insights' },
]

const calendarDays = [
  {
    day: 'MON',
    date: '04',
    time: '10:00 AM',
    platform: 'youtube',
    title: 'Long-Form Product Guide',
    thumb: '/images/case-studies/ferdoush-saleheen/proof-youtube-thumbnails.webp',
    status: 'Published',
  },
  {
    day: 'TUE',
    date: '05',
    time: '11:30 AM',
    platform: 'linkedin',
    title: 'Founder B2B Insight',
    thumb: '/images/studio/studio-02-wide.jpg',
    status: 'Published',
  },
  {
    day: 'WED',
    date: '06',
    time: '6:00 PM',
    platform: 'instagram',
    title: '5-Slide Carousel + Reel',
    thumb: '/images/studio/studio-01-camera.jpg',
    status: 'Scheduled',
  },
  {
    day: 'THU',
    date: '07',
    time: '7:30 PM',
    platform: 'tiktok',
    title: '45s Search-Aware Demo',
    thumb: '/images/studio/studio-02-podcast.jpg',
    status: 'Approved',
  },
  {
    day: 'FRI',
    date: '08',
    time: '4:00 PM',
    platform: 'facebook',
    title: 'Community FAQ Post',
    thumb: '/images/studio/studio-01-set.jpg',
    status: 'Scheduled',
  },
  {
    day: 'SAT',
    date: '09',
    time: '8:00 PM',
    platform: 'youtube',
    title: 'YouTube Shorts Cutdown',
    thumb: '/images/studio/studio-01-camera.jpg',
    status: 'In Review',
  },
]

export default function CalendarHeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 4600)
    return () => clearInterval(timer)
  }, [isPaused])

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[600px] select-none"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-purple-600/[0.11] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-sky-500/[0.08] blur-[90px]"
        aria-hidden="true"
      />

      {/* Realistic Editorial Content Calendar Workspace */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-[#121214] text-[#F4F4F5] shadow-2xl">
        {/* Top App Toolbar with Month Selector + 5 Official Platform Logos */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#18181B] px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-600 text-white">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1.5">
              <ChevronLeft className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              <span className="font-heading text-xs font-semibold text-white whitespace-nowrap">
                April 2026
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </div>
          </div>

          {/* 5 Official Platform Channel Logos */}
          <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#121214] px-2.5 py-1">
            <YouTubeLogo className="h-3.5 w-3.5" />
            <InstagramLogo className="h-3.5 w-3.5" />
            <FacebookLogo className="h-3.5 w-3.5" />
            <LinkedInLogo className="h-3.5 w-3.5" />
            <TikTokLogo className="h-3.5 w-3.5" />
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-purple-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Plus className="h-3 w-3" aria-hidden="true" />
            Plan
          </span>
        </div>

        {/* Workspace View Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Content calendar workspace views"
          className="grid grid-cols-4 border-b border-white/[0.08] bg-[#121214]"
        >
          {[
            { icon: CalendarDays, label: 'Calendar', idx: 0 },
            { icon: GitBranch, label: 'Repurpose', idx: 1 },
            { icon: Layers, label: 'Approvals', idx: 2 },
            { icon: BarChart3, label: 'Insights', idx: 3 },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeIndex === tab.idx
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(tab.idx)}
                className={`relative flex cursor-pointer items-center justify-center gap-1.5 py-2 font-mono text-[11px] transition-colors duration-200 ${
                  isActive
                    ? 'bg-white/[0.03] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.02] hover:text-zinc-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{tab.label}</span>
                {isActive && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-600" />}
              </button>
            )
          })}
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* SLIDE 1: REAL VISUAL CONTENT CALENDAR GRID WITH LOGOS & THUMBNAILS */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {calendarDays.map((item) => {
                  const PlatformLogo = PLATFORM_LOGOS[item.platform]
                  return (
                    <div
                      key={item.date}
                      className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B]"
                    >
                      {/* Calendar Cell Header */}
                      <div className="flex items-center justify-between border-b border-white/[0.06] px-2.5 py-1.5">
                        <span className="font-mono text-[10px] text-zinc-400 tabular-nums">
                          {item.day} <span className="font-semibold text-white">{item.date}</span>
                        </span>
                        <PlatformLogo className="h-3.5 w-3.5 shrink-0" />
                      </div>

                      {/* Real Creative Preview Thumbnail */}
                      <div className="relative h-14 w-full overflow-hidden bg-black">
                        <img
                          src={item.thumb}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute right-1.5 bottom-1 rounded bg-black/80 px-1 py-0.5 font-mono text-[8px] text-zinc-200 tabular-nums">
                          {item.time}
                        </span>
                      </div>

                      {/* Post Title & Status */}
                      <div className="p-2 space-y-1">
                        <div className="truncate text-[11px] font-semibold text-white">
                          {item.title}
                        </div>
                        <div className="flex items-center justify-between text-[9px]">
                          <span
                            className={
                              item.status === 'Published'
                                ? 'font-medium text-emerald-400'
                                : item.status === 'Scheduled'
                                ? 'font-medium text-sky-400'
                                : 'font-medium text-purple-400'
                            }
                          >
                            ● {item.status}
                          </span>
                          <Clock className="h-2.5 w-2.5 text-zinc-500" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* SLIDE 2: REAL 1-TO-5 REPURPOSING MATRIX WITH OFFICIAL LOGOS */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              {/* Source Asset Card */}
              <div className="flex items-center gap-3 rounded-xl border border-purple-600/40 bg-[#18181B] p-2.5">
                <img
                  src="/images/studio/studio-02-podcast.jpg"
                  alt="Core Source Video"
                  className="h-12 w-20 shrink-0 rounded-lg object-cover border border-white/10"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <YouTubeLogo className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-purple-400">
                      Core Source Asset
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-xs font-semibold text-white">
                    1 Long-Form Recording &rarr; 5 Native Platform Formats
                  </div>
                </div>
              </div>

              {/* 5 Platform-Native Rows */}
              <div className="space-y-1.5">
                {[
                  { key: 'youtube', name: 'YouTube', format: '12m Guide + 2 Shorts cutdowns', when: 'Mon · 10:00 AM' },
                  { key: 'instagram', name: 'Instagram', format: 'Reel demo + 5-slide Carousel + Stories', when: 'Wed · 6:00 PM' },
                  { key: 'linkedin', name: 'LinkedIn', format: 'Founder insight + 8-page PDF Doc', when: 'Tue · 11:30 AM' },
                  { key: 'tiktok', name: 'TikTok', format: '45s search-aware hook & tutorial', when: 'Thu · 7:30 PM' },
                  { key: 'facebook', name: 'Facebook', format: 'Community discussion + FAQ post', when: 'Fri · 4:00 PM' },
                ].map((row) => {
                  const Logo = PLATFORM_LOGOS[row.key]
                  return (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#18181B] px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Logo className="h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <span className="text-xs font-semibold text-white">{row.name}</span>
                          <p className="truncate text-[10px] text-zinc-300">{row.format}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-zinc-400 tabular-nums">
                        {row.when}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* SLIDE 3: REAL APPROVAL & PRODUCTION KANBAN BOARD WITH PLATFORM LOGOS */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Production &amp; Approval Board</span>
                <span className="font-mono text-[10px] text-emerald-400">6 Active Tasks</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    col: 'In Production',
                    dot: 'bg-amber-400',
                    cards: [
                      { title: 'Q2 Launch Script', platform: 'youtube', due: 'Apr 06' },
                      { title: 'Product Hook Cut', platform: 'tiktok', due: 'Apr 07' },
                    ],
                  },
                  {
                    col: 'Client Review',
                    dot: 'bg-purple-500',
                    cards: [
                      { title: 'Founder Post #14', platform: 'linkedin', due: 'Apr 05' },
                      { title: 'FAQ Carousel Deck', platform: 'instagram', due: 'Apr 06' },
                    ],
                  },
                  {
                    col: 'Scheduled',
                    dot: 'bg-emerald-400',
                    cards: [
                      { title: 'Case Study Proof', platform: 'facebook', due: 'Apr 08' },
                      { title: 'Shorts Teaser #3', platform: 'youtube', due: 'Apr 09' },
                    ],
                  },
                ].map((lane) => (
                  <div
                    key={lane.col}
                    className="rounded-xl border border-white/[0.08] bg-[#18181B] p-2.5 space-y-2"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-zinc-200">
                      <span className={`h-1.5 w-1.5 rounded-full ${lane.dot}`} />
                      <span className="truncate">{lane.col}</span>
                    </div>
                    {lane.cards.map((c) => {
                      const Logo = PLATFORM_LOGOS[c.platform]
                      return (
                        <div
                          key={c.title}
                          className="rounded-lg border border-white/[0.06] bg-[#121214] p-2 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span className="text-[11px] font-medium leading-snug text-white">
                              {c.title}
                            </span>
                            <Logo className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                          </div>
                          <div className="flex items-center justify-between text-[9px] text-zinc-400">
                            <span className="font-mono tabular-nums">{c.due}</span>
                            <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* SLIDE 4: REAL CROSS-PLATFORM STRATEGY INSIGHTS WITH OFFICIAL LOGOS */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              {/* 5-Platform Output Strip */}
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { key: 'youtube', count: '6', label: 'YT' },
                  { key: 'instagram', count: '14', label: 'IG' },
                  { key: 'facebook', count: '12', label: 'FB' },
                  { key: 'linkedin', count: '10', label: 'LI' },
                  { key: 'tiktok', count: '12', label: 'TT' },
                ].map((ch) => {
                  const Logo = PLATFORM_LOGOS[ch.key]
                  return (
                    <div
                      key={ch.key}
                      className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.08] bg-[#18181B] py-2 px-1"
                    >
                      <Logo className="h-4 w-4" />
                      <span className="text-xs font-bold text-white tabular-nums">{ch.count}</span>
                      <span className="font-mono text-[9px] text-zinc-400">{ch.label} posts</span>
                    </div>
                  )
                })}
              </div>

              {/* SVG Multi-Platform Reach Chart + Pillar Share */}
              <div className="grid grid-cols-12 gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-3">
                <div className="col-span-7">
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-white">Cross-channel reach</span>
                    <span className="inline-flex items-center font-mono text-[10px] text-emerald-400 tabular-nums">
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> +52%
                    </span>
                  </div>
                  <svg viewBox="0 0 210 82" className="w-full h-[84px]" aria-hidden="true">
                    <defs>
                      <linearGradient id="calPurpGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70].map((y) => (
                      <line key={y} x1="0" y1={y} x2="210" y2={y} stroke="#27272A" strokeDasharray="2 3" />
                    ))}
                    <path
                      d="M 0 68 L 35 62 L 70 54 L 105 46 L 140 32 L 175 22 L 210 12 L 210 78 L 0 78 Z"
                      fill="url(#calPurpGrad)"
                    />
                    <path
                      d="M 0 68 L 35 62 L 70 54 L 105 46 L 140 32 L 175 22 L 210 12"
                      fill="none"
                      stroke="#A855F7"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="175" cy="22" r="3.5" fill="#A855F7" stroke="#18181B" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="col-span-5 flex flex-col justify-between border-l border-white/[0.08] pl-3">
                  <div className="text-[11px] font-semibold text-white">Content pillars</div>
                  <div className="space-y-2">
                    {[
                      { label: 'Education', pct: '40%', w: 'w-[80%]', c: 'bg-purple-500' },
                      { label: 'Proof & Cases', pct: '35%', w: 'w-[70%]', c: 'bg-emerald-400' },
                      { label: 'Campaigns', pct: '25%', w: 'w-[50%]', c: 'bg-sky-400' },
                    ].map((p) => (
                      <div key={p.label} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-zinc-400">{p.label}</span>
                          <span className="font-mono text-white tabular-nums">{p.pct}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#121214]">
                          <div className={`h-full rounded-full ${p.c} ${p.w}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slide Controls */}
        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#18181B] px-4 py-2">
          <span className="font-mono text-[10px] text-zinc-400">{slides[activeIndex].label}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${
                  idx === activeIndex ? 'w-6 bg-purple-600' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
