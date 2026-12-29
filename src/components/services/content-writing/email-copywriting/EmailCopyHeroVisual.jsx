'use client'

import React, { useState, useEffect } from 'react'
import {
  Menu,
  Search,
  SlidersHorizontal,
  Pencil,
  Inbox,
  Star,
  Clock,
  Send,
  FileText,
  Archive,
  Trash2,
  MailOpen,
  Tag,
  MoreVertical,
  Reply,
  Forward,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const EMAILS = [
  {
    id: 'welcome',
    category: 'Primary',
    label: 'Welcome #01',
    labelColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    sender: 'Framecipher',
    senderEmail: 'hello@framecipher.com',
    time: '9:41 AM',
    dateFull: 'Today, 9:41 AM (2 minutes ago)',
    unread: true,
    starred: true,
    subject: 'Your 3-step conversion checklist is ready',
    preview: 'Start with the inbox hook before touching your ad spend — inside...',
    greeting: 'Hi Sarah,',
    paragraphs: [
      'Thanks for joining. Most welcome emails waste the highest-attention moment in a subscriber’s journey with a generic company bio.',
      'Instead, here are the three adjustments that turn day-one opens into real replies and clicks:',
    ],
    bullets: [
      'Align subject line + preview text into one honest, curiosity-backed promise',
      'Give every email one unmistakable job and one clear next step',
    ],
    cta: 'Open Your Checklist',
    signoff: '— The Framecipher Copy Team',
  },
  {
    id: 'nurture',
    category: 'Primary',
    label: 'Nurture #03',
    labelColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    sender: 'Framecipher',
    senderEmail: 'strategy@framecipher.com',
    time: 'Yesterday',
    dateFull: 'Yesterday, 2:15 PM',
    unread: true,
    starred: false,
    subject: 'Why 70% of B2B nurture sequences go cold',
    preview: 'It is rarely a frequency problem — it is a sequence flow problem...',
    greeting: 'Hi David,',
    paragraphs: [
      'After reviewing dozens of SaaS and B2B email programs, the same pattern keeps showing up: every send reads like an isolated announcement.',
      'When each email builds directly on what the buyer read two days earlier, objections disappear naturally before a sales call.',
    ],
    bullets: [
      'Day 2: Address the primary bottleneck without pitching yet',
      'Day 5: Share one verified client outcome with concrete context',
    ],
    cta: 'See the 5-Email Flow Map',
    signoff: '— Framecipher Content Team',
  },
  {
    id: 'cart',
    category: 'Promotions',
    label: 'Ecommerce',
    labelColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    sender: 'Atelier Studio',
    senderEmail: 'care@atelierstore.co',
    time: 'May 14',
    dateFull: 'May 14, 6:08 PM',
    unread: false,
    starred: true,
    subject: 'Still deciding? Sizing & delivery details inside',
    preview: 'Your leather weekender is saved — plus answers to 2 common questions.',
    greeting: 'Hi Nadia,',
    paragraphs: [
      'We noticed you left the Matte Espresso Weekender in your bag. Before you decide, here are the two details shoppers ask about most:',
    ],
    bullets: [
      'Fits a 16-inch laptop + 3 days of carry-on essentials comfortably',
      'Free express delivery in Dhaka & 14-day hassle-free size exchange',
    ],
    cta: 'Return to Your Bag',
    signoff: '— Atelier Customer Care',
  },
  {
    id: 'winback',
    category: 'Updates',
    label: 'Win-Back',
    labelColor: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    sender: 'Framecipher',
    senderEmail: 'hello@framecipher.com',
    time: 'May 12',
    dateFull: 'May 12, 11:20 AM',
    unread: false,
    starred: false,
    subject: 'Should we keep sending you copy breakdowns?',
    preview: 'One click to stay on the list — or let us pause things cleanly.',
    greeting: 'Hi Alex,',
    paragraphs: [
      'You haven’t opened our last few emails, and we never want to crowd your inbox with messages that aren’t useful right now.',
      'If you’d like to keep receiving our monthly email and landing page teardowns, click below. Otherwise, we’ll automatically pause your subscription next week.',
    ],
    bullets: [
      'Keep receiving monthly conversion teardowns (1x/month)',
      'Zero hard feelings if now isn’t the right time',
    ],
    cta: 'Keep Me Subscribed',
    signoff: '— Framecipher Editorial',
  },
]

const FOLDERS = [
  { id: 'inbox', label: 'Inbox', icon: Inbox, count: 4, active: true },
  { id: 'starred', label: 'Starred', icon: Star, count: null, active: false },
  { id: 'snoozed', label: 'Snoozed', icon: Clock, count: null, active: false },
  { id: 'sent', label: 'Sent', icon: Send, count: null, active: false },
  { id: 'drafts', label: 'Drafts', icon: FileText, count: 2, active: false },
]

export default function EmailCopyHeroVisual() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [starredIds, setStarredIds] = useState(() =>
    EMAILS.filter((e) => e.starred).map((e) => e.id)
  )
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % EMAILS.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused])

  const activeEmail = EMAILS[selectedIndex]

  const toggleStar = (id, event) => {
    event.stopPropagation()
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Realistic Dark-Mode Mailbox Window (Gmail / Workspace Styled) */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111216] shadow-2xl">
        {/* Top Mailbox Chrome & Search Bar */}
        <div className="flex items-center justify-between gap-2.5 border-b border-white/[0.08] bg-[#16171C] px-3 py-2.5">
          {/* Left: Hamburger + Mail Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <Menu className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              {/* Accurate Multi-Tone Envelope Mark */}
              <svg
                viewBox="0 0 24 18"
                className="h-4 w-5 shrink-0"
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="22"
                  height="16"
                  rx="2.5"
                  fill="#1E1F26"
                  stroke="#3F3F46"
                  strokeWidth="1"
                />
                <path
                  d="M2.5 3.5L12 10.5L21.5 3.5"
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.5 14.5V4.5"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M21.5 14.5V4.5"
                  stroke="#34D399"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-xs font-medium tracking-tight text-zinc-100">
                Mailbox
              </span>
            </div>
          </div>

          {/* Center: Authentic Rounded Search Input */}
          <div className="flex-1 max-w-[260px] flex items-center gap-2 rounded-full bg-[#22242C] border border-white/[0.06] px-3 py-1.5">
            <Search className="h-3.5 w-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
            <span className="text-[11px] text-zinc-400 truncate">
              Search in mail
            </span>
            <SlidersHorizontal
              className="h-3 w-3 text-zinc-500 ml-auto shrink-0"
              aria-hidden="true"
            />
          </div>

          {/* Right: Workspace Avatar */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Active
            </span>
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-[10px] font-semibold text-white ring-1 ring-white/15">
              S
            </div>
          </div>
        </div>

        {/* Main 3-Pane Mailbox Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[430px]">
          {/* LEFT RAIL: Compose + Folders + Labels */}
          <div className="hidden md:flex md:col-span-3 flex-col border-r border-white/[0.08] bg-[#14151A] p-2.5 justify-between">
            <div className="space-y-3">
              {/* Compose Pill Button */}
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-3 py-2 text-[11px] font-medium text-white shadow-sm">
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compose</span>
              </div>

              {/* Folder Navigation */}
              <div className="space-y-0.5">
                {FOLDERS.map((folder) => {
                  const Icon = folder.icon
                  return (
                    <div
                      key={folder.id}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] ${
                        folder.active
                          ? 'bg-purple-600/20 font-medium text-white'
                          : 'text-zinc-400'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            folder.active ? 'text-purple-400' : 'text-zinc-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{folder.label}</span>
                      </span>
                      {folder.count && (
                        <span className="font-mono text-[10px] tabular-nums text-zinc-300">
                          {folder.count}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Labels Section */}
              <div className="border-t border-white/[0.06] pt-2.5 space-y-1">
                <span className="px-2 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                  Labels
                </span>
                {[
                  { name: 'Welcome', dot: 'bg-purple-400' },
                  { name: 'Nurture', dot: 'bg-emerald-400' },
                  { name: 'Ecommerce', dot: 'bg-amber-400' },
                ].map((lbl) => (
                  <div
                    key={lbl.name}
                    className="flex items-center gap-2 px-2 py-1 text-[10.5px] text-zinc-400"
                  >
                    <span className={`h-2 w-2 rounded-full ${lbl.dot}`} />
                    <span className="truncate">{lbl.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Storage Footer */}
            <div className="border-t border-white/[0.06] pt-2 px-1">
              <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                <div className="h-full w-[38%] rounded-full bg-purple-500" />
              </div>
              <p className="mt-1 font-mono text-[9px] text-zinc-500 tabular-nums">
                5.7 GB of 15 GB
              </p>
            </div>
          </div>

          {/* RIGHT AREA: Toolbar + Inbox Rows + Live Reading Pane */}
          <div className="md:col-span-9 flex flex-col bg-[#0D0E12]">
            {/* Action Toolbar (Gmail Style) */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#131419] px-3 py-1.5 text-zinc-400">
              <div className="flex items-center gap-2.5">
                <span className="h-3.5 w-3.5 rounded border border-zinc-600 inline-block" />
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="h-3.5 w-px bg-white/[0.08]" />
                <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 tabular-nums">
                <span>1–4 of 24</span>
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </div>

            {/* Category Tabs Row */}
            <div className="grid grid-cols-3 border-b border-white/[0.07] bg-[#111216] text-[10.5px]">
              {['Primary', 'Promotions', 'Updates'].map((tab) => {
                const isTabActive = activeEmail.category === tab
                return (
                  <div
                    key={tab}
                    className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors duration-150 ${
                      isTabActive
                        ? 'border-purple-500 text-white font-medium bg-white/[0.02]'
                        : 'border-transparent text-zinc-500'
                    }`}
                  >
                    <span className="truncate">{tab}</span>
                    {tab === 'Primary' && (
                      <span className="rounded bg-purple-600/25 px-1.5 py-0.2 font-mono text-[9px] text-purple-300">
                        2 new
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Compact Interactive Inbox List */}
            <div className="divide-y divide-white/[0.06] border-b border-white/[0.08] bg-[#101116]">
              {EMAILS.map((email, idx) => {
                const isSelected = idx === selectedIndex
                const isStarred = starredIds.includes(email.id)
                return (
                  <button
                    key={email.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-purple-600/15 border-l-2 border-l-purple-500'
                        : 'hover:bg-white/[0.04] border-l-2 border-l-transparent'
                    }`}
                  >
                    <span
                      onClick={(e) => toggleStar(email.id, e)}
                      role="button"
                      tabIndex={-1}
                      aria-label="Toggle star"
                      className="shrink-0"
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          isStarred
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-zinc-600 hover:text-zinc-400'
                        }`}
                      />
                    </span>

                    <span
                      className={`w-20 sm:w-24 shrink-0 truncate text-[11px] ${
                        email.unread ? 'font-semibold text-white' : 'text-zinc-400'
                      }`}
                    >
                      {email.sender}
                    </span>

                    <div className="min-w-0 flex-1 flex items-baseline gap-1.5 truncate">
                      <span
                        className={`text-[11px] truncate ${
                          email.unread ? 'font-semibold text-zinc-100' : 'text-zinc-300'
                        }`}
                      >
                        {email.subject}
                      </span>
                      <span className="hidden sm:inline text-[10.5px] text-zinc-500 truncate">
                        — {email.preview}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 font-mono text-[9.5px] tabular-nums ${
                        email.unread ? 'font-semibold text-zinc-200' : 'text-zinc-500'
                      }`}
                    >
                      {email.time}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Live Opened Email Reading Pane */}
            <div className="flex-1 p-3.5 sm:p-4 flex flex-col justify-between bg-[#0B0C10]">
              <div className="space-y-3">
                {/* Subject + Label Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-[15px] font-medium tracking-tight text-white">
                    {activeEmail.subject}
                  </h3>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] ${activeEmail.labelColor}`}
                  >
                    {activeEmail.label}
                  </span>
                </div>

                {/* Sender Metadata Row */}
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B1C24] border border-white/10 p-1 shrink-0">
                      <img
                        src="/logo.png"
                        alt="Framecipher"
                        width={18}
                        height={18}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-white truncate">
                          {activeEmail.sender}
                        </span>
                        <span className="hidden sm:inline font-mono text-[9.5px] text-zinc-500 truncate">
                          &lt;{activeEmail.senderEmail}&gt;
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-500">
                        to me &middot; {activeEmail.dateFull}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-zinc-500 shrink-0">
                    <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                    <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Formatted Email Message Body */}
                <div className="space-y-2 text-[11.5px] leading-relaxed text-zinc-300">
                  <p className="text-zinc-200">{activeEmail.greeting}</p>
                  {activeEmail.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}

                  <ul className="space-y-1 pt-0.5 text-[11px] text-zinc-200">
                    {activeEmail.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-1.5">
                        <Check
                          className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* In-Email CTA Button */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-1.5 text-[11px] font-medium text-white">
                      {activeEmail.cta}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {activeEmail.signoff}
                    </span>
                  </div>
                </div>
              </div>

              {/* Authentic Gmail Reply / Forward Footer Bar */}
              <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#16171E] px-3 py-1 text-[10.5px] text-zinc-300">
                    <Reply className="h-3 w-3" aria-hidden="true" />
                    Reply
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#16171E] px-3 py-1 text-[10.5px] text-zinc-300">
                    <Forward className="h-3 w-3" aria-hidden="true" />
                    Forward
                  </span>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[9.5px] text-emerald-400">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  1 Clear Job &middot; Zero Clickbait
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
