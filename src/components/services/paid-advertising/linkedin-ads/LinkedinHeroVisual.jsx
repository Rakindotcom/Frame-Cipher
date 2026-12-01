'use client'

import React, { useState } from 'react'

const COMMITTEE = [
  { id: 'ceo', x: 270, y: 66, color: '#A855F7' },
  { id: 'cmo', x: 112, y: 162, color: '#38BDF8' },
  { id: 'cto', x: 428, y: 162, color: '#38BDF8' },
  { id: 'ops', x: 146, y: 306, color: '#34D399' },
  { id: 'cfo', x: 394, y: 306, color: '#34D399' },
]

export default function LinkedinHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.16),rgba(147,51,234,0.14)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 390"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="LinkedIn B2B Buying Committee Icon Matrix"
      >
        <defs>
          <linearGradient id="liGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A66C2" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="liGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="270" cy="198" r="142" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" className="li-spin" />
        <circle cx="270" cy="198" r="94" stroke="rgba(14,165,233,0.22)" strokeDasharray="2 5" />

        {COMMITTEE.map((m, i) => {
          const active = hovered === m.id
          return (
            <line
              key={`beam-${m.id}`}
              x1="270"
              y1="198"
              x2={m.x}
              y2={m.y}
              stroke={active ? m.color : 'rgba(148,163,184,0.24)'}
              strokeWidth={active ? '2.2' : '1.25'}
              strokeDasharray="4 4"
              className="li-beam"
              style={{ animationDelay: `${i * 0.28}s` }}
            />
          )
        })}

        {/* Central LinkedIn 'in' Emblem Core */}
        <g>
          <rect x="234" y="162" width="72" height="72" rx="18" fill="rgba(9,9,11,0.8)" stroke="url(#liGrad)" strokeWidth="2.2" filter="url(#liGlow)" />
          <text x="270" y="209" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800" fontFamily="system-ui, sans-serif">
            in
          </text>
        </g>

        {/* 5 Floating Icon-Only Decision-Maker Nodes */}
        {COMMITTEE.map((m, i) => {
          const active = hovered === m.id
          return (
            <g
              key={m.id}
              onMouseEnter={() => setHovered(m.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer li-node"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <circle
                cx={m.x}
                cy={m.y}
                r="28"
                fill={active ? 'rgba(255,255,255,0.08)' : 'rgba(9,9,11,0.78)'}
                stroke={active ? m.color : 'rgba(255,255,255,0.16)'}
                strokeWidth="1.5"
              />
              {i === 0 && (
                /* Crown / C-Suite Icon */
                <g transform={`translate(${m.x - 12}, ${m.y - 12})`} stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18L5 7L10 12L12 5L14 12L19 7L21 18H3Z" />
                </g>
              )}
              {i === 1 && (
                /* Briefcase / Executive Icon */
                <g transform={`translate(${m.x - 12}, ${m.y - 12})`} stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </g>
              )}
              {i === 2 && (
                /* Building / Enterprise Icon */
                <g transform={`translate(${m.x - 12}, ${m.y - 12})`} stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <path d="M9 22v-4h6v4" />
                  <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
                </g>
              )}
              {i === 3 && (
                /* BarChart / RevOps Icon */
                <g transform={`translate(${m.x - 12}, ${m.y - 12})`} stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </g>
              )}
              {i === 4 && (
                /* ShieldCheck / Finance Approval Icon */
                <g transform={`translate(${m.x - 12}, ${m.y - 12})`} stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </g>
              )}
            </g>
          )
        })}
      </svg>

      <style jsx>{`
        .li-spin { transform-origin: 270px 198px; animation: liRot 34s linear infinite; }
        .li-beam { animation: liDash 2s linear infinite; }
        .li-node { animation: liFloat 4.8s ease-in-out infinite; }
        @keyframes liRot { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes liDash { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
        @keyframes liFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
      `}</style>
    </div>
  )
}
