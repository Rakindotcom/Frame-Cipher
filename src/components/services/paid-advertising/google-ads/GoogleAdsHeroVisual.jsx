'use client'

import React, { useState } from 'react'

const SLOTS = [
  { id: 'search', y: 146, color: '#A855F7', barW: 205 },
  { id: 'shop', y: 220, color: '#34D399', barW: 175 },
  { id: 'pmax', y: 294, color: '#38BDF8', barW: 155 },
]

export default function GoogleAdsHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(147,51,234,0.18),rgba(56,189,248,0.08)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 380"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Google Ads Search Query Bar and Icon-Driven SERP Auction Ladder"
      >
        <defs>
          <linearGradient id="gBar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="gGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Top Floating Search Bar (Pure Icons + Skeleton Query) */}
        <g>
          <rect x="64" y="34" width="412" height="48" rx="24" fill="rgba(255,255,255,0.03)" stroke="url(#gBar)" strokeWidth="1.5" />
          {/* Search Magnifier Icon */}
          <circle cx="94" cy="58" r="8" stroke="#A855F7" strokeWidth="2" />
          <line x1="100" y1="64" x2="106" y2="70" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
          {/* Animated Query Skeleton Bars */}
          <rect x="122" y="55" width="146" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="276" y="55" width="68" height="6" rx="3" fill="rgba(168,85,247,0.45)" />
          <rect x="352" y="49" width="2" height="18" fill="#34D399" className="g-caret" />
          {/* Microphone / Voice Icon */}
          <g transform="translate(432, 48)" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="7" y="1" width="6" height="11" rx="3" />
            <path d="M4 10a6 6 0 0 0 12 0" />
            <line x1="10" y1="16" x2="10" y2="19" />
          </g>
        </g>

        {/* Prism Drop Connector */}
        <line x1="270" y1="82" x2="270" y2="128" stroke="url(#gBar)" strokeWidth="2" strokeDasharray="4 4" className="g-drop" />
        <polygon points="270,118 282,132 258,132" fill="rgba(168,85,247,0.3)" stroke="#A855F7" strokeWidth="1.2" />

        {/* 3 Icon-Driven SERP Slot Cards */}
        {SLOTS.map((slot, i) => {
          const active = hovered === slot.id
          return (
            <g
              key={slot.id}
              onMouseEnter={() => setHovered(slot.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer g-slot"
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              <rect
                x="64"
                y={slot.y}
                width="412"
                height="60"
                rx="16"
                fill={active ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.025)'}
                stroke={active ? slot.color : 'rgba(255,255,255,0.11)'}
                strokeWidth="1.25"
              />

              {/* Platform Channel Icon */}
              {i === 0 && (
                /* Target / Search Bullseye Icon */
                <g transform={`translate(86, ${slot.y + 18})`} stroke={slot.color} strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="12" cy="12" r="1.5" fill={slot.color} stroke="none" />
                </g>
              )}
              {i === 1 && (
                /* Shopping Tag Icon */
                <g transform={`translate(86, ${slot.y + 18})`} stroke={slot.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2H2v10l9.3 9.3a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4L12 2Z" />
                  <circle cx="7" cy="7" r="1.5" fill={slot.color} stroke="none" />
                </g>
              )}
              {i === 2 && (
                /* Layers / Performance Max Icon */
                <g transform={`translate(86, ${slot.y + 18})`} stroke={slot.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 12 12 17 22 12" />
                  <polyline points="2 17 12 22 22 17" />
                </g>
              )}

              {/* Wireframe Content & Auction Bar */}
              <rect x="128" y={slot.y + 18} width={slot.barW} height="6" rx="3" fill="rgba(255,255,255,0.22)" />
              <rect x="128" y={slot.y + 34} width="240" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
              <rect x="128" y={slot.y + 34} width={slot.barW - 15} height="5" rx="2.5" fill={slot.color} className="g-bar-pulse" style={{ animationDelay: `${i * 0.4}s` }} />

              {/* Right Upward Trend Icon */}
              <g transform={`translate(430, ${slot.y + 18})`} stroke={slot.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#gGlow)">
                <path d="M3 17L9 11L13 15L21 7" />
                <path d="M15 7H21V13" />
              </g>
            </g>
          )
        })}
      </svg>

      <style jsx>{`
        .g-caret { animation: gBlink 1.1s step-end infinite; }
        .g-drop { animation: gFlow 1.6s linear infinite; }
        .g-slot { animation: gFloat 4.8s ease-in-out infinite; }
        .g-bar-pulse { animation: gPulse 3.2s ease-in-out infinite; }
        @keyframes gBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes gFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
        @keyframes gFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        @keyframes gPulse { 0%, 100% { opacity: 0.7; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}
