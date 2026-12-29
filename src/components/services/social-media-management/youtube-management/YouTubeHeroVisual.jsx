'use client'

import React, { useState, useEffect } from 'react'
import {
  Search,
  Mic,
  Play,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Clapperboard,
  BarChart3,
  CheckCircle2,
  Bell,
  Home,
  Video,
  MessageSquare,
  LayoutDashboard,
  ArrowUpRight,
} from 'lucide-react'

const slides = [
  { id: 'channel', label: 'Channel Home' },
  { id: 'watch', label: 'Watch & SEO' },
  { id: 'shorts', label: 'YouTube Shorts' },
  { id: 'studio', label: 'YouTube Studio' },
]

const realtimeBars = [38, 45, 52, 48, 60, 74, 68, 82, 90, 76, 85, 96, 88, 79, 92, 100]

export default function YouTubeHeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused])

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[600px] select-none"
    >
      {/* Subtle Ambient YouTube Red + Purple Glow */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#FF0000]/[0.09] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-[#3EA6FF]/[0.08] blur-[90px]"
        aria-hidden="true"
      />

      {/* Authentic YouTube Achromatic Dark-Mode Shell (#0F0F0F / #212121 / #272727 / #FF0000) */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-[#0F0F0F] text-[#F1F1F1] shadow-2xl">
        {/* Authentic YouTube Top Header with Centered Search & Mic */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.10] bg-[#0F0F0F] px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-6 w-8 shrink-0 items-center justify-center rounded-md bg-[#FF0000] text-white">
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
            </span>
            <span className="font-heading text-sm font-semibold tracking-tight text-white">
              YouTube
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 flex-1 max-w-[260px]">
            <div className="flex flex-1 items-center overflow-hidden rounded-full border border-[#303030] bg-[#121212]">
              <span className="flex-1 px-3 py-1 text-[11px] text-[#AAAAAA] truncate">Search</span>
              <span className="flex h-7 w-10 items-center justify-center border-l border-[#303030] bg-[#222222] text-[#F1F1F1]">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#272727] text-[#F1F1F1]">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Bell className="h-4 w-4 text-[#F1F1F1]" aria-hidden="true" />
            <img
              src="/logo.webp"
              alt="Frame Cipher YouTube"
              className="h-7 w-7 rounded-full border border-white/15 bg-[#09090B] object-contain p-0.5"
            />
          </div>
        </div>

        {/* Authentic YouTube Filter Chip Bar */}
        <div
          role="tablist"
          aria-label="YouTube views"
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none border-b border-white/[0.08] bg-[#0F0F0F] px-3.5 py-2"
        >
          {[
            { icon: Home, label: 'Channel Home', idx: 0 },
            { icon: Video, label: 'Watch & SEO', idx: 1 },
            { icon: Clapperboard, label: 'Shorts', idx: 2 },
            { icon: BarChart3, label: 'YouTube Studio', idx: 3 },
          ].map((nav) => {
            const Icon = nav.icon
            const isActive = activeIndex === nav.idx
            return (
              <button
                key={nav.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(nav.idx)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#F1F1F1] text-[#0F0F0F]'
                    : 'bg-[#272727] text-[#F1F1F1] hover:bg-[#3F3F3F]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{nav.label}</span>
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
            {/* SLIDE 1: AUTHENTIC YOUTUBE CHANNEL HOME */}
            <div className="w-full shrink-0 bg-[#0F0F0F] p-3.5 sm:p-4 space-y-3">
              <div className="h-20 w-full overflow-hidden rounded-xl bg-[#212121]">
                <img src="/images/studio/studio-02-wide.jpg" alt="Channel Banner" className="h-full w-full object-cover" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#09090B] p-1.5">
                    <img src="/logo.webp" alt="Frame Cipher" className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-heading text-sm font-semibold text-[#F1F1F1]">
                        Frame Cipher
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5 fill-[#AAAAAA] text-[#0F0F0F] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="truncate text-[11px] text-[#AAAAAA]">
                      @framecipher · 2.04K subscribers · 64 videos
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#F1F1F1] px-3.5 py-1.5 text-xs font-semibold text-[#0F0F0F]">
                  Subscribe
                </span>
              </div>

              <div className="flex items-center gap-4 border-b border-white/[0.10] pb-1.5 text-[11px] font-medium">
                <span className="border-b-2 border-[#F1F1F1] pb-1.5 text-[#F1F1F1]">Home</span>
                <span className="pb-1.5 text-[#AAAAAA]">Videos</span>
                <span className="pb-1.5 text-[#AAAAAA]">Shorts</span>
                <span className="pb-1.5 text-[#AAAAAA]">Playlists</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    img: '/images/case-studies/ferdoush-saleheen/proof-youtube-thumbnails.webp',
                    title: 'High-CTR Thumbnail & Long-Form Packaging System',
                    meta: '24K views · 5 days ago',
                    duration: '14:28',
                  },
                  {
                    img: '/images/studio/studio-01-camera.jpg',
                    title: 'YouTube Search SEO & Retention Architecture',
                    meta: '18.2K views · 2 weeks ago',
                    duration: '09:42',
                  },
                ].map((vid) => (
                  <div key={vid.title} className="space-y-1.5">
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-[#212121]">
                      <img src={vid.img} alt={vid.title} className="h-full w-full object-cover" />
                      <span className="absolute right-1.5 bottom-1.5 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[10px] text-white tabular-nums">
                        {vid.duration}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-[11px] font-medium leading-snug text-[#F1F1F1]">
                      {vid.title}
                    </p>
                    <p className="text-[10px] text-[#AAAAAA]">{vid.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* SLIDE 2: AUTHENTIC YOUTUBE WATCH PAGE (Ambient Mode + Split Like/Dislike + Description) */}
            <div className="w-full shrink-0 bg-[#0F0F0F] p-3.5 sm:p-4 space-y-2.5">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#FF0000]/20 via-purple-600/20 to-[#3EA6FF]/20 blur-lg"
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-xl bg-black">
                  <img src="/images/studio/studio-02-podcast.jpg" alt="YouTube Player" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-5">
                    <div className="h-1 w-full rounded-full bg-white/30">
                      <div className="h-full w-2/5 rounded-full bg-[#FF0000]" />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-white tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        04:18 / 11:05
                      </span>
                      <span>HD · Chapters</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-heading text-sm font-semibold leading-snug text-[#F1F1F1]">
                  Complete YouTube SEO &amp; Packaging System for Business Channels
                </h4>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-2">
                    <img src="/logo.webp" alt="Frame Cipher" className="h-6 w-6 rounded-full bg-[#09090B] object-contain p-0.5" />
                    <span className="font-semibold text-[#F1F1F1]">Frame Cipher</span>
                    <span className="rounded-full bg-[#F1F1F1] px-3 py-1 font-semibold text-[#0F0F0F]">
                      Subscribe
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center overflow-hidden rounded-full bg-[#272727] text-[#F1F1F1]">
                      <span className="inline-flex items-center gap-1 border-r border-white/15 px-2.5 py-1 tabular-nums">
                        <ThumbsUp className="h-3 w-3" aria-hidden="true" /> 1.4K
                      </span>
                      <span className="inline-flex items-center px-2 py-1">
                        <ThumbsDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#272727] px-2.5 py-1 text-[#F1F1F1]">
                      <Share2 className="h-3 w-3" aria-hidden="true" /> Share
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#212121] px-3 py-2 text-[11px] leading-relaxed text-[#CCCCCC]">
                  <span className="font-semibold text-[#F1F1F1]">108K views · 28 days ·</span>{' '}
                  <span className="font-mono text-[#3EA6FF]">00:00</span> Intro ·{' '}
                  <span className="font-mono text-[#3EA6FF]">02:15</span> Packaging &amp; CTR ·{' '}
                  <span className="font-mono text-[#3EA6FF]">06:40</span> Retention ...more
                </div>
              </div>
            </div>

            {/* SLIDE 3: AUTHENTIC YOUTUBE SHORTS + RETENTION */}
            <div className="w-full shrink-0 bg-[#0F0F0F] p-3.5 sm:p-4">
              <div className="grid grid-cols-12 gap-3.5 items-stretch">
                <div className="relative col-span-6 aspect-[9/14] overflow-hidden rounded-xl border border-white/[0.10] bg-black">
                  <img src="/images/studio/studio-01-camera.jpg" alt="YouTube Short" className="h-full w-full object-cover" />
                  <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-[#FF0000] px-2 py-0.5 text-[10px] font-semibold text-white">
                    <Clapperboard className="h-3 w-3" aria-hidden="true" /> Shorts
                  </div>
                  <div className="absolute right-2 bottom-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
                    <div className="flex flex-col items-center gap-0.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50">
                        <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[9px] tabular-nums">18K</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50">
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[9px] tabular-nums">412</span>
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50">
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-white">@framecipher</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-black">
                        Subscribe
                      </span>
                    </div>
                    <div className="mt-1 text-[10px] text-[#3EA6FF]">
                      ▶ Related video: Full Guide
                    </div>
                  </div>
                </div>

                <div className="col-span-6 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#212121] p-3.5">
                  <div className="space-y-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF0000]">
                      Shorts Analytics
                    </span>
                    <h4 className="font-heading text-sm font-semibold text-[#F1F1F1]">
                      Viewed vs. Swiped Away
                    </h4>
                    <div className="space-y-2 pt-1">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#CCCCCC]">Viewed</span>
                          <span className="font-semibold text-white tabular-nums">78.4%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#0F0F0F]">
                          <div className="h-full w-[78%] rounded-full bg-[#3EA6FF]" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#AAAAAA]">Swiped away</span>
                          <span className="font-mono text-[#AAAAAA] tabular-nums">21.6%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#0F0F0F]">
                          <div className="h-full w-[22%] rounded-full bg-[#3F3F3F]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#0F0F0F] p-2.5 text-[11px] text-[#CCCCCC]">
                    Shorts funnel viewers into related long-form videos &amp; topic playlists.
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 4: REAL YOUTUBE STUDIO CHANNEL ANALYTICS (Left Rail + 3 KPI Tabs + SVG Chart + 48h Realtime Bars) */}
            <div className="w-full shrink-0 bg-[#1F1F1F] p-3 sm:p-3.5">
              <div className="grid grid-cols-12 gap-3">
                {/* Left Mini Studio Sidebar */}
                <div className="col-span-1 hidden sm:flex flex-col items-center gap-3 border-r border-[#333333] pr-2 pt-1 text-[#AAAAAA]">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <Video className="h-4 w-4" aria-hidden="true" />
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#282828] text-[#FF4E45]">
                    <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </div>

                {/* Main Studio Analytics Canvas */}
                <div className="col-span-12 sm:col-span-11 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[11px] font-medium">
                      <span className="border-b-2 border-[#3EA6FF] pb-1 text-[#3EA6FF]">Overview</span>
                      <span className="pb-1 text-[#AAAAAA]">Content</span>
                      <span className="pb-1 text-[#AAAAAA]">Audience</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#AAAAAA]">Last 28 days</span>
                  </div>

                  {/* Iconic 3-Tab KPI Strip (Verified Frame Cipher Client Studio Figures) */}
                  <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-[#333333] bg-[#282828]">
                    {[
                      { label: 'Views', val: '108.9K', delta: '>999%', active: true },
                      { label: 'Watch time (hrs)', val: '15.3K', delta: '>999%', active: false },
                      { label: 'Subscribers', val: '+1.2K', delta: '2,046', active: false },
                    ].map((tab) => (
                      <div
                        key={tab.label}
                        className={`border-r border-[#333333] last:border-r-0 p-2 text-center ${
                          tab.active ? 'border-t-2 border-t-[#3EA6FF] bg-[#1F1F1F]' : ''
                        }`}
                      >
                        <div className="text-[10px] text-[#AAAAAA] truncate">{tab.label}</div>
                        <div className="mt-0.5 text-sm font-bold text-[#F1F1F1] tabular-nums">{tab.val}</div>
                        <div className="inline-flex items-center text-[9px] font-semibold text-emerald-400 tabular-nums">
                          <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" /> {tab.delta}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chart + 48h Realtime Histogram */}
                  <div className="grid grid-cols-12 gap-2.5">
                    {/* YouTube Studio #3EA6FF SVG Line Chart */}
                    <div className="col-span-8 rounded-lg border border-[#333333] bg-[#282828] p-2.5">
                      <svg viewBox="0 0 240 85" className="w-full h-[88px]" aria-hidden="true">
                        <defs>
                          <linearGradient id="ytBlueGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3EA6FF" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#3EA6FF" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {[20, 45, 70].map((y) => (
                          <line key={y} x1="0" y1={y} x2="240" y2={y} stroke="#383838" strokeWidth="1" />
                        ))}
                        <path
                          d="M 0 74 L 30 70 L 60 64 L 90 52 L 120 56 L 150 38 L 180 26 L 210 18 L 240 12 L 240 80 L 0 80 Z"
                          fill="url(#ytBlueGrad)"
                        />
                        <path
                          d="M 0 74 L 30 70 L 60 64 L 90 52 L 120 56 L 150 38 L 180 26 L 210 18 L 240 12"
                          fill="none"
                          stroke="#3EA6FF"
                          strokeWidth="2"
                        />
                        <circle cx="210" cy="18" r="3.5" fill="#3EA6FF" stroke="#282828" strokeWidth="1.5" />
                      </svg>
                    </div>

                    {/* Realtime 48h Blue Bar Histogram */}
                    <div className="col-span-4 flex flex-col justify-between rounded-lg border border-[#333333] bg-[#282828] p-2.5">
                      <div>
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-[#F1F1F1]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3EA6FF]" />
                          Realtime
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-[#F1F1F1] tabular-nums">40.7K</div>
                        <div className="text-[9px] text-[#AAAAAA]">Views · 48h</div>
                      </div>
                      <div className="flex items-end gap-[2px] h-10 pt-1">
                        {realtimeBars.map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className="flex-1 rounded-t-[1px] bg-[#3EA6FF]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slide Controls */}
        <div className="flex items-center justify-between border-t border-white/[0.10] bg-[#0F0F0F] px-4 py-2">
          <span className="font-mono text-[10px] text-[#AAAAAA]">{slides[activeIndex].label}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${
                  idx === activeIndex ? 'w-6 bg-[#FF0000]' : 'w-1.5 bg-white/20 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
