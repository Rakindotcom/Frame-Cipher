'use client'

import React, { useState, useEffect } from 'react'
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Play,
  Volume2,
  Wifi,
  Sparkles,
} from 'lucide-react'

/* ============================================================================
   PURE REAL FRAMECIPHER STUDIO PHOTOGRAPH (Zero overlays, zero text box below)
   ============================================================================ */
function RealStudioPhotoVisual({ src, alt }) {
  return (
    <div className="relative w-full">
      <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-2xl">
        <img
          src={src}
          alt={alt}
          className="aspect-[16/10] w-full object-cover block"
        />
      </div>
    </div>
  )
}

/* ============================================================================
   1. ANIMATED QUAD-CAM CINEMA 4K MONITOR (documentary-production)
   ============================================================================ */
function CinemaMonitorVisual() {
  const [activeCam, setActiveCam] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveCam((c) => (c + 1) % 4), 2600)
    return () => clearInterval(t)
  }, [])

  const cams = [
    { id: 'A-CAM', label: '50mm Interview', tag: 'LOG' },
    { id: 'B-CAM', label: '85mm Profile', tag: 'SYNC' },
    { id: 'FIELD', label: '24mm Location', tag: '4K' },
    { id: 'GRADE', label: 'Rec.709 LUT', tag: '10-BIT' },
  ]

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5 mb-3 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
          REC · 00:14:22:08
        </span>
        <span className="text-purple-400 tabular-nums">4K DCI · 24 FPS</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {cams.map((cam, idx) => {
          const isLive = activeCam === idx
          return (
            <button
              key={cam.id}
              type="button"
              onClick={() => setActiveCam(idx)}
              className={`relative aspect-[16/10] overflow-hidden rounded-xl border bg-[#09090D] p-2.5 flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer ${
                isLive ? 'border-purple-500/70 bg-[#120F1A]' : 'border-white/[0.08]'
              }`}
            >
              <svg viewBox="0 0 160 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                <line x1="53" y1="0" x2="53" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
                <line x1="106" y1="0" x2="106" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
                <line x1="0" y1="33" x2="160" y2="33" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
                <line x1="0" y1="66" x2="160" y2="66" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
                <path d="M 68 44 L 68 38 L 74 38 M 92 44 L 92 38 L 86 38 M 68 56 L 68 62 L 74 62 M 92 56 L 92 62 L 86 62" fill="none" stroke={isLive ? 'rgba(168,85,247,0.85)' : 'rgba(255,255,255,0.2)'} strokeWidth="1" />
                {idx === 0 && (
                  <>
                    <circle cx="80" cy="40" r="10" fill="rgba(168,85,247,0.25)" stroke="rgba(168,85,247,0.6)" strokeWidth="1" />
                    <path d="M 58 84 C 58 64, 102 64, 102 84" fill="rgba(168,85,247,0.18)" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <circle cx="80" cy="42" r="14" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <path d="M 48 94 C 48 68, 112 68, 112 94" fill="rgba(255,255,255,0.06)" />
                  </>
                )}
                {idx === 2 && (
                  <rect x="52" y="30" width="56" height="40" rx="6" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
                )}
                {idx === 3 && (
                  <>
                    <path d="M 10 82 Q 40 35, 70 55 T 150 38" fill="none" stroke="#A855F7" strokeWidth="1.6" />
                    <path d="M 10 86 Q 50 52, 85 62 T 150 48" fill="none" stroke="#34D399" strokeWidth="1.2" opacity="0.7" />
                  </>
                )}
              </svg>

              <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
                <span className="rounded bg-black/75 px-1.5 py-0.5 text-white font-semibold">{cam.id}</span>
                <span className={isLive ? 'text-emerald-400 font-semibold' : 'text-zinc-500'}>{cam.tag}</span>
              </div>
              <span className="relative z-10 font-mono text-[9.5px] text-zinc-300 bg-black/60 rounded px-1.5 py-0.5 w-fit">
                {cam.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
   2. ANIMATED COMMERCIAL STORYBOARD (commercial & promotional video)
   ============================================================================ */
function CommercialStoryboardVisual({ isPromo = false }) {
  const [ratio, setRatio] = useState('16:9')
  const [activeFrame, setActiveFrame] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveFrame((f) => (f + 1) % 4), 2200)
    return () => clearInterval(t)
  }, [])

  const frames = [
    { tc: '00:00–03', title: '3s Visual Hook', accent: '#A855F7' },
    { tc: '00:03–15', title: 'Hero Product Macro', accent: '#34D399' },
    { tc: '00:15–24', title: 'Use-Case & Proof', accent: '#38BDF8' },
    { tc: '00:24–30', title: 'Offer & Direct CTA', accent: '#F59E0B' },
  ]

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-4 sm:p-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3 mb-4">
        <span className="font-mono text-[10px] text-zinc-300">
          {isPromo ? 'PROMO CAMPAIGN STORYBOARD' : 'TVC & PAID SPOT STORYBOARD'}
        </span>
        <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#16171E] p-0.5 font-mono text-[10px]">
          {['16:9', '9:16', '1:1'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              className={`rounded-full px-2.5 py-0.5 transition-colors duration-150 cursor-pointer ${
                ratio === r ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {frames.map((f, i) => {
          const isCurrent = activeFrame === i
          return (
            <button
              key={f.tc}
              type="button"
              onClick={() => setActiveFrame(i)}
              className={`rounded-xl border p-3 space-y-2 text-left transition-colors duration-200 cursor-pointer ${
                isCurrent
                  ? 'border-purple-500/60 bg-[#171522]'
                  : 'border-white/[0.08] bg-[#14151B]'
              }`}
            >
              <div className="relative h-20 rounded-lg bg-[#09090D] border border-white/[0.06] overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 140 70" className="h-full w-full" aria-hidden="true">
                  {i === 0 && (
                    <>
                      <circle cx="70" cy="35" r="22" fill="none" stroke={f.accent} strokeWidth="1.5" strokeDasharray="4 3" />
                      <polygon points="64,26 64,44 82,35" fill={f.accent} />
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <rect x="46" y="14" width="48" height="42" rx="8" fill="rgba(52,211,153,0.12)" stroke={f.accent} strokeWidth="1.5" />
                      <line x1="56" y1="35" x2="84" y2="35" stroke={f.accent} strokeWidth="1.5" />
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <circle cx="48" cy="30" r="9" fill="rgba(56,189,248,0.2)" stroke={f.accent} strokeWidth="1.2" />
                      <rect x="66" y="22" width="44" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
                      <rect x="66" y="34" width="32" height="6" rx="3" fill="rgba(56,189,248,0.4)" />
                    </>
                  )}
                  {i === 3 && (
                    <>
                      <rect x="34" y="23" width="72" height="24" rx="12" fill="rgba(245,158,11,0.18)" stroke={f.accent} strokeWidth="1.5" />
                      <text x="70" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">ACTION →</text>
                    </>
                  )}
                </svg>
                <span className="absolute top-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8.5px] text-zinc-300 tabular-nums">
                  {f.tc}
                </span>
              </div>
              <p className="font-heading text-xs font-semibold text-white">{f.title}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
   3. NATIVE 9:16 VERTICAL PHONE SAFE-ZONE RIG (social-media-video-production)
   ============================================================================ */
function VerticalPhoneVisual() {
  const [captionIdx, setCaptionIdx] = useState(0)
  const captions = [
    'Batch 20 Reels in 1 Studio Day',
    'Native 9:16 Safe-Zone Framing',
    'Bangla + English Kinetic Captions',
  ]

  useEffect(() => {
    const t = setInterval(() => setCaptionIdx((i) => (i + 1) % captions.length), 2400)
    return () => clearInterval(t)
  }, [captions.length])

  return (
    <div className="relative w-full flex items-center justify-center">
      <div className="relative w-[225px] sm:w-[245px] rounded-[2.2rem] border-2 border-white/[0.16] bg-[#0B0C10] p-3 shadow-2xl">
        <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-zinc-800" />
        <div className="relative aspect-[9/16] rounded-[1.4rem] overflow-hidden border border-white/[0.08] bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.3),#0E0F15_70%)] p-3 flex flex-col justify-between">
          <div className="pointer-events-none absolute inset-x-3 top-8 bottom-14 rounded-lg border border-dashed border-emerald-400/45" />

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
            <span className="rounded bg-black/60 px-1.5 py-0.5 text-emerald-400">9:16 NATIVE</span>
            <span className="text-zinc-300">4K 60</span>
          </div>

          <div className="relative z-10 my-auto text-center px-2 space-y-2.5">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-purple-600/90 text-white shadow-lg">
              <Play className="h-4 w-4 fill-white ml-0.5" aria-hidden="true" />
            </div>
            <div className="rounded-lg bg-black/80 border border-white/10 px-2.5 py-2">
              <p className="font-heading text-xs font-bold text-white leading-tight">
                {captions[captionIdx]}
              </p>
            </div>
          </div>

          <div className="absolute right-2.5 bottom-14 flex flex-col items-center gap-2.5 text-zinc-300">
            <Heart className="h-4 w-4 text-rose-400 fill-rose-400" aria-hidden="true" />
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="relative z-10 space-y-0.5">
            <p className="font-mono text-[9.5px] font-semibold text-white">@framecipherstudio</p>
            <p className="text-[9px] text-zinc-400 truncate">Reels · TikTok · Shorts</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   4. VIDEO MARKETING RETENTION & FUNNEL GRAPH (video-marketing)
   ============================================================================ */
function VideoFunnelVisual() {
  const [stageIdx, setStageIdx] = useState(0)
  const stages = [
    { stage: 'Awareness', format: '9:16 Reels & Hooks', color: 'border-purple-500/60' },
    { stage: 'Evaluation', format: 'Product & Explainers', color: 'border-sky-500/60' },
    { stage: 'Decision', format: 'Case Films & Offers', color: 'border-emerald-500/60' },
  ]

  useEffect(() => {
    const t = setInterval(() => setStageIdx((i) => (i + 1) % 3), 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-5 shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="text-purple-400 font-semibold">RETENTION &amp; FUNNEL CURVE</span>
        <span className="text-emerald-400">FULL-FUNNEL VIDEO</span>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#08090C] p-4">
        <svg viewBox="0 0 300 95" className="w-full h-[95px]" aria-hidden="true">
          <defs>
            <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9333EA" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="25" x2="300" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <line x1="0" y1="55" x2="300" y2="55" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <path d="M 0 14 C 55 18, 95 28, 155 34 C 210 40, 255 44, 300 46 L 300 90 L 0 90 Z" fill="url(#retGrad)" />
          <path d="M 0 14 C 55 18, 95 28, 155 34 C 210 40, 255 44, 300 46" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="17" r={stageIdx === 0 ? 5.5 : 3.5} fill="#FFFFFF" stroke="#9333EA" strokeWidth="2" />
          <circle cx="155" cy="34" r={stageIdx === 1 ? 5.5 : 3.5} fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="290" cy="46" r={stageIdx === 2 ? 5.5 : 3.5} fill="#34D399" stroke="#065F46" strokeWidth="2" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {stages.map((item, idx) => (
          <div
            key={item.stage}
            className={`rounded-xl border p-3 transition-colors duration-200 ${
              stageIdx === idx ? `${item.color} bg-[#181822]` : 'border-white/[0.08] bg-[#14151B]'
            }`}
          >
            <p className="font-mono text-[10px] text-zinc-400">{item.stage}</p>
            <p className="mt-1 font-heading text-xs font-semibold text-white">{item.format}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   5. ANIMATED VOCAL BOOTH WAVEFORM CONSOLE (voice-over)
   ============================================================================ */
function AudioConsoleVisual() {
  const [playhead, setPlayhead] = useState(20)

  useEffect(() => {
    const t = setInterval(() => setPlayhead((p) => (p >= 225 ? 15 : p + 8)), 160)
    return () => clearInterval(t)
  }, [])

  const tracks = [
    { name: 'VO MAIN · U87 CONDENSER', color: '#A855F7', db: '-10 dB', path: 'M0 16 Q10 4 20 16 T40 16 T60 10 T80 22 T100 16 T120 6 T140 24 T160 16 T180 8 T200 16 T220 22 T240 16' },
    { name: 'BROADCAST EQ · DE-ESS', color: '#34D399', db: '-14 dB', path: 'M0 16 Q12 8 24 16 T48 16 T72 12 T96 20 T120 16 T144 9 T168 22 T192 16 T216 11 T240 16' },
    { name: 'BOOTH NOISE FLOOR', color: '#52525B', db: '-60 dB', path: 'M0 16 L240 16' },
  ]

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-5 shadow-2xl space-y-3">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-purple-400 font-semibold">
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ACOUSTIC VOCAL BOOTH · 48KHZ / 24-BIT
        </span>
        <span className="text-emerald-400 tabular-nums">RT60 &lt; 0.25s</span>
      </div>

      {tracks.map((tr) => (
        <div key={tr.name} className="rounded-xl border border-white/[0.08] bg-[#08090C] p-3">
          <div className="flex items-center justify-between font-mono text-[9.5px] mb-1.5">
            <span className="text-zinc-200">{tr.name}</span>
            <span className="text-emerald-400 tabular-nums">{tr.db}</span>
          </div>
          <svg viewBox="0 0 240 32" className="w-full h-7" aria-hidden="true">
            <line x1="0" y1="16" x2="240" y2="16" stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />
            <path d={tr.path} fill="none" stroke={tr.color} strokeWidth="1.8" strokeLinecap="round" />
            <line x1={playhead} y1="0" x2={playhead} y2="32" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.75" />
          </svg>
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
   6. PRODUCT PHOTOGRAPHY LIGHTING RIG SVG (product-photography)
   ============================================================================ */
function ProductPhotoStudioVisual() {
  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-5 shadow-2xl space-y-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="text-purple-400 font-semibold">TETHERED STUDIO LIGHTING RIG</span>
        <span className="text-emerald-400 tabular-nums">CRI 96+ · f/8 · ISO 100</span>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#08090C] p-3">
        <svg viewBox="0 0 320 165" className="w-full h-[175px]" aria-hidden="true">
          <path d="M 60 22 Q 160 12 260 22" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" />
          <text x="160" y="14" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="monospace">SEAMLESS CYCLORAMA (#FFFFFF)</text>

          <rect x="24" y="48" width="44" height="22" rx="4" transform="rotate(-24 46 59)" fill="rgba(168,85,247,0.25)" stroke="#A855F7" strokeWidth="1.5" />
          <line x1="68" y1="64" x2="142" y2="82" stroke="rgba(168,85,247,0.5)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="18" y="94" fill="#D8B4FE" fontSize="7.5" fontFamily="monospace">KEY SOFTBOX</text>

          <rect x="252" y="48" width="44" height="22" rx="4" transform="rotate(24 274 59)" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="252" y1="64" x2="178" y2="82" stroke="rgba(56,189,248,0.5)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="246" y="94" fill="#7DD3FC" fontSize="7.5" fontFamily="monospace">FILL BOUNCE</text>

          <circle cx="160" cy="84" r="24" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <rect x="148" y="70" width="24" height="28" rx="5" fill="#18181B" stroke="#34D399" strokeWidth="1.5" />
          <text x="160" y="87" textAnchor="middle" fill="#34D399" fontSize="7" fontFamily="monospace">SKU</text>

          <rect x="144" y="130" width="32" height="18" rx="4" fill="#18181B" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="160" y1="130" x2="160" y2="108" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeDasharray="2 2" />
          <text x="160" y="158" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="monospace">90MM MACRO · TETHERED CAPTURE</text>
        </svg>
      </div>
    </div>
  )
}

/* ============================================================================
   7. ANIMATED DAVINCI RESOLVE SUITE (video-editing, post-production)
   ============================================================================ */
function DaVinciSuiteVisual() {
  const [playhead, setPlayhead] = useState(18)

  useEffect(() => {
    const t = setInterval(() => setPlayhead((p) => (p >= 92 ? 12 : p + 3)), 180)
    return () => clearInterval(t)
  }, [])

  const wheels = [
    { name: 'LIFT', dot: { cx: 36, cy: 38 }, ring: '#38BDF8' },
    { name: 'GAMMA', dot: { cx: 43, cy: 34 }, ring: '#A855F7' },
    { name: 'GAIN', dot: { cx: 44, cy: 40 }, ring: '#F59E0B' },
  ]

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-4 sm:p-5 shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="text-purple-400 font-semibold">DAVINCI RESOLVE STUDIO · 4K SUITE</span>
        <span className="text-emerald-400 tabular-nums">10-BIT OLED GRADE</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {wheels.map((w) => (
          <div key={w.name} className="rounded-xl border border-white/[0.08] bg-[#08090C] p-3 flex flex-col items-center">
            <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
              <circle cx="40" cy="40" r="32" fill="none" stroke={w.ring} strokeWidth="2" strokeDasharray="24 14" opacity="0.75" />
              <line x1="40" y1="12" x2="40" y2="68" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <line x1="12" y1="40" x2="68" y2="40" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <circle cx={w.dot.cx} cy={w.dot.cy} r="4" fill="#FFFFFF" stroke={w.ring} strokeWidth="2" />
            </svg>
            <span className="mt-1 font-mono text-[9.5px] text-zinc-300">{w.name}</span>
          </div>
        ))}
      </div>

      <div className="relative rounded-xl border border-white/[0.08] bg-[#08090C] p-3 space-y-2 overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10 transition-[left] duration-150"
          style={{ left: `${playhead}%` }}
        />
        {[
          { tr: 'V3', label: 'EN/BN Subtitles', cls: 'ml-6 w-[62%] bg-purple-600/40 border-purple-500/60' },
          { tr: 'V2', label: 'B-Roll + Motion', cls: 'ml-2 w-[78%] bg-sky-500/30 border-sky-400/50' },
          { tr: 'V1', label: 'A-Cam 4K Master', cls: 'w-[94%] bg-emerald-500/30 border-emerald-400/50' },
          { tr: 'A1', label: 'Dialogue -14 LUFS', cls: 'w-[94%] bg-amber-500/25 border-amber-400/50' },
        ].map((row) => (
          <div key={row.tr} className="flex items-center gap-2 font-mono text-[9px]">
            <span className="w-5 text-zinc-500 shrink-0">{row.tr}</span>
            <div className="flex-1 h-5 rounded bg-white/[0.03] flex items-center px-0.5">
              <div className={`h-4 rounded border px-2 flex items-center text-[8.5px] text-white truncate ${row.cls}`}>
                {row.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   8. INTERACTIVE ANIMATED CHROMA KEY SPLIT-SCREEN (green-screen-video)
   ============================================================================ */
function GreenScreenVisual() {
  const [split, setSplit] = useState(50)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (manual) return undefined
    let dir = 1
    const t = setInterval(() => {
      setSplit((s) => {
        if (s >= 72) dir = -1
        if (s <= 28) dir = 1
        return s + dir * 2
      })
    }, 90)
    return () => clearInterval(t)
  }, [manual])

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-5 shadow-2xl space-y-3">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="text-emerald-400 font-semibold">10-BIT CHROMA KEY COMPOSITOR</span>
        <span className="text-zinc-400">DRAG TO COMPARE</span>
      </div>

      <div className="relative h-[220px] rounded-xl overflow-hidden border border-white/[0.1] select-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.38),#0B0C14_75%)]">
          <div className="absolute top-3 right-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[9px] text-purple-300">
            KEYED VIRTUAL SET
          </div>
        </div>

        <div
          className="absolute inset-y-0 left-0 bg-[#15803D] overflow-hidden"
          style={{ width: `${split}%` }}
        >
          <div className="absolute top-3 left-3 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-emerald-200 whitespace-nowrap">
            RAW GREEN SCREEN
          </div>
          <span className="absolute top-12 left-8 font-mono text-xs text-emerald-200/70">+</span>
          <span className="absolute top-12 left-32 font-mono text-xs text-emerald-200/70">+</span>
          <span className="absolute bottom-12 left-10 font-mono text-xs text-emerald-200/70">+</span>
        </div>

        <svg viewBox="0 0 240 160" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="120" cy="60" r="22" fill="#18181B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <path d="M 76 160 C 76 105, 164 105, 164 160" fill="#18181B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        </svg>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
          style={{ left: `${split}%` }}
        />

        <input
          type="range"
          min={15}
          max={85}
          value={split}
          onChange={(e) => {
            setManual(true)
            setSplit(Number(e.target.value))
          }}
          aria-label="Compare raw green screen and keyed virtual set"
          className="absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  )
}

/* ============================================================================
   9. ANIMATED ATEM LIVE STREAMING SWITCHER (live-streaming)
   ============================================================================ */
function LiveSwitcherVisual() {
  const [pgm, setPgm] = useState(1)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (manual) return undefined
    const t = setInterval(() => setPgm((c) => (c >= 4 ? 1 : c + 1)), 2400)
    return () => clearInterval(t)
  }, [manual])

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-4 sm:p-5 shadow-2xl space-y-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
          <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          ON AIR · 1080p60 RTMP
        </span>
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
          DUAL FIBRE · 0% DROP
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-500/50 bg-[#08090C] p-3 aspect-[16/10] flex flex-col justify-between">
          <span className="font-mono text-[9px] text-emerald-400 font-semibold">PREVIEW</span>
          <p className="font-heading text-xs font-semibold text-zinc-300">CAM {pgm === 4 ? 1 : pgm + 1} · Ready</p>
        </div>
        <div className="rounded-xl border border-rose-500/60 bg-[#140B10] p-3 aspect-[16/10] flex flex-col justify-between">
          <span className="font-mono text-[9px] text-rose-400 font-semibold">PROGRAM · LIVE</span>
          <p className="font-heading text-xs font-semibold text-white">CAM {pgm} · Broadcast</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setManual(true)
              setPgm(n)
            }}
            className={`rounded-lg border py-2 font-mono text-[10px] font-semibold transition-colors duration-150 cursor-pointer ${
              pgm === n
                ? 'border-rose-500 bg-rose-600/25 text-white'
                : 'border-white/[0.1] bg-[#16171E] text-zinc-400 hover:text-white'
            }`}
          >
            CAM {n}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   10. CINEMATIC 2.39:1 ANAMORPHIC FRAME (property, wedding, family)
   ============================================================================ */
function CinematicFrameVisual({ variant }) {
  const isProperty = variant === 'property-videography'
  return (
    <div className="relative w-full rounded-2xl border border-white/[0.12] bg-[#0E0F13] p-5 shadow-2xl space-y-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-purple-400 font-semibold">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {isProperty ? '4K60 ARCHITECTURAL GIMBAL + DRONE' : 'CINEMA 2.39:1 STORY FILM SUITE'}
        </span>
        <span className="text-emerald-400">10-BIT GRADE</span>
      </div>

      <div className="rounded-xl border border-white/[0.1] bg-black overflow-hidden">
        <div className="h-4 bg-black" />
        <div className="relative h-[160px] bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.22),#0C0D12_75%)] flex items-center justify-center px-6">
          <svg viewBox="0 0 260 110" className="w-full h-full" aria-hidden="true">
            {isProperty ? (
              <>
                <polygon points="30,90 130,22 230,90" fill="none" stroke="rgba(168,85,247,0.65)" strokeWidth="1.5" />
                <rect x="65" y="54" width="130" height="36" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <line x1="20" y1="55" x2="240" y2="55" stroke="rgba(52,211,153,0.45)" strokeWidth="1" strokeDasharray="4 4" />
                <text x="130" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">16MM RECTILINEAR · LEVEL HORIZON</text>
              </>
            ) : (
              <>
                <circle cx="105" cy="52" r="22" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.5)" strokeWidth="1.2" />
                <circle cx="155" cy="52" r="22" fill="rgba(245,158,11,0.14)" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />
                <text x="130" y="96" textAnchor="middle" fill="#D4D4D8" fontSize="8.5" fontFamily="monospace">MULTI-CAM 4K · DISCRETE AUDIO</text>
              </>
            )}
          </svg>
        </div>
        <div className="h-4 bg-black" />
      </div>
    </div>
  )
}

export default function StudioServiceHeroVisual({ variant = 'default' }) {
  switch (variant) {
    case 'video-production':
      return (
        <RealStudioPhotoVisual
          src="/images/studio/studio-01-camera.jpg"
          alt="FrameCipher Studio Dhaka 4K Cinema Camera Production Rig"
        />
      )
    case 'corporate-video-production':
      return (
        <RealStudioPhotoVisual
          src="/images/studio/studio-02-recording.jpg"
          alt="Corporate Executive Video Recording Session at FrameCipher Studio Dhaka"
        />
      )
    case 'podcast':
      return (
        <RealStudioPhotoVisual
          src="/images/studio/studio-02-podcast.jpg"
          alt="Multi-Mic Acoustic Podcast Recording Studio in Dhaka"
        />
      )
    case 'rental':
    case 'equipment-and-facilities':
      return (
        <RealStudioPhotoVisual
          src="/images/studio/studio-02-wide.jpg"
          alt="FrameCipher Studio Dhaka Wide Soundstage and Lighting Grid"
        />
      )
    case 'event-video-production':
      return (
        <RealStudioPhotoVisual
          src="/images/events/barishal-bakerganj/881831630_122127106857437613_1066817032306745553_n.jpg"
          alt="Multi-Camera Live Event Production Coverage by FrameCipher Studio"
        />
      )
    case 'documentary-production':
      return <CinemaMonitorVisual />
    case 'commercial-video-production':
      return <CommercialStoryboardVisual isPromo={false} />
    case 'promotional-video-production':
      return <CommercialStoryboardVisual isPromo />
    case 'social-media-video-production':
      return <VerticalPhoneVisual />
    case 'video-marketing':
      return <VideoFunnelVisual />
    case 'voice-over':
      return <AudioConsoleVisual />
    case 'product-photography':
      return <ProductPhotoStudioVisual />
    case 'video-editing':
    case 'post-production':
      return <DaVinciSuiteVisual />
    case 'green-screen-video':
      return <GreenScreenVisual />
    case 'live-streaming':
      return <LiveSwitcherVisual />
    case 'property-videography':
    case 'wedding-videography':
    case 'family-video-productions':
      return <CinematicFrameVisual variant={variant} />
    default:
      return (
        <RealStudioPhotoVisual
          src="/images/studio/studio-01-set.jpg"
          alt="FrameCipher Studio Dhaka Production Set"
        />
      )
  }
}
