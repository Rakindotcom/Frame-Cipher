'use client'

import React, { useState } from 'react'

const CITATIONS = [
  { id: 'brand', y: 92, color: '#34D399', bars: [78, 52] },
  { id: 'compare', y: 174, color: '#A855F7', bars: [86, 60] },
  { id: 'action', y: 256, color: '#C084FC', bars: [72, 48] },
]

export default function ChatGptHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_48%_50%,rgba(16,185,129,0.16),rgba(147,51,234,0.14)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 390"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AI Prompt-to-Citation Neural Constellation Visual"
      >
        <defs>
          <linearGradient id="gptGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <filter id="gptGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left: Chat Bubble Prompt Icon + Typing Waveform */}
        <g className="gpt-float">
          <rect x="28" y="156" width="136" height="84" rx="18" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
          {/* Message Square Icon */}
          <g transform="translate(44, 174)" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
          </g>
          <rect x="74" y="178" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <rect x="74" y="190" width="54" height="4.5" rx="2.25" fill="rgba(255,255,255,0.14)" />
          {/* Animated Prompt Dots */}
          <circle cx="48" cy="218" r="3" fill="#34D399" className="gpt-cursor" />
          <circle cx="60" cy="218" r="3" fill="#A855F7" className="gpt-cursor" style={{ animationDelay: '0.3s' }} />
          <circle cx="72" cy="218" r="3" fill="#C084FC" className="gpt-cursor" style={{ animationDelay: '0.6s' }} />
        </g>

        <path d="M 164 198 L 216 198" stroke="url(#gptGrad)" strokeWidth="2" strokeDasharray="4 5" className="gpt-stream" />

        {/* Center: Rotating 6-Petal AI Neural Bloom + Sparkle Core Icon */}
        <g className="gpt-bloom">
          <circle cx="272" cy="198" r="58" stroke="rgba(52,211,153,0.2)" strokeDasharray="3 5" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="272"
              cy="198"
              rx="40"
              ry="16"
              stroke="url(#gptGrad)"
              strokeWidth="1.4"
              opacity="0.75"
              transform={`rotate(${deg} 272 198)`}
            />
          ))}
        </g>
        <circle cx="272" cy="198" r="20" fill="#09090B" stroke="#34D399" strokeWidth="2" filter="url(#gptGlow)" />
        {/* 4-Point AI Sparkle Icon */}
        <path
          d="M 272 186 L 275 195 L 284 198 L 275 201 L 272 210 L 269 201 L 260 198 L 269 195 Z"
          fill="#FFFFFF"
        />

        {/* Right: 3 Icon-Only Citation & Answer Nodes */}
        {CITATIONS.map((c, i) => {
          const active = hovered === c.id
          return (
            <g
              key={c.id}
              onMouseEnter={() => setHovered(c.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <path
                d={`M 326 198 C 350 198, 350 ${c.y + 28}, 374 ${c.y + 28}`}
                stroke={active ? c.color : 'rgba(148,163,184,0.25)'}
                strokeWidth={active ? '2' : '1.25'}
                strokeDasharray="4 4"
                className="gpt-stream"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <g className="gpt-float" style={{ animationDelay: `${i * 0.4}s` }}>
                <rect
                  x="374"
                  y={c.y}
                  width="140"
                  height="56"
                  rx="14"
                  fill={active ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.025)'}
                  stroke={active ? c.color : 'rgba(255,255,255,0.12)'}
                  strokeWidth="1.25"
                />
                {i === 0 && (
                  /* Verified Check Badge Icon */
                  <g transform={`translate(390, ${c.y + 18})`} stroke={c.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="10" cy="10" r="9" />
                    <path d="M6.5 10L9 12.5L13.5 7.5" />
                  </g>
                )}
                {i === 1 && (
                  /* Link / Citation Icon */
                  <g transform={`translate(390, ${c.y + 18})`} stroke={c.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 12a4 4 0 0 0 6 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5" />
                    <path d="M12 8a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5" />
                  </g>
                )}
                {i === 2 && (
                  /* Zap / Action Icon */
                  <g transform={`translate(390, ${c.y + 18})`} stroke={c.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 2 3 11 10 11 9 18 17 9 10 9 11 2" />
                  </g>
                )}
                <rect x="420" y={c.y + 20} width={c.bars[0]} height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
                <rect x="420" y={c.y + 32} width={c.bars[1]} height="4.5" rx="2.25" fill={c.color} opacity="0.7" />
              </g>
            </g>
          )
        })}
      </svg>

      <style jsx>{`
        .gpt-bloom { transform-origin: 272px 198px; animation: gptSpin 26s linear infinite; }
        .gpt-stream { animation: gptDash 1.8s linear infinite; }
        .gpt-float { animation: gptBob 4.6s ease-in-out infinite; }
        .gpt-cursor { animation: gptBlink 1.5s ease-in-out infinite; }
        @keyframes gptSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes gptDash { from { stroke-dashoffset: 27; } to { stroke-dashoffset: 0; } }
        @keyframes gptBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes gptBlink { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}
