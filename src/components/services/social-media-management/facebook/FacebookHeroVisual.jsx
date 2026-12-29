'use client'

import React, { useState, useEffect } from 'react'
import {
  Search,
  Home,
  Clapperboard,
  Users,
  Bell,
  ThumbsUp,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Globe,
  Phone,
  Video,
  Info,
  Image as ImageIcon,
  Smile,
  Send,
  CheckCircle2,
  Heart,
  TrendingUp,
  PlusCircle,
  LayoutGrid,
  ArrowUpRight,
  Store,
} from 'lucide-react'

const slides = [
  { id: 'page', label: 'Page & Feed' },
  { id: 'reels', label: 'Reels & Planner' },
  { id: 'messenger', label: 'Business Inbox' },
  { id: 'insights', label: 'Meta Business Suite' },
]

export default function FacebookHeroVisual() {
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
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#0866FF]/[0.11] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-purple-600/[0.09] blur-[90px]"
        aria-hidden="true"
      />

      {/* Authentic Facebook Dark-Mode Shell (#18191A / #242526 / #3A3B3C / #0866FF) */}
      <div className="overflow-hidden rounded-2xl border border-[#393A3B] bg-[#18191A] text-[#E4E6EB] shadow-2xl">
        {/* Authentic Facebook Top Navbar (#242526) */}
        <div className="flex items-center justify-between gap-2 border-b border-[#393A3B] bg-[#242526] px-3 py-2 sm:px-4">
          {/* Left: Official Facebook 'f' + Search Pill */}
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0866FF] text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </span>
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#3A3B3C] px-3 py-1.5 text-[11px] text-[#B0B3B8]">
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Search Facebook</span>
            </div>
          </div>

          {/* Center: Authentic Facebook Route Icons */}
          <div role="tablist" aria-label="Facebook views" className="flex items-center gap-0.5">
            {[
              { icon: Home, label: 'Page & Feed', idx: 0 },
              { icon: Clapperboard, label: 'Reels & Planner', idx: 1 },
              { icon: Store, label: 'Business Inbox', idx: 2 },
              { icon: Users, label: 'Meta Business Suite', idx: 3 },
            ].map((nav) => {
              const Icon = nav.icon
              const isActive = activeIndex === nav.idx
              return (
                <button
                  key={nav.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={nav.label}
                  onClick={() => setActiveIndex(nav.idx)}
                  className={`relative flex h-9 w-10 sm:w-12 cursor-pointer items-center justify-center rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-[#2D88FF]'
                      : 'text-[#B0B3B8] hover:bg-[#3A3B3C]/70 hover:text-[#E4E6EB]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
                  {isActive && (
                    <span className="absolute inset-x-1 -bottom-2 h-[3px] rounded-t-full bg-[#2D88FF]" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right: Circular Utility Pills */}
          <div className="flex items-center gap-1.5">
            <span className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-[#3A3B3C] text-[#E4E6EB]">
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(2)}
              aria-label="Open Messenger Inbox"
              className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#3A3B3C] text-[#E4E6EB] transition-colors duration-200 hover:bg-[#4E4F50]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#E41E3F] text-[9px] font-bold text-white">
                2
              </span>
            </button>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#3A3B3C] text-[#E4E6EB]">
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#E41E3F] text-[9px] font-bold text-white">
                5
              </span>
            </span>
            <img
              src="/logo.webp"
              alt="Frame Cipher"
              className="h-8 w-8 rounded-full border border-[#3E4042] bg-[#09090B] object-contain p-1"
            />
          </div>
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* SLIDE 1: AUTHENTIC FACEBOOK PAGE & FEED POST */}
            <div className="w-full shrink-0 bg-[#18191A]">
              <div className="border-b border-[#393A3B] bg-[#242526]">
                <div className="h-24 w-full overflow-hidden bg-[#121214]">
                  <img
                    src="/images/studio/studio-01-set.jpg"
                    alt="Facebook Page Cover"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-4 pb-2.5">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div className="flex items-end gap-3">
                      <div className="-mt-8 h-16 w-16 shrink-0 overflow-hidden rounded-full border-4 border-[#242526] bg-[#09090B] p-1.5 shadow-md">
                        <img src="/logo.webp" alt="Frame Cipher" className="h-full w-full object-contain" />
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[15px] font-bold text-[#E4E6EB]">Frame Cipher</span>
                          <CheckCircle2 className="h-3.5 w-3.5 fill-[#2D88FF] text-[#242526]" aria-hidden="true" />
                        </div>
                        <p className="text-[11px] text-[#B0B3B8]">
                          Marketing Agency · Dhaka, Bangladesh
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#0866FF] px-3 py-1.5 text-[11px] font-semibold text-white">
                        <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        Message
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#3A3B3C] px-2.5 py-1.5 text-[11px] font-semibold text-[#E4E6EB]">
                        <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                        Liked
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-4 border-t border-[#393A3B] pt-2 text-[11px] font-semibold">
                    <span className="border-b-2 border-[#2D88FF] pb-1 text-[#2D88FF]">Posts</span>
                    <span className="pb-1 text-[#B0B3B8]">About</span>
                    <span className="pb-1 text-[#B0B3B8]">Reels</span>
                    <span className="pb-1 text-[#B0B3B8]">Reviews</span>
                    <span className="pb-1 text-[#B0B3B8]">Photos</span>
                  </div>
                </div>
              </div>

              <div className="p-3 sm:p-3.5">
                <div className="overflow-hidden rounded-xl border border-[#393A3B]/70 bg-[#242526]">
                  <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
                    <div className="flex items-center gap-2">
                      <img
                        src="/logo.webp"
                        alt="Frame Cipher"
                        className="h-8 w-8 rounded-full border border-[#393A3B] bg-[#09090B] object-contain p-1"
                      />
                      <div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-[#E4E6EB]">
                          <span>Frame Cipher</span>
                          <CheckCircle2 className="h-3 w-3 fill-[#2D88FF] text-[#242526]" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-[#B0B3B8]">
                          <span>2h</span>
                          <span>·</span>
                          <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                    <MoreHorizontal className="h-4 w-4 text-[#B0B3B8]" aria-hidden="true" />
                  </div>
                  <p className="px-3.5 pb-2 text-xs leading-relaxed text-[#E4E6EB]">
                    Clear Page info, consistent Reels &amp; Feed posts, and timely Messenger replies turn casual visitors into confident inquiries.
                  </p>
                  <div className="h-28 w-full overflow-hidden bg-[#121214]">
                    <img src="/images/studio/studio-01-camera.jpg" alt="Facebook Post Media" className="h-full w-full object-cover" />
                  </div>
                  <div className="px-3.5 py-2">
                    <div className="flex items-center justify-between border-b border-[#393A3B] pb-1.5 text-[11px] text-[#B0B3B8]">
                      <div className="flex items-center gap-1">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0866FF] text-white">
                          <ThumbsUp className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                        </span>
                        <span className="-ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F33E58] text-white">
                          <Heart className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                        </span>
                        <span className="ml-1 tabular-nums">148</span>
                      </div>
                      <span className="tabular-nums">24 comments · 19 shares</span>
                    </div>
                    <div className="grid grid-cols-3 pt-1.5 text-[11px] font-semibold text-[#B0B3B8]">
                      <span className="flex items-center justify-center gap-1.5 py-0.5 text-[#2D88FF]">
                        <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" /> Like
                      </span>
                      <span className="flex items-center justify-center gap-1.5 py-0.5">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Comment
                      </span>
                      <span className="flex items-center justify-center gap-1.5 py-0.5">
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 2: AUTHENTIC FACEBOOK REELS + META PLANNER */}
            <div className="w-full shrink-0 bg-[#18191A] p-3.5 sm:p-4">
              <div className="grid grid-cols-12 gap-3.5 items-stretch">
                {/* Vertical Facebook Reels Frame */}
                <div className="relative col-span-6 aspect-[9/14] overflow-hidden rounded-xl border border-[#393A3B] bg-black">
                  <img src="/images/studio/studio-02-podcast.jpg" alt="Facebook Reel" className="h-full w-full object-cover" />
                  <div className="absolute top-2.5 left-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                    Reels
                  </div>
                  <div className="absolute right-2 bottom-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
                    <div className="flex flex-col items-center gap-0.5">
                      <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">4.2K</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">186</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[9px] tabular-nums">312</span>
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2.5">
                    <div className="flex items-center gap-1.5">
                      <img src="/logo.webp" alt="Frame Cipher" className="h-5 w-5 rounded-full bg-[#09090B] object-contain p-0.5" />
                      <span className="text-[11px] font-semibold text-white">Frame Cipher</span>
                      <span className="text-[10px] font-semibold text-[#2D88FF]">· Follow</span>
                    </div>
                    <p className="mt-1 truncate text-[10px] text-[#E4E6EB]/90">
                      How local brands structure weekly Reels
                    </p>
                  </div>
                </div>

                {/* Right: Meta Business Suite Planner Queue */}
                <div className="col-span-6 flex flex-col justify-between rounded-xl border border-[#393A3B] bg-[#242526] p-3.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#393A3B] pb-2.5">
                      <span className="text-xs font-semibold text-[#E4E6EB]">Content Planner</span>
                      <span className="rounded bg-[#0866FF]/20 px-1.5 py-0.5 text-[10px] font-medium text-[#2D88FF]">
                        This Week
                      </span>
                    </div>
                    <div className="mt-3 space-y-2">
                      {[
                        { day: 'MON', title: 'Product Demo Reel', status: 'Published', color: 'text-[#31A24C]' },
                        { day: 'WED', title: 'Customer FAQ Carousel', status: 'Scheduled', color: 'text-[#2D88FF]' },
                        { day: 'FRI', title: 'Behind-the-Scenes Story', status: 'Approved', color: 'text-[#E4E6EB]' },
                        { day: 'SUN', title: 'Review Proof Post', status: 'In Review', color: 'text-[#B0B3B8]' },
                      ].map((slot) => (
                        <div key={slot.day} className="rounded-lg bg-[#3A3B3C]/60 px-2.5 py-2 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] text-[#B0B3B8]">{slot.day}</span>
                            <span className={`font-medium text-[10px] ${slot.color}`}>{slot.status}</span>
                          </div>
                          <div className="mt-0.5 truncate font-medium text-[#E4E6EB]">{slot.title}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 3: AUTHENTIC META BUSINESS SUITE INBOX (Split Thread List + Messenger Chat) */}
            <div className="w-full shrink-0 bg-[#18191A] p-3.5 sm:p-4">
              <div className="grid grid-cols-12 overflow-hidden rounded-xl border border-[#393A3B] bg-[#242526]">
                {/* Left Thread List */}
                <div className="col-span-4 hidden sm:block border-r border-[#393A3B] p-2 space-y-1.5">
                  <div className="px-2 py-1 text-[11px] font-semibold text-[#E4E6EB]">Inbox · Messenger</div>
                  {[
                    { initials: 'NR', name: 'Nadia Rahman', preview: 'Free Page audit?', active: true },
                    { initials: 'TH', name: 'Tanvir Hasan', preview: 'Pricing for 2 Pages', active: false },
                    { initials: 'MK', name: 'Mehedi Karim', preview: 'Comment replied', active: false },
                  ].map((t) => (
                    <div
                      key={t.name}
                      className={`flex items-center gap-2 rounded-lg p-2 ${
                        t.active ? 'bg-[#0866FF]/20' : 'hover:bg-[#3A3B3C]/50'
                      }`}
                    >
                      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A3B3C] text-[10px] font-bold">
                        {t.initials}
                        {t.active && (
                          <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border border-[#242526] bg-[#31A24C]" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-semibold text-[#E4E6EB]">{t.name}</div>
                        <div className="truncate text-[10px] text-[#B0B3B8]">{t.preview}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Chat Window */}
                <div className="col-span-12 sm:col-span-8 flex flex-col">
                  <div className="flex items-center justify-between border-b border-[#393A3B] px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#3A3B3C] text-[10px] font-bold">
                        NR
                        <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border border-[#242526] bg-[#31A24C]" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-[#E4E6EB]">Nadia Rahman</div>
                        <div className="text-[10px] text-[#31A24C]">Active now</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#2D88FF]">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex-1 space-y-2.5 bg-[#18191A] p-3 min-h-[215px]">
                    <div className="flex items-end gap-1.5">
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#303030] px-3 py-2 text-[11px] leading-relaxed text-[#E4E6EB]">
                        Hi! Do you handle weekly Facebook posts, comments, and Messenger replies?
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0866FF] px-3 py-2 text-[11px] leading-relaxed text-white">
                        Yes! We manage Page optimization, Reels, Feed, reviews, and Messenger workflows.
                      </div>
                    </div>
                    <div className="flex items-end gap-1.5">
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#303030] px-3 py-2 text-[11px] leading-relaxed text-[#E4E6EB]">
                        Can we start with a free Page audit?
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0866FF] px-3 py-2 text-[11px] leading-relaxed text-white">
                        Sure — sending the audit checklist now.
                      </div>
                      <span className="text-[9px] text-[#B0B3B8]">Seen · Assigned to team</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-[#393A3B] bg-[#242526] px-2.5 py-2">
                    <PlusCircle className="h-4 w-4 text-[#2D88FF] shrink-0" aria-hidden="true" />
                    <ImageIcon className="h-4 w-4 text-[#2D88FF] shrink-0" aria-hidden="true" />
                    <div className="flex flex-1 items-center justify-between rounded-full bg-[#3A3B3C] px-3 py-1 text-[11px] text-[#B0B3B8]">
                      <span>Aa</span>
                      <Smile className="h-3.5 w-3.5 text-[#2D88FF]" aria-hidden="true" />
                    </div>
                    <Send className="h-4 w-4 text-[#2D88FF] shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 4: REAL META BUSINESS SUITE ANALYTICS DASHBOARD (SVG Area Chart + KPI Tiles) */}
            <div className="w-full shrink-0 bg-[#18191A] p-3.5 sm:p-4 space-y-3">
              {/* Top Meta Insights Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#2D88FF]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#E4E6EB]">
                    Meta Business Suite · Insights
                  </span>
                </div>
                <span className="rounded-md bg-[#242526] border border-[#393A3B] px-2 py-0.5 font-mono text-[10px] text-[#B0B3B8]">
                  Last 28 days
                </span>
              </div>

              {/* 4 Authentic KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Reach', value: '447K', delta: '+68%', active: true },
                  { label: 'Interactions', value: '28.4K', delta: '+42%', active: false },
                  { label: 'Followers', value: '14.2K', delta: '+19%', active: false },
                  { label: 'Messages', value: '618', delta: '+31%', active: false },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className={`rounded-xl border p-2.5 ${
                      kpi.active
                        ? 'border-[#2D88FF]/70 bg-[#242526]'
                        : 'border-[#393A3B] bg-[#242526]'
                    }`}
                  >
                    <div className="text-[10px] text-[#B0B3B8]">{kpi.label}</div>
                    <div className="mt-1 flex items-baseline justify-between gap-1">
                      <span className="text-sm font-bold text-[#E4E6EB] tabular-nums">{kpi.value}</span>
                      <span className="inline-flex items-center text-[10px] font-semibold text-[#31A24C] tabular-nums">
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Real Meta Insights SVG Reach Area Chart */}
              <div className="rounded-xl border border-[#393A3B] bg-[#242526] p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#E4E6EB]">Facebook Reach Trend</span>
                  <span className="text-[10px] text-[#2D88FF]">Organic Reels + Feed</span>
                </div>

                <svg viewBox="0 0 360 110" className="w-full h-[115px] overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="metaReachGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2D88FF" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#2D88FF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Horizontal Gridlines */}
                  {[20, 50, 80].map((y) => (
                    <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#393A3B" strokeDasharray="3 3" strokeWidth="1" />
                  ))}
                  {/* Shaded Area */}
                  <path
                    d="M 0 92 L 36 86 L 72 78 L 108 82 L 144 64 L 180 58 L 216 42 L 252 46 L 288 26 L 324 20 L 360 12 L 360 100 L 0 100 Z"
                    fill="url(#metaReachGrad)"
                  />
                  {/* Smooth Blue Line */}
                  <path
                    d="M 0 92 L 36 86 L 72 78 L 108 82 L 144 64 L 180 58 L 216 42 L 252 46 L 288 26 L 324 20 L 360 12"
                    fill="none"
                    stroke="#2D88FF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Active Peak Data Node */}
                  <circle cx="324" cy="20" r="4" fill="#2D88FF" stroke="#242526" strokeWidth="2" />
                </svg>

                <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#B0B3B8]">
                  <span>Day 1</span>
                  <span>Day 7</span>
                  <span>Day 14</span>
                  <span>Day 21</span>
                  <span>Day 28</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Interactive Slide Indicator Bar */}
        <div className="flex items-center justify-between border-t border-[#393A3B] bg-[#242526] px-4 py-2">
          <span className="font-mono text-[10px] text-[#B0B3B8]">{slides[activeIndex].label}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${
                  idx === activeIndex ? 'w-6 bg-[#2D88FF]' : 'w-1.5 bg-[#3A3B3C] hover:bg-[#B0B3B8]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
