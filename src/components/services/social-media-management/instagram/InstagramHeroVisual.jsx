'use client'

import React, { useState, useEffect } from 'react'
import {
  Home,
  Search,
  PlusSquare,
  Grid3x3,
  Clapperboard,
  Send,
  Heart,
  MessageCircle,
  Bookmark,
  MoreHorizontal,
  Link2,
  CheckCircle2,
  Camera,
  Music2,
  BarChart3,
  Plus,
  UserSquare2,
  ArrowUpRight,
} from 'lucide-react'

const slides = [
  { id: 'profile', label: 'Profile & Grid' },
  { id: 'reels', label: 'Reels & Reach' },
  { id: 'feed', label: 'Feed & Stories' },
  { id: 'insights', label: 'Instagram Insights' },
]

export default function InstagramHeroVisual() {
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
      {/* Subtle Ambient Instagram Aura */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#DD2A7B]/[0.09] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-[#8134AF]/[0.10] blur-[90px]"
        aria-hidden="true"
      />

      {/* Authentic Instagram True-Black OLED Dark Mode (#000000 / #121212 / #262626) */}
      <div className="overflow-hidden rounded-2xl border border-[#262626] bg-[#000000] text-[#FFFFFF] shadow-2xl">
        {/* Authentic Instagram Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#262626] bg-[#000000] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="igHeaderGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FEDA77" />
                  <stop offset="30%" stopColor="#F58529" />
                  <stop offset="65%" stopColor="#DD2A7B" />
                  <stop offset="100%" stopColor="#8134AF" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="url(#igHeaderGrad)" strokeWidth="2.1" />
              <circle cx="12" cy="12" r="4.2" stroke="url(#igHeaderGrad)" strokeWidth="2.1" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igHeaderGrad)" />
            </svg>
            <span className="font-heading text-sm font-semibold tracking-tight text-white">
              framecipher
            </span>
            <CheckCircle2 className="h-3.5 w-3.5 fill-[#0095F6] text-black shrink-0" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setActiveIndex(3)}
              aria-label="Instagram Insights"
              className="cursor-pointer text-white transition-opacity duration-200 hover:opacity-80"
            >
              <BarChart3 className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(2)}
              aria-label="Activity"
              className="relative cursor-pointer text-white transition-opacity duration-200 hover:opacity-80"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#ED4956]" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(3)}
              aria-label="Direct Messages"
              className="relative cursor-pointer text-white transition-opacity duration-200 hover:opacity-80"
            >
              <Send className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
              <span className="absolute -top-1 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ED4956] text-[9px] font-bold text-white">
                3
              </span>
            </button>
          </div>
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* SLIDE 1: AUTHENTIC INSTAGRAM BUSINESS PROFILE & FLUSH 3-COL GRID */}
            <div className="w-full shrink-0 bg-[#000000] p-4 space-y-3">
              {/* Avatar + Posts/Followers/Following Metric Row */}
              <div className="flex items-center gap-5">
                <div className="shrink-0 rounded-full bg-gradient-to-tr from-[#FEDA77] via-[#DD2A7B] to-[#8134AF] p-[2.5px]">
                  <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-black bg-[#09090B] p-1.5">
                    <img src="/logo.webp" alt="Frame Cipher" className="h-full w-full object-contain" />
                  </div>
                </div>
                <div className="grid flex-1 grid-cols-3 text-center">
                  <div>
                    <div className="text-sm font-bold text-white tabular-nums">142</div>
                    <div className="text-[11px] text-[#A8A8A8]">Posts</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white tabular-nums">18.4K</div>
                    <div className="text-[11px] text-[#A8A8A8]">Followers</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white tabular-nums">214</div>
                    <div className="text-[11px] text-[#A8A8A8]">Following</div>
                  </div>
                </div>
              </div>

              {/* Bio + Professional Dashboard Pill */}
              <div className="space-y-1">
                <div className="text-xs font-semibold text-white">Frame Cipher · Marketing Agency</div>
                <p className="text-[11px] leading-snug text-[#E0E0E0]">
                  Instagram Strategy, Reels, Carousels &amp; DM Systems for Bangladesh &amp; Global Brands.
                </p>
                <div className="flex items-center gap-1 text-[11px] text-[#E0F1FF]">
                  <Link2 className="h-3 w-3 text-[#0095F6]" aria-hidden="true" />
                  <span>framecipher.com/services</span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
                <span className="rounded-lg bg-[#0095F6] py-1.5 text-center text-white">Follow</span>
                <span className="rounded-lg bg-[#262626] py-1.5 text-center text-white">Message</span>
                <span className="rounded-lg bg-[#262626] py-1.5 text-center text-white">Contact</span>
              </div>

              {/* Profile Tabs (Grid / Reels / Tagged) */}
              <div className="grid grid-cols-3 border-t border-[#262626] pt-2">
                <div className="flex items-center justify-center border-b-2 border-white pb-1.5 text-white">
                  <Grid3x3 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-center pb-1.5 text-[#A8A8A8]">
                  <Clapperboard className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-center pb-1.5 text-[#A8A8A8]">
                  <UserSquare2 className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              {/* Flush 3-Col Grid (1px gutter) */}
              <div className="grid grid-cols-3 gap-[2px] -mt-2">
                {[
                  { src: '/images/studio/studio-01-set.jpg', isReel: true, views: '48.2K' },
                  { src: '/images/studio/studio-01-camera.jpg', isReel: false, views: '' },
                  { src: '/images/studio/studio-02-podcast.jpg', isReel: true, views: '124K' },
                ].map((post, pIdx) => (
                  <div key={pIdx} className="relative aspect-[4/5] overflow-hidden bg-[#121212]">
                    <img src={post.src} alt={`Post ${pIdx + 1}`} className="h-full w-full object-cover" />
                    {post.isReel && (
                      <span className="absolute top-1.5 right-1.5 text-white drop-shadow">
                        <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                    {post.views && (
                      <span className="absolute bottom-1 left-1.5 font-mono text-[9px] font-semibold text-white drop-shadow tabular-nums">
                        ▷ {post.views}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* SLIDE 2: AUTHENTIC INSTAGRAM REELS + REEL INSIGHTS */}
            <div className="w-full shrink-0 bg-[#000000] p-4">
              <div className="grid grid-cols-12 gap-3.5 items-stretch">
                {/* 9:16 Reels Player */}
                <div className="relative col-span-6 aspect-[9/14] overflow-hidden rounded-xl border border-[#262626] bg-[#121212]">
                  <img src="/images/studio/studio-02-podcast.jpg" alt="Instagram Reel" className="h-full w-full object-cover" />
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold drop-shadow">Reels</span>
                    <Camera className="h-4 w-4 drop-shadow" aria-hidden="true" />
                  </div>
                  <div className="absolute right-2 bottom-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
                    <div className="flex flex-col items-center gap-0.5">
                      <Heart className="h-4 w-4 fill-[#ED4956] text-[#ED4956]" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">12.4K</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">348</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">1.9K</span>
                    </div>
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-2.5 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <img src="/logo.webp" alt="Frame Cipher" className="h-5 w-5 rounded-full bg-[#09090B] object-contain p-0.5" />
                      <span className="text-[11px] font-semibold text-white">framecipher</span>
                      <span className="rounded border border-white/50 px-1.5 py-0.5 text-[9px] text-white">Follow</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[#E0E0E0]">
                      <Music2 className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Original Audio · Studio Cut</span>
                    </div>
                    <div className="h-[2px] w-full rounded-full bg-white/25 pt-0.5">
                      <div className="h-full w-3/5 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                {/* Right: Authentic Reel Insights Sheet (#121212) */}
                <div className="col-span-6 flex flex-col justify-between rounded-xl border border-[#262626] bg-[#121212] p-3.5">
                  <div className="space-y-3">
                    <div className="border-b border-[#262626] pb-2 text-xs font-semibold text-white">
                      Reel Insights
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Plays', val: '124.6K' },
                        { label: 'Accounts reached', val: '98.2K' },
                        { label: 'Shares', val: '1,940' },
                        { label: 'Saves', val: '2,310' },
                      ].map((stat) => (
                        <div key={stat.label} className="rounded-lg bg-[#262626]/70 p-2">
                          <div className="text-[10px] text-[#A8A8A8]">{stat.label}</div>
                          <div className="mt-0.5 text-xs font-bold text-white tabular-nums">{stat.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Watch Time Retention Bar */}
                  <div className="space-y-1.5 border-t border-[#262626] pt-3">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#A8A8A8]">Avg. watch time</span>
                      <span className="font-semibold text-white tabular-nums">0:29 / 0:34</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#262626]">
                      <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]" />
                    </div>
                    <p className="text-[10px] text-[#A8A8A8]">
                      84% non-follower discovery reach
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 3: AUTHENTIC INSTAGRAM STORIES & CAROUSEL FEED */}
            <div className="w-full shrink-0 bg-[#000000] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-1">
                {[
                  { label: 'Your story', img: '/logo.webp', isAdd: true },
                  { label: 'Behind', img: '/images/studio/studio-01-set.jpg' },
                  { label: 'Poll Q&A', img: '/images/studio/studio-01-camera.jpg' },
                  { label: 'Launch', img: '/images/studio/studio-02-wide.jpg' },
                  { label: 'Reviews', img: '/images/studio/studio-02-podcast.jpg' },
                ].map((story) => (
                  <div key={story.label} className="flex flex-col items-center gap-1 min-w-0">
                    <div className="relative rounded-full bg-gradient-to-tr from-[#FEDA77] via-[#DD2A7B] to-[#8134AF] p-[2px]">
                      <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-black bg-[#121212]">
                        <img
                          src={story.img}
                          alt={story.label}
                          className={`h-full w-full ${story.isAdd ? 'object-contain p-1.5' : 'object-cover'}`}
                        />
                      </div>
                      {story.isAdd && (
                        <span className="absolute right-0 bottom-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-black bg-[#0095F6] text-white">
                          <Plus className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <span className="truncate w-14 text-center text-[10px] text-[#A8A8A8]">{story.label}</span>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#121212]">
                <div className="flex items-center justify-between px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img src="/logo.webp" alt="Frame Cipher" className="h-7 w-7 rounded-full border border-[#262626] bg-[#09090B] object-contain p-1" />
                    <span className="text-xs font-semibold text-white">framecipher</span>
                    <CheckCircle2 className="h-3 w-3 fill-[#0095F6] text-black" aria-hidden="true" />
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-[#A8A8A8]" aria-hidden="true" />
                </div>
                <div className="relative h-36 w-full overflow-hidden bg-black">
                  <img src="/images/studio/studio-01-camera.jpg" alt="Carousel Post" className="h-full w-full object-cover" />
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white tabular-nums">
                    1/5
                  </span>
                </div>
                <div className="px-3 py-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5 text-white">
                      <Heart className="h-4 w-4 fill-[#ED4956] text-[#ED4956]" aria-hidden="true" />
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0095F6]" />
                      <span className="h-1 w-1 rounded-full bg-[#A8A8A8]/50" />
                      <span className="h-1 w-1 rounded-full bg-[#A8A8A8]/50" />
                      <span className="h-1 w-1 rounded-full bg-[#A8A8A8]/50" />
                    </div>
                    <Bookmark className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] leading-snug text-[#E0E0E0]">
                    <span className="font-semibold text-white">framecipher</span> Educational carousel structured for saves, shares, and DM inquiries.
                  </p>
                </div>
              </div>
            </div>

            {/* SLIDE 4: REAL INSTAGRAM PROFESSIONAL DASHBOARD & INSIGHTS (Donut Chart + Format Bars) */}
            <div className="w-full shrink-0 bg-[#000000] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Professional Dashboard · Insights</span>
                <span className="rounded-md bg-[#262626] px-2 py-0.5 font-mono text-[10px] text-[#A8A8A8]">
                  Last 30 days
                </span>
              </div>

              {/* Authentic Instagram Donut Ring Chart (Followers vs Non-followers) */}
              <div className="grid grid-cols-12 gap-3 rounded-xl border border-[#262626] bg-[#121212] p-3.5 items-center">
                <div className="col-span-5 flex flex-col items-center justify-center">
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle cx="50" cy="50" r="38" fill="none" stroke="#262626" strokeWidth="10" />
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#DD2A7B"
                        strokeWidth="10"
                        strokeDasharray="176 239"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#0095F6"
                        strokeWidth="10"
                        strokeDasharray="52 239"
                        strokeDashoffset="-182"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <div className="text-sm font-bold text-white tabular-nums">182K</div>
                      <div className="text-[9px] text-[#A8A8A8]">Reached</div>
                    </div>
                  </div>
                </div>

                <div className="col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#E0E0E0]">
                      <span className="h-2 w-2 rounded-full bg-[#DD2A7B]" />
                      Non-followers
                    </span>
                    <span className="font-semibold text-white tabular-nums">74.2%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#E0E0E0]">
                      <span className="h-2 w-2 rounded-full bg-[#0095F6]" />
                      Followers
                    </span>
                    <span className="font-semibold text-white tabular-nums">25.8%</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#262626] pt-2 text-[11px]">
                    <span className="text-[#A8A8A8]">Accounts engaged</span>
                    <span className="inline-flex items-center font-semibold text-emerald-400 tabular-nums">
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> 14.8K (+54%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Authentic Reach by Content Type Horizontal Bars */}
              <div className="rounded-xl border border-[#262626] bg-[#121212] p-3.5 space-y-2.5">
                <div className="text-xs font-semibold text-white">Reach by content type</div>
                {[
                  { label: 'Reels', pct: '84%', width: 'w-[84%]', color: 'bg-[#DD2A7B]' },
                  { label: 'Carousels', pct: '62%', width: 'w-[62%]', color: 'bg-[#0095F6]' },
                  { label: 'Stories', pct: '45%', width: 'w-[45%]', color: 'bg-[#F58529]' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#E0E0E0]">{bar.label}</span>
                      <span className="font-mono text-[#A8A8A8] tabular-nums">{bar.pct}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#262626]">
                      <div className={`h-full rounded-full ${bar.color} ${bar.width}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Authentic Instagram 5-Slot Bottom Navigation Bar */}
        <div
          role="tablist"
          aria-label="Instagram bottom navigation"
          className="grid grid-cols-5 items-center border-t border-[#262626] bg-[#000000] px-2 py-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 2}
            aria-label="Feed & Stories"
            onClick={() => setActiveIndex(2)}
            className={`flex cursor-pointer items-center justify-center py-0.5 transition-colors duration-200 ${
              activeIndex === 2 ? 'text-white' : 'text-[#A8A8A8] hover:text-white'
            }`}
          >
            <Home className="h-5 w-5" strokeWidth={activeIndex === 2 ? 2.4 : 1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 3}
            aria-label="Instagram Insights"
            onClick={() => setActiveIndex(3)}
            className={`flex cursor-pointer items-center justify-center py-0.5 transition-colors duration-200 ${
              activeIndex === 3 ? 'text-white' : 'text-[#A8A8A8] hover:text-white'
            }`}
          >
            <Search className="h-5 w-5" strokeWidth={activeIndex === 3 ? 2.4 : 1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Next Instagram View"
            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
            className="flex cursor-pointer items-center justify-center py-0.5 text-[#A8A8A8] transition-colors duration-200 hover:text-white"
          >
            <PlusSquare className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 1}
            aria-label="Reels"
            onClick={() => setActiveIndex(1)}
            className={`flex cursor-pointer items-center justify-center py-0.5 transition-colors duration-200 ${
              activeIndex === 1 ? 'text-white' : 'text-[#A8A8A8] hover:text-white'
            }`}
          >
            <Clapperboard className="h-5 w-5" strokeWidth={activeIndex === 1 ? 2.4 : 1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === 0}
            aria-label="Profile & Grid"
            onClick={() => setActiveIndex(0)}
            className="flex cursor-pointer items-center justify-center py-0.5"
          >
            <img
              src="/logo.webp"
              alt="Profile"
              className={`h-6 w-6 rounded-full bg-[#09090B] object-contain p-0.5 ${
                activeIndex === 0 ? 'ring-2 ring-white' : 'ring-1 ring-[#363636]'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
