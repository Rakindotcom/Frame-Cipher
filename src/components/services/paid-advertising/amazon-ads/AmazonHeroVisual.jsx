'use client'

import React, { useState } from 'react'

export default function AmazonHeroVisual() {
  const [hovered, setHovered] = useState(null)

  const shelves = [
    { id: 'sp', x: 64, y: 74, w: 120, color: '#F97316' },
    { id: 'sb', x: 210, y: 42, w: 120, color: '#A855F7' },
    { id: 'dsp', x: 356, y: 74, w: 120, color: '#34D399' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_52%,rgba(249,115,22,0.16),rgba(147,51,234,0.1)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 390"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Amazon Marketplace Flywheel and Buy-Box Icon Animation"
      >
        <defs>
          <linearGradient id="amzSmile" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="amzGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="270" cy="224" rx="218" ry="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" />
        <ellipse cx="270" cy="224" rx="152" ry="46" stroke="rgba(249,115,22,0.22)" strokeDasharray="2 5" className="amz-orbit" />

        {shelves.map((s, i) => {
          const cx = s.x + s.w / 2
          const active = hovered === s.id
          return (
            <path
              key={`c-${s.id}`}
              d={`M ${cx} ${s.y + 84} Q ${cx} 192 270 224`}
              stroke={active ? s.color : 'rgba(255,255,255,0.16)'}
              strokeWidth={active ? '2' : '1.2'}
              strokeDasharray="4 4"
              className="amz-flow"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          )
        })}

        {/* 3 Icon-Only Product Shelf Cards */}
        {shelves.map((s, i) => {
          const active = hovered === s.id
          return (
            <g
              key={s.id}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer amz-float"
              style={{ animationDelay: `${i * 0.45}s` }}
            >
              <rect
                x={s.x}
                y={s.y}
                width={s.w}
                height="84"
                rx="16"
                fill={active ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.025)'}
                stroke={active ? s.color : 'rgba(255,255,255,0.12)'}
                strokeWidth="1.25"
              />

              {/* Distinct Vector Icon per Shelf */}
              {i === 0 && (
                /* Package / Box Icon */
                <g transform={`translate(${s.x + 18}, ${s.y + 18})`} stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
                  <path d="M3 7L12 12L21 7" />
                  <path d="M12 12V22" />
                </g>
              )}
              {i === 1 && (
                /* Crown / Brand Storefront Icon */
                <g transform={`translate(${s.x + 18}, ${s.y + 18})`} stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18L5 7L10 12L12 5L14 12L19 7L21 18H3Z" />
                </g>
              )}
              {i === 2 && (
                /* Trending Growth Chart Icon */
                <g transform={`translate(${s.x + 18}, ${s.y + 18})`} stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17L9 11L13 15L21 7" />
                  <path d="M15 7H21V13" />
                </g>
              )}

              {/* Wireframe Skeleton Lines beside Icon */}
              <rect x={s.x + 50} y={s.y + 21} width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
              <rect x={s.x + 50} y={s.y + 32} width="34" height="4" rx="2" fill="rgba(255,255,255,0.12)" />

              {/* 5 Mini Star Icons */}
              {[0, 1, 2, 3, 4].map((st) => (
                <circle key={st} cx={s.x + 20 + st * 11} cy={s.y + 56} r="2.6" fill="#F97316" opacity={0.9} />
              ))}

              {/* Bid Progress Bar */}
              <rect x={s.x + 16} y={s.y + 68} width={s.w - 32} height="4" rx="2" fill="rgba(255,255,255,0.08)" />
              <rect x={s.x + 16} y={s.y + 68} width={Math.round((s.w - 32) * 0.78)} height="4" rx="2" fill={s.color} />
            </g>
          )
        })}

        {/* Central Buy-Box Shopping Cart Icon Core */}
        <g>
          <circle cx="270" cy="224" r="42" fill="rgba(9,9,11,0.65)" stroke="url(#amzSmile)" strokeWidth="2" />
          <circle cx="270" cy="224" r="54" stroke="#F97316" strokeOpacity="0.25" strokeDasharray="6 6" className="amz-spin" />
          <g transform="translate(254, 208)" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="26" r="2" fill="#34D399" stroke="none" />
            <circle cx="23" cy="26" r="2" fill="#34D399" stroke="none" />
            <path d="M2 4H6L9 20H25L29 8H8" />
          </g>
        </g>

        {/* Signature Amazon Smile Trajectory Arc */}
        <path d="M 88 292 Q 270 375 446 286" stroke="rgba(255,255,255,0.1)" strokeWidth="5" strokeLinecap="round" />
        <path d="M 88 292 Q 270 375 446 286" stroke="url(#amzSmile)" strokeWidth="4.5" strokeLinecap="round" filter="url(#amzGlow)" className="amz-smile-draw" />
        <path d="M 432 280 L 450 284 L 440 301" stroke="#34D399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#amzGlow)" className="amz-arrow" />
      </svg>

      <style jsx>{`
        .amz-float { animation: amzBob 4.8s ease-in-out infinite; }
        .amz-flow { animation: amzDash 2.2s linear infinite; }
        .amz-spin { transform-origin: 270px 224px; animation: amzRot 18s linear infinite; }
        .amz-orbit { transform-origin: 270px 224px; animation: amzPulse 4s ease-in-out infinite; }
        .amz-smile-draw { stroke-dasharray: 420; stroke-dashoffset: 420; animation: amzSmile 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .amz-arrow { animation: amzArrowPop 3.4s ease-in-out infinite; }
        @keyframes amzBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes amzDash { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
        @keyframes amzRot { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes amzPulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.9; } }
        @keyframes amzSmile { 0% { stroke-dashoffset: 420; opacity: 0.3; } 20% { opacity: 1; } 75%, 92% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: -420; opacity: 0; } }
        @keyframes amzArrowPop { 0%, 50% { opacity: 0.25; } 75%, 92% { opacity: 1; } 100% { opacity: 0.25; } }
      `}</style>
    </div>
  )
}
