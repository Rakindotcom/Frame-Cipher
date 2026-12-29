'use client'

import React, { useState, useEffect } from 'react'
import {
  Search,
  Users,
  MessageSquare,
  Bell,
  ThumbsUp,
  Repeat2,
  Send,
  MoreHorizontal,
  Globe,
  FileText,
  BarChart3,
  CheckCircle2,
  Building2,
  Lightbulb,
  Heart,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'

const slides = [
  { id: 'company', label: 'Company Page' },
  { id: 'executive', label: 'Executive Profile' },
  { id: 'document', label: 'Document Carousel' },
  { id: 'analytics', label: 'LinkedIn Analytics' },
]

export default function LinkedInHeroVisual() {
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
      {/* Subtle Ambient LinkedIn Blue + Purple Glow */}
      <div
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#0A66C2]/[0.11] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-[#70B5F9]/[0.08] blur-[90px]"
        aria-hidden="true"
      />

      {/* Authentic LinkedIn Dark-Mode Shell (#000000 / #1B1F23 / #38434F / #0A66C2 / #70B5F9) */}
      <div className="overflow-hidden rounded-2xl border border-[#38434F]/80 bg-[#000000] text-[#E9E9E9] shadow-2xl">
        {/* Authentic LinkedIn Top Navigation Bar (#1B1F23) */}
        <div className="flex items-center justify-between gap-2 border-b border-[#38434F]/80 bg-[#1B1F23] px-3 py-1.5 sm:px-4">
          {/* Left: Official LinkedIn 'in' badge + Search */}
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0A66C2] text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </span>
            <div className="hidden sm:flex items-center gap-1.5 rounded-md bg-[#38434F]/60 px-2.5 py-1.5 text-[11px] text-[#FFFFFFB3]">
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Search</span>
            </div>
          </div>

          {/* Center: Authentic LinkedIn Labeled Nav Icons */}
          <div role="tablist" aria-label="LinkedIn views" className="flex items-center gap-1 sm:gap-2">
            {[
              { icon: Building2, label: 'Page', idx: 0 },
              { icon: Users, label: 'Executive', idx: 1 },
              { icon: FileText, label: 'Docs', idx: 2 },
              { icon: BarChart3, label: 'Analytics', idx: 3 },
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
                  className={`relative flex cursor-pointer flex-col items-center justify-center px-2 py-1 text-[10px] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#FFFFFF99] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  <span className="mt-0.5 hidden sm:inline">{nav.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1.5 h-[2px] bg-white" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right: Notifications & Avatar */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-7 w-7 items-center justify-center text-[#FFFFFFB3]">
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#CC1016] text-[9px] font-bold text-white">
                4
              </span>
            </span>
            <img
              src="/logo.webp"
              alt="Frame Cipher LinkedIn"
              className="h-7 w-7 rounded-full border border-[#38434F] bg-[#09090B] object-contain p-0.5"
            />
          </div>
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* SLIDE 1: AUTHENTIC LINKEDIN COMPANY PAGE */}
            <div className="w-full shrink-0 bg-[#000000] p-3.5 sm:p-4 space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#38434F]/80 bg-[#1B1F23]">
                <div className="h-20 w-full overflow-hidden bg-[#121214]">
                  <img
                    src="/images/studio/studio-01-set.jpg"
                    alt="LinkedIn Company Cover"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-4 pb-3">
                  <div className="flex items-end justify-between gap-3">
                    <div className="-mt-7 h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 border-[#1B1F23] bg-[#09090B] p-1.5 shadow-md">
                      <img src="/logo.webp" alt="Frame Cipher" className="h-full w-full object-contain" />
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <span className="rounded-full bg-[#70B5F9] px-3.5 py-1 text-xs font-semibold text-[#000000]">
                        + Follow
                      </span>
                      <span className="rounded-full border border-[#70B5F9] px-3 py-1 text-xs font-semibold text-[#70B5F9]">
                        Visit website
                      </span>
                    </div>
                  </div>

                  <div className="mt-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-heading text-base font-semibold text-white">Frame Cipher</span>
                      <CheckCircle2 className="h-4 w-4 text-[#70B5F9]" aria-hidden="true" />
                    </div>
                    <p className="text-[11px] text-[#FFFFFFB3]">
                      Marketing Services · Dhaka, Bangladesh · 4,820 followers
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center gap-4 border-t border-[#38434F]/70 pt-2 text-[11px] font-semibold">
                    <span className="border-b-2 border-[#37C871] pb-1 text-[#37C871]">Home</span>
                    <span className="pb-1 text-[#FFFFFF99]">About</span>
                    <span className="pb-1 text-[#FFFFFF99]">Posts</span>
                    <span className="pb-1 text-[#FFFFFF99]">Jobs</span>
                    <span className="pb-1 text-[#FFFFFF99]">People</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#38434F]/80 bg-[#1B1F23] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src="/logo.webp" alt="Frame Cipher" className="h-7 w-7 rounded bg-[#09090B] object-contain p-1" />
                    <div>
                      <div className="text-xs font-semibold text-white">Frame Cipher</div>
                      <div className="flex items-center gap-1 text-[10px] text-[#FFFFFF99]">
                        <span>4,820 followers · 3h ·</span>
                        <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-[#FFFFFF99]" aria-hidden="true" />
                </div>
                <p className="text-xs leading-relaxed text-[#E9E9E9]">
                  Coordinating your Company Page with executive leadership profiles builds B2B credibility without sounding like an ad account.
                </p>
                <div className="flex items-center justify-between border-b border-[#38434F]/70 pb-1.5 text-[10px] text-[#FFFFFF99]">
                  <div className="flex items-center gap-1">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#378FE9] text-white">
                      <ThumbsUp className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="-ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5BB5C] text-black">
                      <Lightbulb className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="ml-1 tabular-nums">94</span>
                  </div>
                  <span className="tabular-nums">16 comments · 11 reposts</span>
                </div>
                <div className="grid grid-cols-4 pt-0.5 text-[11px] font-medium text-[#FFFFFF99]">
                  <span className="flex items-center justify-center gap-1 text-[#70B5F9]">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" /> Like
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Comment
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" /> Repost
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" /> Send
                  </span>
                </div>
              </div>
            </div>

            {/* SLIDE 2: AUTHENTIC EXECUTIVE THOUGHT LEADERSHIP POST */}
            <div className="w-full shrink-0 bg-[#000000] p-3.5 sm:p-4 space-y-3">
              <div className="rounded-xl border border-[#38434F]/80 bg-[#1B1F23] p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/testimonials/ferdoush-saleheen.webp"
                      alt="Executive Leader"
                      className="h-11 w-11 rounded-full border border-[#38434F] object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        <span>Founder &amp; Managing Director</span>
                        <span className="font-normal text-[#FFFFFF99]">· 1st</span>
                      </div>
                      <p className="text-[11px] text-[#FFFFFF99]">
                        B2B Growth &amp; Leadership · Dhaka &amp; International
                      </p>
                      <div className="flex items-center gap-1 text-[10px] text-[#FFFFFF80]">
                        <span>1d · Edited ·</span>
                        <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#70B5F9]">+ Follow</span>
                </div>

                <div className="space-y-2 text-xs leading-relaxed text-[#E9E9E9]">
                  <p className="font-medium text-white">
                    Why B2B decision-makers check your founder profile before replying to a proposal:
                  </p>
                  <p className="text-[#FFFFFFCC]">
                    1. Company Pages verify organizational credibility.
                    <br />
                    2. Executive profiles show real judgment and lived industry experience.
                    <br />
                    3. Coordinated together, they warm up high-value sales conversations.
                  </p>
                </div>

                <div className="flex items-center justify-between border-b border-[#38434F]/70 pb-2 text-[10px] text-[#FFFFFF99]">
                  <div className="flex items-center gap-1">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#378FE9] text-white">
                      <ThumbsUp className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="-ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#DF704D] text-white">
                      <Heart className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="-ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5BB5C] text-black">
                      <Lightbulb className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="ml-1 tabular-nums">218</span>
                  </div>
                  <span className="tabular-nums">34 comments · 22 reposts</span>
                </div>

                <div className="grid grid-cols-4 pt-0.5 text-[11px] font-medium text-[#FFFFFF99]">
                  <span className="flex items-center justify-center gap-1 text-[#70B5F9]">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" /> Like
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Comment
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" /> Repost
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" /> Send
                  </span>
                </div>
              </div>
            </div>

            {/* SLIDE 3: AUTHENTIC LINKEDIN DOCUMENT CAROUSEL POST */}
            <div className="w-full shrink-0 bg-[#000000] p-3.5 sm:p-4">
              <div className="overflow-hidden rounded-xl border border-[#38434F]/80 bg-[#1B1F23]">
                <div className="flex items-center justify-between border-b border-[#38434F]/70 px-4 py-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#70B5F9]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-white">
                      B2B LinkedIn Framework.pdf · 8 pages
                    </span>
                  </div>
                  <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-[10px] text-[#FFFFFFCC] tabular-nums">
                    1 / 8
                  </span>
                </div>

                <div className="relative flex min-h-[210px] flex-col justify-between bg-gradient-to-br from-[#0A66C2]/30 via-[#121214] to-purple-600/20 p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#70B5F9]">
                      Document Post
                    </span>
                    <img src="/logo.webp" alt="Frame Cipher" className="h-6 w-6 rounded bg-[#09090B] object-contain p-0.5" />
                  </div>
                  <div className="space-y-2 pr-8">
                    <h4 className="font-heading text-lg sm:text-xl font-semibold leading-snug text-white">
                      Company Page + Executive Profile: The B2B Authority System
                    </h4>
                    <p className="text-xs leading-relaxed text-[#FFFFFFCC]">
                      Structured frameworks, case studies, and buyer checklists built for high dwell time and saves.
                    </p>
                  </div>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white border border-white/15">
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#FFFFFFB3]">
                    <span>Swipe slides &rarr;</span>
                    <span className="font-mono text-[#70B5F9]">PDF Carousel</span>
                  </div>
                </div>

                <div className="h-1 w-full bg-[#38434F]">
                  <div className="h-full w-1/4 bg-[#70B5F9]" />
                </div>

                <div className="grid grid-cols-4 px-3 py-2 text-[11px] font-medium text-[#FFFFFF99]">
                  <span className="flex items-center justify-center gap-1 text-[#70B5F9]">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" /> Like
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Comment
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" /> Repost
                  </span>
                  <span className="flex items-center justify-center gap-1">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" /> Send
                  </span>
                </div>
              </div>
            </div>

            {/* SLIDE 4: REAL LINKEDIN ANALYTICS DASHBOARD (KPIs + SVG Trend + Visitor Job Functions) */}
            <div className="w-full shrink-0 bg-[#000000] p-3.5 sm:p-4 space-y-3">
              {/* Analytics Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[11px] font-semibold">
                  <span className="border-b-2 border-[#37C871] pb-1 text-[#37C871]">Content</span>
                  <span className="pb-1 text-[#FFFFFF99]">Visitors</span>
                  <span className="pb-1 text-[#FFFFFF99]">Followers</span>
                  <span className="pb-1 text-[#FFFFFF99]">Leads</span>
                </div>
                <span className="rounded border border-[#38434F] bg-[#1B1F23] px-2 py-0.5 font-mono text-[10px] text-[#FFFFFFB3]">
                  Last 30 days
                </span>
              </div>

              {/* 4 Authentic LinkedIn KPI Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Impressions', val: '84.2K', delta: '+64%', active: true },
                  { label: 'Engagement', val: '6.8%', delta: '+2.1%', active: false },
                  { label: 'Page visits', val: '3,420', delta: '+48%', active: false },
                  { label: 'Followers', val: '+612', delta: '+39%', active: false },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className={`rounded-xl border p-2.5 ${
                      kpi.active
                        ? 'border-[#70B5F9]/80 bg-[#1B1F23]'
                        : 'border-[#38434F]/70 bg-[#1B1F23]'
                    }`}
                  >
                    <div className="text-[10px] text-[#FFFFFF99]">{kpi.label}</div>
                    <div className="mt-1 flex items-baseline justify-between gap-1">
                      <span className="text-sm font-bold text-white tabular-nums">{kpi.val}</span>
                      <span className="inline-flex items-center text-[10px] font-semibold text-[#37C871] tabular-nums">
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* SVG Impressions Chart + Visitor Job Function Demographics */}
              <div className="grid grid-cols-12 gap-3 rounded-xl border border-[#38434F]/80 bg-[#1B1F23] p-3">
                <div className="col-span-7">
                  <div className="mb-1.5 text-[11px] font-semibold text-white">
                    Organic impressions
                  </div>
                  <svg viewBox="0 0 210 85" className="w-full h-[85px]" aria-hidden="true">
                    <defs>
                      <linearGradient id="liBlueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#70B5F9" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#70B5F9" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70].map((y) => (
                      <line key={y} x1="0" y1={y} x2="210" y2={y} stroke="#38434F" strokeDasharray="2 3" />
                    ))}
                    <path
                      d="M 0 74 L 30 68 L 60 60 L 90 54 L 120 42 L 150 34 L 180 20 L 210 12 L 210 80 L 0 80 Z"
                      fill="url(#liBlueGrad)"
                    />
                    <path
                      d="M 0 74 L 30 68 L 60 60 L 90 54 L 120 42 L 150 34 L 180 20 L 210 12"
                      fill="none"
                      stroke="#70B5F9"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="180" cy="20" r="3.5" fill="#70B5F9" stroke="#1B1F23" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="col-span-5 flex flex-col justify-between border-l border-[#38434F]/70 pl-3">
                  <div className="text-[11px] font-semibold text-white">Visitor job functions</div>
                  <div className="space-y-2">
                    {[
                      { label: 'Founders & C-Suite', pct: '38%', w: 'w-[78%]', c: 'bg-[#70B5F9]' },
                      { label: 'Marketing & Sales', pct: '31%', w: 'w-[64%]', c: 'bg-[#37C871]' },
                      { label: 'Ops & Engineering', pct: '22%', w: 'w-[46%]', c: 'bg-purple-500' },
                    ].map((demo) => (
                      <div key={demo.label} className="space-y-1">
                        <div className="flex justify-between gap-1 text-[10px]">
                          <span className="truncate text-[#FFFFFFB3]">{demo.label}</span>
                          <span className="font-mono text-white tabular-nums">{demo.pct}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#000000]">
                          <div className={`h-full rounded-full ${demo.c} ${demo.w}`} />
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
        <div className="flex items-center justify-between border-t border-[#38434F]/80 bg-[#1B1F23] px-4 py-2">
          <span className="font-mono text-[10px] text-[#FFFFFFB3]">{slides[activeIndex].label}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${
                  idx === activeIndex ? 'w-6 bg-[#70B5F9]' : 'w-1.5 bg-[#38434F] hover:bg-[#FFFFFFB3]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
