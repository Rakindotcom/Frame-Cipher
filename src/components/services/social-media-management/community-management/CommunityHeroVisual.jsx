'use client'

import React, { useState, useEffect } from 'react'
import {
  Inbox,
  Star,
  ShieldAlert,
  BarChart3,
  Send,
  CheckCircle2,
  ArrowUpRight,
  AlertTriangle,
  Clock,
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
        <linearGradient id="commIgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA77" />
          <stop offset="30%" stopColor="#F58529" />
          <stop offset="65%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5.5" stroke="url(#commIgGrad)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" stroke="url(#commIgGrad)" strokeWidth="2" />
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

function GoogleLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.4 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.6 1.2 6.6l4 3.1c.9-2.9 3.6-4.9 6.8-4.9z" />
    </svg>
  )
}

const LOGOS = {
  facebook: FacebookLogo,
  instagram: InstagramLogo,
  linkedin: LinkedInLogo,
  tiktok: TikTokLogo,
  youtube: YouTubeLogo,
  google: GoogleLogo,
}

const slides = [
  { id: 'inbox', label: 'Omnichannel Inbox' },
  { id: 'reviews', label: 'Reviews Care' },
  { id: 'escalation', label: 'Escalation & Safety' },
  { id: 'insights', label: 'Response Analytics' },
]

export default function CommunityHeroVisual() {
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
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-purple-600/[0.10] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 right-2 -z-10 h-44 w-44 rounded-full bg-emerald-500/[0.08] blur-[90px]"
        aria-hidden="true"
      />

      {/* Realistic Omnichannel Community Management Desk */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-[#121214] text-[#F4F4F5] shadow-2xl">
        {/* Top App Bar with All 6 Connected Channel Logos */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#18181B] px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-600 text-white">
              <Inbox className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="font-heading text-xs font-semibold text-white">
                Community Desk
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live Monitoring
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#121214] px-2.5 py-1">
            <FacebookLogo className="h-3.5 w-3.5" />
            <InstagramLogo className="h-3.5 w-3.5" />
            <LinkedInLogo className="h-3.5 w-3.5" />
            <TikTokLogo className="h-3.5 w-3.5" />
            <YouTubeLogo className="h-3.5 w-3.5" />
            <GoogleLogo className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Workspace View Tabs */}
        <div
          role="tablist"
          aria-label="Community management desk views"
          className="grid grid-cols-4 border-b border-white/[0.08] bg-[#121214]"
        >
          {[
            { icon: Inbox, label: 'Inbox', idx: 0 },
            { icon: Star, label: 'Reviews', idx: 1 },
            { icon: ShieldAlert, label: 'Triage', idx: 2 },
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
            {/* SLIDE 1: UNIFIED OMNICHANNEL INBOX */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4">
              <div className="grid grid-cols-12 overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B]">
                {/* Left Thread Queue */}
                <div className="col-span-5 border-r border-white/[0.08] p-2 space-y-1.5">
                  {[
                    { name: 'Farhan A.', ch: 'facebook', msg: 'Dhaka delivery time?', active: true },
                    { name: 'sara.style', ch: 'instagram', msg: 'Size chart for Reel #4', active: false },
                    { name: 'R. Chowdhury', ch: 'linkedin', msg: 'B2B proposal inquiry', active: false },
                    { name: '@arif_bd', ch: 'tiktok', msg: 'Price & showroom?', active: false },
                  ].map((t) => {
                    const Logo = LOGOS[t.ch]
                    return (
                      <div
                        key={t.name}
                        className={`flex items-start gap-2 rounded-lg p-2 ${
                          t.active ? 'bg-purple-600/20 border border-purple-600/40' : 'bg-[#121214]/60'
                        }`}
                      >
                        <Logo className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-semibold text-white">{t.name}</div>
                          <div className="truncate text-[10px] text-zinc-400">{t.msg}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Right Conversation & Brand-Voice Reply */}
                <div className="col-span-7 flex flex-col justify-between p-3 space-y-2.5 bg-[#121214]">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <div className="flex items-center gap-1.5">
                      <FacebookLogo className="h-3.5 w-3.5" />
                      <span className="text-xs font-semibold text-white">Farhan A. · Messenger</span>
                    </div>
                    <span className="font-mono text-[9px] text-emerald-400">On-Brand</span>
                  </div>

                  <div className="space-y-2 text-[11px]">
                    <div className="max-w-[88%] rounded-xl rounded-bl-sm bg-[#27272A] px-3 py-2 text-zinc-200">
                      Assalamu Alaikum, do you deliver across Dhaka and what are the charges?
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-[88%] rounded-xl rounded-br-sm bg-purple-600 px-3 py-2 text-white">
                        Walaikum Assalam! Inside Dhaka delivery is within 24–48 hours. Sharing order details now.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#18181B] px-2.5 py-1.5 text-[10px] text-zinc-400">
                    <span>Context reply · Tagged as Lead</span>
                    <Send className="h-3 w-3 text-purple-400" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 2: GOOGLE BUSINESS PROFILE & SOCIAL REVIEWS CARE */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              {/* Google Business Profile Positive Review */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GoogleLogo className="h-4 w-4 shrink-0" />
                    <span className="text-xs font-semibold text-white">Google Business Profile</span>
                    <span className="flex items-center text-amber-400 text-[11px]">★★★★★</span>
                  </div>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-400">
                    Responded
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300">
                  &ldquo;Quick response on Messenger and very clear guidance before booking.&rdquo;
                </p>
                <div className="rounded-lg bg-[#121214] px-2.5 py-1.5 text-[10px] text-zinc-400">
                  Owner Reply: Thank you for sharing your experience — we appreciate your trust.
                </div>
              </div>

              {/* Negative Feedback Escalation Handling */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FacebookLogo className="h-4 w-4 shrink-0" />
                    <span className="text-xs font-semibold text-white">Facebook Page Review</span>
                  </div>
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] text-amber-400">
                    Escalated to Support
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300">
                  &ldquo;Delivery delayed by a day — waiting on order #4821 update.&rdquo;
                </p>
                <div className="flex items-center justify-between rounded-lg bg-[#121214] px-2.5 py-1.5 text-[10px] text-zinc-300">
                  <span>Calm public reply posted · Ticket handed to ops team</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* SLIDE 3: MODERATION & ESCALATION TRIAGE WORKFLOW */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Moderation &amp; Escalation Rules</span>
                <span className="font-mono text-[10px] text-purple-400">Brand-Safe Guidelines</span>
              </div>

              <div className="space-y-2">
                {[
                  {
                    ch: 'youtube',
                    tag: 'Spam Filtered',
                    color: 'text-rose-400 bg-rose-500/10',
                    desc: 'Repetitive promo bot links held & hidden via channel filters',
                    icon: ShieldAlert,
                  },
                  {
                    ch: 'instagram',
                    tag: 'First-Line Reply',
                    color: 'text-emerald-400 bg-emerald-500/10',
                    desc: 'Pricing, hours & FAQ questions answered using approved brand voice',
                    icon: CheckCircle2,
                  },
                  {
                    ch: 'linkedin',
                    tag: 'Sales Escalation',
                    color: 'text-sky-400 bg-sky-500/10',
                    desc: 'Enterprise inquiry routed directly to account lead with full context',
                    icon: AlertTriangle,
                  },
                  {
                    ch: 'facebook',
                    tag: 'Refund / Order Issue',
                    color: 'text-amber-400 bg-amber-500/10',
                    desc: 'Account-specific complaint escalated to internal support & tracked',
                    icon: Clock,
                  },
                ].map((rule) => {
                  const Logo = LOGOS[rule.ch]
                  return (
                    <div
                      key={rule.tag}
                      className="flex items-start justify-between gap-2.5 rounded-xl border border-white/[0.08] bg-[#18181B] p-2.5"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <Logo className="h-4 w-4 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white">{rule.tag}</div>
                          <p className="text-[10px] leading-snug text-zinc-300">{rule.desc}</p>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] ${rule.color}`}>
                        Active
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* SLIDE 4: COMMUNITY INSIGHTS & RESPONSE SLA DASHBOARD */}
            <div className="w-full shrink-0 bg-[#0E0E11] p-3.5 sm:p-4 space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Avg Response', val: '18m', delta: 'On SLA' },
                  { label: 'Resolved First-Line', val: '86%', delta: '+14%' },
                  { label: 'Sentiment Score', val: '92%', delta: 'Positive' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-white/[0.08] bg-[#18181B] p-2.5"
                  >
                    <div className="text-[10px] text-zinc-400">{kpi.label}</div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-sm font-bold text-white tabular-nums">{kpi.val}</span>
                      <span className="inline-flex items-center text-[10px] font-semibold text-emerald-400">
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* SVG Response Volume Chart + Recurring Question Themes */}
              <div className="grid grid-cols-12 gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-3">
                <div className="col-span-7">
                  <div className="mb-1 text-[11px] font-semibold text-white">
                    Handled interactions (30d)
                  </div>
                  <svg viewBox="0 0 210 82" className="w-full h-[84px]" aria-hidden="true">
                    <defs>
                      <linearGradient id="commEmGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34D399" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70].map((y) => (
                      <line key={y} x1="0" y1={y} x2="210" y2={y} stroke="#27272A" strokeDasharray="2 3" />
                    ))}
                    <path
                      d="M 0 66 L 35 60 L 70 50 L 105 44 L 140 30 L 175 20 L 210 14 L 210 78 L 0 78 Z"
                      fill="url(#commEmGrad)"
                    />
                    <path
                      d="M 0 66 L 35 60 L 70 50 L 105 44 L 140 30 L 175 20 L 210 14"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="175" cy="20" r="3.5" fill="#34D399" stroke="#18181B" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="col-span-5 flex flex-col justify-between border-l border-white/[0.08] pl-3">
                  <div className="text-[11px] font-semibold text-white">Top audience topics</div>
                  <div className="space-y-2">
                    {[
                      { label: 'Pricing & Offers', pct: '42%', w: 'w-[84%]', c: 'bg-purple-500' },
                      { label: 'Delivery & Hours', pct: '33%', w: 'w-[66%]', c: 'bg-emerald-400' },
                      { label: 'Product Specs', pct: '25%', w: 'w-[50%]', c: 'bg-sky-400' },
                    ].map((topic) => (
                      <div key={topic.label} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="truncate text-zinc-400">{topic.label}</span>
                          <span className="font-mono text-white tabular-nums">{topic.pct}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#121214]">
                          <div className={`h-full rounded-full ${topic.c} ${topic.w}`} />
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
