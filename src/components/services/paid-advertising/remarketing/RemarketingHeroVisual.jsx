'use client'

import React, { useState } from 'react'

const ORBITS = [
  { id: 'd7', r: 74, color: '#34D399' },
  { id: 'd14', r: 118, color: '#A855F7' },
  { id: 'd30', r: 162, color: '#C084FC' },
]

export default function RemarketingHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.18),rgba(52,211,153,0.1)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 390"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Closed-Loop Orbital Remarketing Recovery Icon Animation"
      >
        <defs>
          <linearGradient id="rmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="rmGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {ORBITS.map((o, idx) => {
          const active = hovered === o.id
          return (
            <g key={o.id}>
              <circle
                cx="270"
                cy="194"
                r={o.r}
                stroke={active ? o.color : 'rgba(255,255,255,0.11)'}
                strokeWidth={active ? '1.8' : '1.1'}
                strokeDasharray="4 6"
              />
              <circle
                cx="270"
                cy="194"
                r={o.r}
                stroke={o.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${Math.round(o.r * 1.1)} ${Math.round(o.r * 5.2)}`}
                filter="url(#rmGlow)"
                className={idx % 2 === 0 ? 'rm-spin-cw' : 'rm-spin-ccw'}
                style={{ animationDuration: `${8 + idx * 4}s` }}
              />
            </g>
          )
        })}

        {/* Orbit 1 Node: Shopping Cart Icon */}
        <g onMouseEnter={() => setHovered('d7')} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx="332" cy="148" r="22" fill="rgba(9,9,11,0.85)" stroke="#34D399" strokeWidth="1.5" />
          <g transform="translate(321, 137)" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="19" r="1.5" fill="#34D399" stroke="none" />
            <circle cx="17" cy="19" r="1.5" fill="#34D399" stroke="none" />
            <path d="M2 3h3l2.4 11h11l2.2-8H6" />
          </g>
        </g>

        {/* Orbit 2 Node: Eye / Product View Icon */}
        <g onMouseEnter={() => setHovered('d14')} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx="164" cy="248" r="22" fill="rgba(9,9,11,0.85)" stroke="#A855F7" strokeWidth="1.5" />
          <g transform="translate(152, 236)" stroke="#C084FC" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
            <circle cx="12" cy="12" r="3" />
          </g>
        </g>

        {/* Orbit 3 Node: User / Returning Visitor Icon */}
        <g onMouseEnter={() => setHovered('d30')} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx="412" cy="272" r="22" fill="rgba(9,9,11,0.85)" stroke="#C084FC" strokeWidth="1.5" />
          <g transform="translate(400, 260)" stroke="#FAFAFA" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </g>
        </g>

        {/* Central Recovery Refresh + Check Core Icon */}
        <circle cx="270" cy="194" r="38" fill="rgba(52,211,153,0.1)" stroke="url(#rmGrad)" strokeWidth="2.2" filter="url(#rmGlow)" />
        <g transform="translate(254, 178)" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 16a11 11 0 1 1-3.2-7.8L27 11" />
          <polyline points="27 5 27 11 21 11" />
          <path d="M11 16l3 3 6-6" stroke="#34D399" />
        </g>
      </svg>

      <style jsx>{`
        .rm-spin-cw { transform-origin: 270px 194px; animation: rmCw 10s linear infinite; }
        .rm-spin-ccw { transform-origin: 270px 194px; animation: rmCcw 14s linear infinite; }
        @keyframes rmCw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes rmCcw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      `}</style>
    </div>
  )
}
