'use client'

import React, { useState } from 'react'

const PANES = [
  { id: 'bing', x: 112, y: 60, color: '#38BDF8' },
  { id: 'copilot', x: 280, y: 60, color: '#A855F7' },
  { id: 'edge', x: 112, y: 196, color: '#34D399' },
  { id: 'linkedin', x: 280, y: 196, color: '#C084FC' },
]

export default function MicrosoftHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(14,165,233,0.16),rgba(147,51,234,0.12)_50%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 370"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Microsoft Advertising 4-Pane Window Icon Grid"
      >
        <defs>
          <linearGradient id="msCross" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="msGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <line x1="270" y1="36" x2="270" y2="334" stroke="url(#msCross)" strokeWidth="1.5" strokeDasharray="4 5" className="ms-flow" />
        <line x1="88" y1="186" x2="452" y2="186" stroke="url(#msCross)" strokeWidth="1.5" strokeDasharray="4 5" className="ms-flow" />

        {PANES.map((pane, idx) => {
          const active = hovered === pane.id
          return (
            <g
              key={pane.id}
              onMouseEnter={() => setHovered(pane.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer ms-pane"
              style={{ animationDelay: `${idx * 0.35}s` }}
            >
              <rect
                x={pane.x}
                y={pane.y}
                width="148"
                height="116"
                rx="16"
                fill={active ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.025)'}
                stroke={active ? pane.color : 'rgba(255,255,255,0.12)'}
                strokeWidth="1.35"
              />

              {/* Centered Platform Icon per Pane */}
              {idx === 0 && (
                /* Search Magnifier Icon */
                <g transform={`translate(${pane.x + 60}, ${pane.y + 30})`} stroke={pane.color} strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="22" y1="22" x2="17" y2="17" />
                </g>
              )}
              {idx === 1 && (
                /* Sparkles / Copilot AI Icon */
                <g transform={`translate(${pane.x + 60}, ${pane.y + 30})`} stroke={pane.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </g>
              )}
              {idx === 2 && (
                /* Globe / Edge Network Icon */
                <g transform={`translate(${pane.x + 60}, ${pane.y + 30})`} stroke={pane.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </g>
              )}
              {idx === 3 && (
                /* Briefcase / LinkedIn B2B Layer Icon */
                <g transform={`translate(${pane.x + 60}, ${pane.y + 30})`} stroke={pane.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </g>
              )}

              {/* Signal Strength Bar */}
              <rect x={pane.x + 24} y={pane.y + 82} width="100" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
              <rect x={pane.x + 24} y={pane.y + 82} width={76 + (idx % 2) * 14} height="5" rx="2.5" fill={pane.color} opacity="0.85" />
            </g>
          )
        })}

        {/* Central Shield / Conversion Tag Pulse Core */}
        <circle cx="270" cy="186" r="20" fill="#09090B" stroke="url(#msCross)" strokeWidth="2" filter="url(#msGlow)" />
        <path d="M265 186l3.5 3.5 7-7" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <style jsx>{`
        .ms-flow { animation: msDash 2s linear infinite; }
        .ms-pane { animation: msFloat 4.8s ease-in-out infinite; }
        @keyframes msDash { from { stroke-dashoffset: 27; } to { stroke-dashoffset: 0; } }
        @keyframes msFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
      `}</style>
    </div>
  )
}
