'use client'

import React, { useState } from 'react'

const STAGES = [
  { id: 'icp', y: 48, topW: 350, botW: 280, color: '#A855F7' },
  { id: 'qual', y: 126, topW: 266, botW: 196, color: '#C084FC' },
  { id: 'sql', y: 204, topW: 182, botW: 118, color: '#34D399' },
]

export default function LeadGenHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_55%,rgba(147,51,234,0.18),rgba(52,211,153,0.1)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 390"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Icon-Driven Lead Qualification Funnel to CRM Pipeline"
      >
        <defs>
          <linearGradient id="lgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="lgGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Cascading Lead Particles */}
        {[175, 225, 270, 315, 365].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy="22"
            r="3.2"
            fill={i % 2 === 0 ? '#A855F7' : '#34D399'}
            className="lg-drop"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        ))}

        {/* 3 Geometric Funnel Tiers with Vector Icons */}
        {STAGES.map((st, idx) => {
          const active = hovered === st.id
          const x1 = 270 - st.topW / 2
          const x2 = 270 + st.topW / 2
          const x3 = 270 + st.botW / 2
          const x4 = 270 - st.botW / 2
          const h = 64
          const pts = `${x1},${st.y} ${x2},${st.y} ${x3},${st.y + h} ${x4},${st.y + h}`

          return (
            <g
              key={st.id}
              onMouseEnter={() => setHovered(st.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer lg-tier"
              style={{ animationDelay: `${idx * 0.3}s` }}
            >
              <polygon
                points={pts}
                fill={active ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.025)'}
                stroke={active ? st.color : 'rgba(255,255,255,0.14)'}
                strokeWidth="1.4"
              />
              {idx === 0 && (
                /* Users / Audience Icon */
                <g transform="translate(258, 68)" stroke={st.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </g>
              )}
              {idx === 1 && (
                /* Sliders / Filter Icon */
                <g transform="translate(258, 146)" stroke={st.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </g>
              )}
              {idx === 2 && (
                /* Verified User Check Icon */
                <g transform="translate(258, 224)" stroke={st.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </g>
              )}
            </g>
          )
        })}

        <line x1="270" y1="268" x2="270" y2="306" stroke="url(#lgGrad)" strokeWidth="2.5" strokeDasharray="4 4" className="lg-stream" />

        {/* Bottom Glowing Check-Shield / Revenue Core (Pure Icon) */}
        <g>
          <circle cx="270" cy="340" r="32" fill="rgba(52,211,153,0.1)" stroke="#34D399" strokeWidth="2" filter="url(#lgGlow)" />
          <g transform="translate(258, 328)" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" stroke="#34D399" />
          </g>
        </g>
      </svg>

      <style jsx>{`
        .lg-drop { animation: lgFall 2.8s ease-in infinite; }
        .lg-stream { animation: lgDash 1.4s linear infinite; }
        .lg-tier { animation: lgBreathe 4.6s ease-in-out infinite; }
        @keyframes lgFall { 0% { transform: translateY(0px); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(250px); opacity: 0; } }
        @keyframes lgDash { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
        @keyframes lgBreathe { 0%, 100% { opacity: 0.88; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}
