'use client'

import React, { useState, useEffect } from 'react'
import {
  Home,
  Users,
  MessageSquare,
  Search,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Music2,
  Play,
  Pin,
  BarChart3,
  CheckCircle2,
  User,
  Plus,
  ArrowUpRight,
} from 'lucide-react'

const slides = [
  { id: 'fyp', label: 'For You Feed' },
  { id: 'seo', label: 'TikTok Search' },
  { id: 'profile', label: 'Profile & Pinned' },
  { id: 'analytics', label: 'TikTok Studio Analytics' },
]

export default function TikTokHeroVisual() {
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
      {/* Signature TikTok Dual-Tone Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#FE2C55]/[0.09] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-[#25F4EE]/[0.08] blur-[90px]"
        aria-hidden="true"
      />

      {/* Authentic TikTok Dark Mode Shell (#121212 / #000000 / #25F4EE / #FE2C55) */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-[#121212] text-white shadow-2xl">
        {/* Authentic TikTok Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#121212] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                  fill="#25F4EE"
                  transform="translate(-0.8 -0.6)"
                />
                <path
                  d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                  fill="#FE2C55"
                  transform="translate(0.8 0.6)"
                />
                <path
                  d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
            <span className="font-heading text-sm font-semibold tracking-tight text-white">
              TikTok
            </span>
          </div>

          <span className="font-mono text-[11px] text-[#AAAAAA]">
            {slides[activeIndex].label}
          </span>

          <button
            type="button"
            onClick={() => setActiveIndex(1)}
            aria-label="Open TikTok Search"
            className="cursor-pointer text-white transition-opacity duration-200 hover:opacity-80"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* SLIDE 1: AUTHENTIC TIKTOK FOR YOU FEED */}
            <div className="w-full shrink-0 bg-[#000000] p-4">
              <div className="grid grid-cols-12 gap-3.5 items-stretch">
                {/* 9:16 For You Screen */}
                <div className="relative col-span-6 aspect-[9/14] overflow-hidden rounded-xl border border-white/[0.10] bg-[#121212]">
                  <img src="/images/studio/studio-02-podcast.jpg" alt="TikTok For You" className="h-full w-full object-cover" />

                  <div className="absolute top-2.5 inset-x-0 flex items-center justify-center gap-3 text-[11px] font-semibold drop-shadow">
                    <span className="text-white/60">Following</span>
                    <span className="border-b-2 border-white pb-0.5 text-white">For You</span>
                  </div>

                  {/* Right Action Stack + Spinning Sound Disc */}
                  <div className="absolute right-2 bottom-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
                    <div className="relative mb-0.5">
                      <img
                        src="/logo.webp"
                        alt="Frame Cipher"
                        className="h-7 w-7 rounded-full border border-white bg-[#09090B] object-contain p-0.5"
                      />
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FE2C55] text-[9px] font-bold">
                        +
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Heart className="h-4 w-4 fill-[#FE2C55] text-[#FE2C55]" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">48.2K</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">612</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Bookmark className="h-4 w-4 fill-[#FACE15] text-[#FACE15]" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">4.1K</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">1.8K</span>
                    </div>
                    <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-gradient-to-tr from-[#111] via-[#333] to-[#111] [animation:spin_6s_linear_infinite]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FE2C55]" />
                    </span>
                  </div>

                  {/* Bottom Handle + Caption + TikTok Search Bar Pill */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent p-2.5 space-y-1">
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-white">
                      <span>@framecipher</span>
                      <CheckCircle2 className="h-3 w-3 fill-[#25F4EE] text-black" aria-hidden="true" />
                    </div>
                    <p className="text-[10px] leading-snug text-white/90 pr-8">
                      3-second hook + product proof <span className="text-[#25F4EE]">#tiktokseo</span>
                    </p>
                    <div className="flex items-center gap-1 text-[9px] text-white/75">
                      <Music2 className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Original Sound · Brand Cut</span>
                    </div>
                  </div>
                </div>

                {/* Right: Live Retention & Hook Breakdown */}
                <div className="col-span-6 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#1E1E1E] p-3.5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                      <span className="text-xs font-semibold text-white">Video Retention</span>
                      <span className="font-mono text-[10px] text-[#25F4EE]">For You</span>
                    </div>

                    {/* Mini Retention SVG Curve */}
                    <svg viewBox="0 0 180 70" className="w-full h-16" aria-hidden="true">
                      <defs>
                        <linearGradient id="ttRetGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#25F4EE" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#25F4EE" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 0 10 L 30 16 L 60 22 L 90 26 L 120 30 L 150 35 L 180 42 L 180 65 L 0 65 Z"
                        fill="url(#ttRetGrad)"
                      />
                      <path
                        d="M 0 10 L 30 16 L 60 22 L 90 26 L 120 30 L 150 35 L 180 42"
                        fill="none"
                        stroke="#25F4EE"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="flex justify-between font-mono text-[9px] text-[#AAAAAA] tabular-nums">
                      <span>0:00 (100%)</span>
                      <span>0:15 (72%)</span>
                      <span>0:30 (54%)</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-white/[0.08] pt-3 text-[11px]">
                    <div className="flex items-center justify-between rounded-lg bg-[#121212] px-2.5 py-1.5">
                      <span className="text-[#AAAAAA]">Watched full video</span>
                      <span className="font-semibold text-white tabular-nums">41.8%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#121212] px-2.5 py-1.5">
                      <span className="text-[#AAAAAA]">Search query hits</span>
                      <span className="font-semibold text-[#25F4EE] tabular-nums">+14.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 2: AUTHENTIC TIKTOK SEARCH RESULTS */}
            <div className="w-full shrink-0 bg-[#121212] p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-lg bg-[#262626] px-3 py-2">
                <Search className="h-3.5 w-3.5 text-[#AAAAAA] shrink-0" aria-hidden="true" />
                <span className="flex-1 text-xs text-white">product demo tutorial bangladesh</span>
                <span className="text-xs font-semibold text-[#FE2C55]">Search</span>
              </div>

              <div className="flex items-center gap-5 border-b border-white/[0.08] pb-2 text-[11px] font-semibold">
                <span className="border-b-2 border-white pb-1.5 text-white">Top</span>
                <span className="pb-1.5 text-[#AAAAAA]">Videos</span>
                <span className="pb-1.5 text-[#AAAAAA]">Users</span>
                <span className="pb-1.5 text-[#AAAAAA]">Sounds</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    img: '/images/studio/studio-01-camera.jpg',
                    views: '128.4K',
                    caption: 'Step-by-step product demo with spoken & on-screen search terms',
                  },
                  {
                    img: '/images/studio/studio-01-set.jpg',
                    views: '84.9K',
                    caption: 'Answering top buyer comparison questions in 40 seconds',
                  },
                ].map((vid) => (
                  <div key={vid.views} className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#1E1E1E]">
                    <div className="relative h-32 w-full overflow-hidden bg-black">
                      <img src={vid.img} alt={vid.caption} className="h-full w-full object-cover" />
                      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-white tabular-nums">
                        <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                        {vid.views}
                      </span>
                    </div>
                    <p className="p-2.5 text-[11px] leading-snug text-[#E4E6EB]">{vid.caption}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* SLIDE 3: AUTHENTIC CENTERED TIKTOK PROFILE */}
            <div className="w-full shrink-0 bg-[#121212] p-4 space-y-3">
              {/* Centered Identity Header */}
              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#25F4EE] bg-[#09090B] p-1.5">
                  <img src="/logo.webp" alt="Frame Cipher" className="h-full w-full object-contain" />
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-white">
                  <span>@framecipher</span>
                  <CheckCircle2 className="h-3.5 w-3.5 fill-[#25F4EE] text-black" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-5 text-[11px]">
                  <div>
                    <span className="font-bold text-white tabular-nums">84</span>{' '}
                    <span className="text-[#AAAAAA]">Following</span>
                  </div>
                  <div>
                    <span className="font-bold text-white tabular-nums">32.6K</span>{' '}
                    <span className="text-[#AAAAAA]">Followers</span>
                  </div>
                  <div>
                    <span className="font-bold text-white tabular-nums">418K</span>{' '}
                    <span className="text-[#AAAAAA]">Likes</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <span className="rounded-md bg-[#FE2C55] px-5 py-1 text-[11px] font-semibold text-white">
                    Follow
                  </span>
                  <span className="rounded-md bg-[#262626] px-3 py-1 text-[11px] font-semibold text-white">
                    Message
                  </span>
                </div>
              </div>

              {/* 3-Column Pinned Video Grid */}
              <div className="grid grid-cols-3 gap-1">
                {[
                  { label: 'Who we are', views: '142K', img: '/images/studio/studio-01-set.jpg' },
                  { label: 'What we offer', views: '96.4K', img: '/images/studio/studio-01-camera.jpg' },
                  { label: 'Watch first', views: '74.1K', img: '/images/studio/studio-02-wide.jpg' },
                ].map((item) => (
                  <div key={item.label} className="relative aspect-[3/4] overflow-hidden rounded-md bg-black">
                    <img src={item.img} alt={item.label} className="h-full w-full object-cover" />
                    <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 rounded bg-[#FE2C55] px-1.5 py-0.5 text-[9px] font-semibold text-white">
                      <Pin className="h-2.5 w-2.5" aria-hidden="true" /> Pinned
                    </span>
                    <span className="absolute bottom-1.5 left-1.5 font-mono text-[9px] font-semibold text-white drop-shadow tabular-nums">
                      ▷ {item.views}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SLIDE 4: REAL TIKTOK STUDIO ANALYTICS DASHBOARD */}
            <div className="w-full shrink-0 bg-[#121212] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[#25F4EE]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">TikTok Studio · Analytics</span>
                </div>
                <div className="flex items-center gap-1 rounded-md bg-[#1E1E1E] p-0.5 font-mono text-[10px]">
                  <span className="px-1.5 py-0.5 text-[#AAAAAA]">7d</span>
                  <span className="rounded bg-[#262626] px-1.5 py-0.5 text-white">28d</span>
                  <span className="px-1.5 py-0.5 text-[#AAAAAA]">60d</span>
                </div>
              </div>

              {/* 4 Authentic TikTok Studio Metric Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Video views', val: '312K', delta: '+82%', active: true },
                  { label: 'Profile views', val: '9.4K', delta: '+47%', active: false },
                  { label: 'Likes', val: '24.1K', delta: '+61%', active: false },
                  { label: 'Shares', val: '3.8K', delta: '+53%', active: false },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className={`rounded-xl border p-2.5 ${
                      tile.active
                        ? 'border-[#25F4EE]/80 bg-[#1E1E1E]'
                        : 'border-white/[0.08] bg-[#1E1E1E]'
                    }`}
                  >
                    <div className="text-[10px] text-[#AAAAAA]">{tile.label}</div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-sm font-bold text-white tabular-nums">{tile.val}</span>
                      <span className="inline-flex items-center text-[10px] font-semibold text-[#25F4EE] tabular-nums">
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                        {tile.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* SVG Cyan Trend Chart + Traffic Source Breakdown */}
              <div className="grid grid-cols-12 gap-3 rounded-xl border border-white/[0.08] bg-[#1E1E1E] p-3">
                <div className="col-span-7">
                  <div className="mb-1.5 text-[11px] font-semibold text-white">Views trend</div>
                  <svg viewBox="0 0 210 85" className="w-full h-[85px]" aria-hidden="true">
                    <defs>
                      <linearGradient id="ttStudioGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#25F4EE" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#25F4EE" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70].map((y) => (
                      <line key={y} x1="0" y1={y} x2="210" y2={y} stroke="#2E2E2E" strokeDasharray="2 3" />
                    ))}
                    <path
                      d="M 0 72 L 30 66 L 60 58 L 90 62 L 120 40 L 150 32 L 180 18 L 210 10 L 210 80 L 0 80 Z"
                      fill="url(#ttStudioGrad)"
                    />
                    <path
                      d="M 0 72 L 30 66 L 60 58 L 90 62 L 120 40 L 150 32 L 180 18 L 210 10"
                      fill="none"
                      stroke="#25F4EE"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="180" cy="18" r="3.5" fill="#25F4EE" stroke="#1E1E1E" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="col-span-5 flex flex-col justify-between border-l border-white/[0.08] pl-3">
                  <div className="text-[11px] font-semibold text-white">Traffic source</div>
                  <div className="space-y-2">
                    {[
                      { label: 'For You', pct: '76%', w: 'w-[76%]', c: 'bg-[#25F4EE]' },
                      { label: 'Search', pct: '16%', w: 'w-[16%]', c: 'bg-[#FE2C55]' },
                      { label: 'Profile', pct: '8%', w: 'w-[8%]', c: 'bg-white/60' },
                    ].map((src) => (
                      <div key={src.label} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-[#AAAAAA]">{src.label}</span>
                          <span className="font-mono text-white tabular-nums">{src.pct}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#121212]">
                          <div className={`h-full rounded-full ${src.c} ${src.w}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic TikTok 5-Slot Bottom Navigation Bar with Dual-Tone Create (+) */}
        <div
          role="tablist"
          aria-label="TikTok bottom navigation"
          className="grid grid-cols-5 items-center border-t border-white/[0.10] bg-[#000000] px-2 py-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 0}
            onClick={() => setActiveIndex(0)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 py-0.5 text-[10px] transition-colors duration-200 ${
              activeIndex === 0 ? 'text-white font-semibold' : 'text-[#AAAAAA] hover:text-white'
            }`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 1}
            onClick={() => setActiveIndex(1)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 py-0.5 text-[10px] transition-colors duration-200 ${
              activeIndex === 1 ? 'text-white font-semibold' : 'text-[#AAAAAA] hover:text-white'
            }`}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            aria-label="Cycle TikTok view"
            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
            className="flex cursor-pointer items-center justify-center py-0.5"
          >
            <span className="relative inline-flex h-7 w-11 items-center justify-center rounded-lg bg-white text-black shadow-[-3px_0_0_#25F4EE,3px_0_0_#FE2C55]">
              <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 3}
            onClick={() => setActiveIndex(3)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 py-0.5 text-[10px] transition-colors duration-200 ${
              activeIndex === 3 ? 'text-white font-semibold' : 'text-[#AAAAAA] hover:text-white'
            }`}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Studio</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 2}
            onClick={() => setActiveIndex(2)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 py-0.5 text-[10px] transition-colors duration-200 ${
              activeIndex === 2 ? 'text-white font-semibold' : 'text-[#AAAAAA] hover:text-white'
            }`}
          >
            <User className="h-4 w-4" aria-hidden="true" />
            <span>Profile</span>
          </button>
        </div>
      </div>
    </div>
  )
}
