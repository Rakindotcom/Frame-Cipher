'use client'

import React, { useState } from 'react'

const PINS = [
  { id: 'p1', x: 56, y: 48, w: 126, h: 158, color: '#E11D48' },
  { id: 'p2', x: 204, y: 30, w: 132, h: 192, color: '#A855F7' },
  { id: 'p3', x: 358, y: 58, w: 126, h: 148, color: '#34D399' },
  { id: 'p4', x: 56, y: 224, w: 126, h: 118, color: '#C084FC' },
  { id: 'p5', x: 204, y: 240, w: 132, h: 108, color: '#34D399' },
  { id: 'p6', x: 358, y: 224, w: 126, h: 118, color: '#E11D48' },
]

export default function PinterestHeroVisual() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(225,29,72,0.14),rgba(147,51,234,0.12)_50%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 380"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Pinterest Masonry Visual Discovery Pins and Visual Search Lens"
      >
        <defs>
          <filter id="pinGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {PINS.map((pin, idx) => {
          const active = hovered === pin.id
          const cx = pin.x + pin.w / 2
          const cy = pin.y + pin.h / 2
          return (
            <g
              key={pin.id}
              onMouseEnter={() => setHovered(pin.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer pin-float"
              style={{ animationDelay: `${idx * 0.35}s` }}
            >
              <rect
                x={pin.x}
                y={pin.y}
                width={pin.w}
                height={pin.h}
                rx="18"
                fill={active ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.025)'}
                stroke={active ? pin.color : 'rgba(255,255,255,0.12)'}
                strokeWidth="1.25"
              />
              {/* Bookmark / Pin Dot in Top-Right */}
              <circle cx={pin.x + pin.w - 18} cy={pin.y + 18} r="5" fill={pin.color} opacity="0.85" />

              {/* Centered Platform Icon per Pin */}
              {idx === 0 && (
                /* Shopping Bag Icon */
                <g transform={`translate(${cx - 12}, ${cy - 12})`} stroke={pin.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </g>
              )}
              {idx === 2 && (
                /* Image / Photo Icon */
                <g transform={`translate(${cx - 12}, ${cy - 12})`} stroke={pin.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </g>
              )}
              {idx === 3 && (
                /* Search Icon */
                <g transform={`translate(${cx - 11}, ${cy - 11})`} stroke={pin.color} strokeWidth="2" strokeLinecap="round">
                  <circle cx="10" cy="10" r="7" />
                  <line x1="20" y1="20" x2="15" y2="15" />
                </g>
              )}
              {idx === 4 && (
                /* Heart / Save Icon */
                <g transform={`translate(${cx - 12}, ${cy - 12})`} stroke={pin.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                </g>
              )}
              {idx === 5 && (
                /* Tag / Price Icon */
                <g transform={`translate(${cx - 12}, ${cy - 12})`} stroke={pin.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2H2v10l9.3 9.3a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4L12 2Z" />
                  <circle cx="7" cy="7" r="1.5" fill={pin.color} stroke="none" />
                </g>
              )}
            </g>
          )
        })}

        {/* Animated Visual Search Crosshair Lens over Hero Pin */}
        <g className="pin-lens" pointerEvents="none">
          <circle cx="270" cy="126" r="30" stroke="#A855F7" strokeWidth="2" strokeDasharray="6 4" filter="url(#pinGlow)" />
          <circle cx="270" cy="126" r="6" fill="#34D399" />
          <line x1="270" y1="86" x2="270" y2="98" stroke="#34D399" strokeWidth="1.6" />
          <line x1="270" y1="154" x2="270" y2="166" stroke="#34D399" strokeWidth="1.6" />
          <line x1="230" y1="126" x2="242" y2="126" stroke="#34D399" strokeWidth="1.6" />
          <line x1="298" y1="126" x2="310" y2="126" stroke="#34D399" strokeWidth="1.6" />
        </g>
      </svg>

      <style jsx>{`
        .pin-float { animation: pinBob 5.2s ease-in-out infinite; }
        .pin-lens { transform-origin: 270px 126px; animation: pinScan 4.2s ease-in-out infinite; }
        @keyframes pinBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes pinScan { 0%, 100% { transform: scale(0.92); opacity: 0.7; } 50% { transform: scale(1.12); opacity: 1; } }
      `}</style>
    </div>
  )
}
