'use client'

import React, { useState, useEffect } from 'react'
import {
  Search,
  Mic,
  ChevronDown,
  Bold,
  Italic,
  Link2,
  List,
  CheckCircle2,
  FileText,
  BarChart3,
  Layers,
  ExternalLink,
} from 'lucide-react'

function GoogleGLogo({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  )
}

const SLIDES = [
  { id: 'serp', label: 'Google SERP', icon: Search },
  { id: 'editor', label: 'SEO Editor', icon: FileText },
  { id: 'gsc', label: 'Search Console', icon: BarChart3 },
  { id: 'cms', label: 'CMS & Clusters', icon: Layers },
]

export default function SeoBlogHeroVisual() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#17171A] shadow-2xl">
        {/* Top Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#121215] px-3.5 py-2.5">
          <div className="flex items-center gap-1">
            {SLIDES.map((s, idx) => {
              const Icon = s.icon
              const isActive = activeSlide === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{s.label}</span>
                </button>
              )
            })}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live SEO Workflow
          </span>
        </div>

        {/* Viewport Canvas */}
        <div className="min-h-[415px]">
          {/* =============================================================== */}
          {/* SLIDE 0: AUTHENTIC GOOGLE SEARCH DARK MODE SERP                 */}
          {/* =============================================================== */}
          {activeSlide === 0 && (
            <div className="bg-[#202124] min-h-[415px] p-4 sm:p-5 text-[#E8EAED] space-y-3.5">
              {/* Google Search Input Bar */}
              <div className="flex items-center gap-2.5 rounded-full bg-[#303134] px-4 py-2 shadow-sm border border-white/[0.06]">
                <GoogleGLogo className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate text-xs sm:text-[13px] text-[#E8EAED]">
                  seo blog writing checklist for b2b websites
                </span>
                <Mic className="h-3.5 w-3.5 text-[#8AB4F8] shrink-0" aria-hidden="true" />
                <Search className="h-3.5 w-3.5 text-[#8AB4F8] shrink-0" aria-hidden="true" />
              </div>

              {/* Google Filter Tabs */}
              <div className="flex items-center gap-4 border-b border-[#3C4043] pb-2 text-[11px] text-[#9AA0A6]">
                <span className="border-b-2 border-[#8AB4F8] pb-2 -mb-[9px] font-medium text-[#8AB4F8]">
                  All
                </span>
                <span>Guides</span>
                <span>Images</span>
                <span>Videos</span>
                <span>News</span>
              </div>

              {/* Featured Snippet / Direct Answer Card */}
              <div className="rounded-xl border border-[#3C4043] bg-[#28292D] p-3.5 space-y-2">
                <p className="text-xs leading-relaxed text-[#E8EAED]">
                  Effective <strong className="font-semibold text-white">SEO blog writing</strong> starts with matching search intent, structuring clear H2/H3 answers, filling competitor content gaps, and connecting articles via crawlable internal links.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#303134] border border-white/10 p-0.5 shrink-0">
                    <img
                      src="/logo.png"
                      alt="Framecipher"
                      width={20}
                      height={20}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[11px] text-[#E8EAED] truncate">Framecipher</p>
                    <p className="text-[10px] text-[#9AA0A6] truncate">
                      https://framecipher.com &rsaquo; blog &rsaquo; seo-blog-writing-checklist
                    </p>
                  </div>
                </div>
                <p className="text-[14px] font-medium text-[#8AB4F8] leading-snug">
                  SEO Blog Writing Checklist: Search Intent, Briefs &amp; Internal Links
                </p>
              </div>

              {/* People Also Ask Block */}
              <div className="space-y-1.5 pt-0.5">
                <p className="text-[11px] font-medium text-[#BDC1C6]">People also ask</p>
                {[
                  'How long should an SEO blog post be according to Google?',
                  'When should you refresh old blog posts instead of writing new ones?',
                ].map((q) => (
                  <div
                    key={q}
                    className="flex items-center justify-between gap-2 border-t border-[#3C4043] pt-2 text-[11px] text-[#E8EAED]"
                  >
                    <span className="truncate">{q}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-[#9AA0A6] shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 1: AUTHENTIC SEO CONTENT EDITOR (SURFER / CLEARSCOPE UI)  */}
          {/* =============================================================== */}
          {activeSlide === 1 && (
            <div className="bg-[#18181B] min-h-[415px] grid sm:grid-cols-12">
              {/* Left Document Canvas */}
              <div className="sm:col-span-7 border-b sm:border-b-0 sm:border-r border-white/[0.08] p-4 flex flex-col justify-between">
                <div>
                  {/* Rich Text Toolbar */}
                  <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2.5 text-zinc-400">
                    <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-white">H1</span>
                    <span className="rounded px-1.5 py-0.5 font-mono text-[10px] hover:bg-white/[0.05]">H2</span>
                    <span className="h-3 w-px bg-white/10" />
                    <Bold className="h-3.5 w-3.5" aria-hidden="true" />
                    <Italic className="h-3.5 w-3.5" aria-hidden="true" />
                    <Link2 className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="ml-auto font-mono text-[10px] text-emerald-400">Saved</span>
                  </div>

                  {/* Live Draft Body */}
                  <div className="mt-3.5 space-y-2.5">
                    <p className="font-heading text-sm font-semibold text-white leading-snug">
                      How to Build a Search-Intent SEO Blog System That Compounds
                    </p>
                    <p className="text-[11.5px] leading-relaxed text-zinc-300">
                      Before drafting a single paragraph, map the exact{' '}
                      <span className="rounded bg-emerald-500/15 px-1 py-0.5 text-emerald-300">
                        search intent
                      </span>{' '}
                      behind the query. Reviewing the live SERP shows whether buyers expect a comparison, a step-by-step tutorial, or a service guide.
                    </p>
                    <p className="font-heading text-xs font-semibold text-zinc-100 pt-1">
                      2. Connect Supporting Articles With Topic Clusters
                    </p>
                    <p className="text-[11.5px] leading-relaxed text-zinc-300">
                      Use descriptive{' '}
                      <span className="rounded bg-purple-500/20 px-1 py-0.5 text-purple-300 underline decoration-purple-400/60">
                        internal linking
                      </span>{' '}
                      to route readers from educational guides to core service pages without forcing unnatural keyword repetition.
                      <span className="inline-block w-0.5 h-3 bg-purple-400 ml-0.5 align-middle animate-pulse" />
                    </p>
                  </div>
                </div>

                {/* Bottom Doc Status */}
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400 tabular-nums">
                  <span>1,840 words &middot; 9 min read</span>
                  <span>Readability: Grade 8</span>
                </div>
              </div>

              {/* Right Content Score & NLP Sidebar */}
              <div className="sm:col-span-5 bg-[#131316] p-4 space-y-3.5">
                {/* Circular SVG Score Gauge */}
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#1B1B20] p-3">
                  <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" role="img" aria-label="Content optimization score 92 out of 100">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#27272A" strokeWidth="6" />
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="6"
                      strokeDasharray="150 164"
                      strokeLinecap="round"
                      transform="rotate(-90 32 32)"
                    />
                    <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="monospace">
                      92
                    </text>
                  </svg>
                  <div>
                    <p className="text-xs font-medium text-white">Content Score</p>
                    <p className="font-mono text-[10px] text-emerald-400">Optimal &middot; Avg SERP: 74</p>
                    <p className="font-mono text-[10px] text-zinc-400 mt-0.5 tabular-nums">Headings: 9/10</p>
                  </div>
                </div>

                {/* Semantic Entities Coverage */}
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Semantic Terms Coverage
                  </p>
                  {[
                    { term: 'search intent', count: '6/5', ok: true },
                    { term: 'content brief', count: '4/4', ok: true },
                    { term: 'internal links', count: '5/4', ok: true },
                    { term: 'content refresh', count: '3/3', ok: true },
                    { term: 'topic cluster', count: '2/3', ok: false },
                  ].map((t) => (
                    <div
                      key={t.term}
                      className="flex items-center justify-between rounded-lg bg-[#1B1B20] px-2.5 py-1.5 text-[11px]"
                    >
                      <span className="text-zinc-200">{t.term}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          t.ok ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {t.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 2: AUTHENTIC GOOGLE SEARCH CONSOLE DARK PERFORMANCE UI    */}
          {/* =============================================================== */}
          {activeSlide === 2 && (
            <div className="bg-[#1F1F1F] min-h-[415px] p-4 space-y-3.5 text-[#E8EAED]">
              {/* GSC Top 4 Metric Cards */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { label: 'Total clicks', val: '18.4K', bg: 'bg-[#4285F4]', text: 'text-white' },
                  { label: 'Total impressions', val: '412K', bg: 'bg-[#9334E6]', text: 'text-white' },
                  { label: 'Average CTR', val: '4.5%', bg: 'bg-[#292A2D] border border-white/10', text: 'text-[#E8EAED]' },
                  { label: 'Average position', val: '4.2', bg: 'bg-[#292A2D] border border-white/10', text: 'text-[#E8EAED]' },
                ].map((m) => (
                  <div key={m.label} className={`rounded-lg p-2.5 ${m.bg} ${m.text}`}>
                    <p className="text-[10px] opacity-90 truncate">{m.label}</p>
                    <p className="mt-1 font-heading text-base font-semibold tabular-nums">{m.val}</p>
                  </div>
                ))}
              </div>

              {/* Dual-Series GSC SVG Chart */}
              <div className="rounded-xl border border-white/[0.08] bg-[#292A2D] p-3">
                <div className="flex items-center justify-between mb-1.5 text-[10px] text-[#9AA0A6]">
                  <span>Performance &middot; Last 6 months (Illustrative)</span>
                  <span className="font-mono text-purple-300">Content Refreshed &rarr;</span>
                </div>
                <svg viewBox="0 0 420 118" className="w-full h-[116px]" role="img" aria-label="Google Search Console clicks and impressions trend">
                  {[22, 52, 82, 106].map((y) => (
                    <line key={y} x1="8" y1={y} x2="412" y2={y} stroke="rgba(255,255,255,0.07)" />
                  ))}
                  {/* Refresh annotation line */}
                  <line x1="186" y1="10" x2="186" y2="106" stroke="#C084FC" strokeDasharray="3 3" strokeWidth="1" />
                  {/* Impressions Line (Purple) */}
                  <path
                    d="M12 88 L70 84 L128 80 L186 76 L244 58 L302 42 L360 28 L408 18"
                    fill="none"
                    stroke="#A142F4"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* Clicks Line (Google Blue) */}
                  <path
                    d="M12 98 L70 95 L128 91 L186 88 L244 74 L302 60 L360 48 L408 38"
                    fill="none"
                    stroke="#4285F4"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="408" cy="18" r="3.5" fill="#A142F4" />
                  <circle cx="408" cy="38" r="3.5" fill="#4285F4" />
                </svg>
              </div>

              {/* Top Queries Table */}
              <div className="rounded-xl border border-white/[0.08] bg-[#292A2D] overflow-hidden">
                <div className="grid grid-cols-12 border-b border-white/[0.08] px-3 py-1.5 font-mono text-[10px] text-[#9AA0A6]">
                  <span className="col-span-6">Top queries</span>
                  <span className="col-span-2 text-right">Clicks</span>
                  <span className="col-span-2 text-right">Impr.</span>
                  <span className="col-span-2 text-right">Pos.</span>
                </div>
                {[
                  { q: 'b2b content strategy guide', clicks: '2,410', impr: '41.2K', pos: '2.1' },
                  { q: 'seo blog refresh checklist', clicks: '1,890', impr: '33.8K', pos: '3.4' },
                  { q: 'topic cluster internal linking', clicks: '1,420', impr: '28.5K', pos: '4.0' },
                ].map((row) => (
                  <div
                    key={row.q}
                    className="grid grid-cols-12 border-t border-white/[0.05] px-3 py-1.5 text-[11px] tabular-nums"
                  >
                    <span className="col-span-6 truncate text-[#E8EAED]">{row.q}</span>
                    <span className="col-span-2 text-right font-mono text-[#8AB4F8]">{row.clicks}</span>
                    <span className="col-span-2 text-right font-mono text-[#C58AF9]">{row.impr}</span>
                    <span className="col-span-2 text-right font-mono text-[#BDC1C6]">{row.pos}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SLIDE 3: CMS PUBLISH INSPECTOR & INTERNAL LINKING CLUSTER       */}
          {/* =============================================================== */}
          {activeSlide === 3 && (
            <div className="bg-[#16171C] min-h-[415px] p-4 sm:p-5 space-y-3.5">
              {/* Metadata Readiness Bar */}
              <div className="rounded-xl border border-white/[0.08] bg-[#1E1F26] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    CMS Publish Inspector
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Publish-Ready
                  </span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-300">SEO Title (56 / 60 chars)</span>
                    <span className="font-mono text-[10px] text-emerald-400">Optimal</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[92%] rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-zinc-300">Meta Description (149 / 155 chars)</span>
                    <span className="font-mono text-[10px] text-emerald-400">Optimal</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[95%] rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>

              {/* Internal Linking Map */}
              <div className="rounded-xl border border-white/[0.08] bg-[#1E1F26] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-purple-400">
                    Crawlable Internal Link Map
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">Schema: Article + FAQPage</span>
                </div>

                {[
                  { anchor: 'SEO content writing services', target: '/services/content-writing/seo-blog-writing' },
                  { anchor: 'website copywriting structure', target: '/services/content-writing/website-content' },
                  { anchor: 'content strategy & planning', target: '/services/content-writing/content-strategy' },
                ].map((link) => (
                  <div
                    key={link.anchor}
                    className="flex items-center justify-between gap-2 rounded-lg bg-[#141519] px-3 py-2 text-[11px]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Link2 className="h-3.5 w-3.5 text-purple-500 shrink-0" aria-hidden="true" />
                      <span className="text-purple-300 truncate">&ldquo;{link.anchor}&rdquo;</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 shrink-0">
                      <span className="hidden sm:inline">{link.target.split('/').pop()}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Progress Dots */}
        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#121215] px-4 py-2">
          <span className="font-mono text-[10px] text-zinc-400">
            Search Intent &rarr; SEO Editor &rarr; Search Console &rarr; CMS
          </span>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View ${s.label}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-colors duration-200 cursor-pointer ${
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
