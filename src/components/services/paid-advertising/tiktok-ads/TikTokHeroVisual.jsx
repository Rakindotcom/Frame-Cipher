'use client'

import React from 'react'

const LEFT_BARS = [42, 74, 56, 92, 64, 82, 48]
const RIGHT_BARS = [54, 86, 62, 96, 70, 52, 78]

export default function TikTokHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.15),rgba(34,211,238,0.1)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 380"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="TikTok 9:16 Vertical Creative Frame with Animated Soundwave Equalizer"
      >
        <defs>
          <linearGradient id="ttFrame" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <filter id="ttGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Animated Equalizer Bars */}
        {LEFT_BARS.map((h, i) => (
          <rect
            key={`l-${i}`}
            x={48 + i * 16}
            y={190 - h / 2}
            width="6"
            height={h}
            rx="3"
            fill={i % 2 === 0 ? '#22D3EE' : '#A855F7'}
            opacity="0.72"
            className="tt-eq"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}

        {/* Right Animated Equalizer Bars */}
        {RIGHT_BARS.map((h, i) => (
          <rect
            key={`r-${i}`}
            x={384 + i * 16}
            y={190 - h / 2}
            width="6"
            height={h}
            rx="3"
            fill={i % 2 === 0 ? '#EC4899' : '#34D399'}
            opacity="0.72"
            className="tt-eq"
            style={{ animationDelay: `${i * 0.18 + 0.2}s` }}
          />
        ))}

        {/* Center Borderless Floating 9:16 Vertical Video Frame */}
        <g className="tt-frame-float">
          <rect
            x="184"
            y="34"
            width="172"
            height="312"
            rx="28"
            fill="rgba(255,255,255,0.025)"
            stroke="url(#ttFrame)"
            strokeWidth="2"
            filter="url(#ttGlow)"
          />

          {/* Top Music Note + Live Pulse Dot */}
          <circle cx="212" cy="60" r="4" fill="#EC4899" className="tt-rec" />
          <g transform="translate(316, 48)" stroke="#22D3EE" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l10-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="16" cy="16" r="3" />
          </g>

          {/* Center Play / Retention Ring */}
          <circle cx="270" cy="176" r="40" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <circle cx="270" cy="176" r="40" stroke="url(#ttFrame)" strokeWidth="3.2" strokeDasharray="172 80" strokeLinecap="round" className="tt-spin" />
          <polygon points="262,161 288,176 262,191" fill="#FFFFFF" opacity="0.92" />

          {/* Right-side Vertical Social Action Icons (Heart, Comment, Share) */}
          <g transform="translate(320, 212)" stroke="#EC4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="tt-spark">
            <path d="M16 4.5a3.8 3.8 0 0 0-5.4 0L10 5.1l-.6-.6a3.8 3.8 0 0 0-5.4 5.4l.6.6L10 16l5.4-5.5.6-.6a3.8 3.8 0 0 0 0-5.4z" />
          </g>
          <g transform="translate(321, 244)" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 11a2 2 0 0 1-2 2H6l-3 3V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2z" />
          </g>
          <g transform="translate(321, 274)" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="11 4 17 9 11 14" />
            <path d="M3 16v-2a5 5 0 0 1 5-5h9" />
          </g>

          {/* Bottom Skeleton Caption + Shopping Cart Icon Pill */}
          <rect x="204" y="280" width="94" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <rect x="204" y="293" width="66" height="4.5" rx="2.25" fill="rgba(255,255,255,0.12)" />
          <rect x="204" y="308" width="132" height="22" rx="11" fill="rgba(168,85,247,0.25)" stroke="#A855F7" strokeWidth="1" />
          <g transform="translate(261, 311)" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="13" r="1" fill="#34D399" stroke="none" />
            <circle cx="13" cy="13" r="1" fill="#34D399" stroke="none" />
            <path d="M1 2h2.5l1.8 8h8.2l1.6-6H4.5" />
          </g>
        </g>
      </svg>

      <style jsx>{`
        .tt-frame-float { animation: ttBob 5s ease-in-out infinite; }
        .tt-spin { transform-origin: 270px 176px; animation: ttRot 4.5s linear infinite; }
        .tt-eq { transform-box: fill-box; transform-origin: center; animation: ttWave 1.6s ease-in-out infinite; }
        .tt-rec { animation: ttBlink 1.4s ease-in-out infinite; }
        .tt-spark { animation: ttPulse 2.2s ease-in-out infinite; }
        @keyframes ttBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes ttRot { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ttWave { 0%, 100% { transform: scaleY(0.55); opacity: 0.45; } 50% { transform: scaleY(1.15); opacity: 0.95; } }
        @keyframes ttBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
        @keyframes ttPulse { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}
