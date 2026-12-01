'use client'

import React, { useState } from 'react'

const NODES = [
  {
    id: 'h1',
    tag: 'H1',
    label: 'Search Intent',
    score: '98',
    y: 78,
    barW: 195,
    accent: '#A855F7',
  },
  {
    id: 'meta',
    tag: 'META',
    label: 'CTR Snippet',
    score: '96',
    y: 138,
    barW: 165,
    accent: '#C084FC',
  },
  {
    id: 'entity',
    tag: 'ENTITY',
    label: 'Semantic Graph',
    score: '99',
    y: 198,
    barW: 215,
    accent: '#34D399',
  },
  {
    id: 'links',
    tag: 'LINK',
    label: 'Internal Silos',
    score: '95',
    y: 258,
    barW: 175,
    accent: '#A855F7',
  },
  {
    id: 'schema',
    tag: 'JSON',
    label: 'Schema Markup',
    score: '100',
    y: 318,
    barW: 150,
    accent: '#34D399',
  },
]

export default function OnPageSeoVisual() {
  const [activeId, setActiveId] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      {/* Soft Ambient Radial Aura (no card, no border — melts into #09090B) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(147,51,234,0.16),rgba(52,211,153,0.05)_45%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 420"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animated on-page SEO semantic structure scan and organic ranking growth"
      >
        <defs>
          {/* Vertical Laser Scan Beam Gradient */}
          <linearGradient id="opScanBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </linearGradient>

          {/* Horizontal Laser Edge Line */}
          <linearGradient id="opScanLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0" />
            <stop offset="25%" stopColor="#A855F7" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#34D399" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </linearGradient>

          {/* Ranking Trajectory Stroke Gradient */}
          <linearGradient id="opCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7E22CE" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>

          {/* Area Glow Beneath Trajectory */}
          <linearGradient id="opCurveArea" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.18" />
            <stop offset="65%" stopColor="#9333EA" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>

          {/* Orbit Ring Gradient */}
          <linearGradient id="opRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.6" />
          </linearGradient>

          {/* Neon Glow Filter */}
          <filter id="opGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Background Concentric Subtle Radar Arcs (pure lines, no box bg) */}
        <g opacity="0.28">
          <circle cx="370" cy="215" r="145" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 6" />
          <circle cx="370" cy="215" r="105" stroke="rgba(168,85,247,0.22)" strokeDasharray="2 5" className="op-ring-spin" />
          <circle cx="370" cy="215" r="65" stroke="rgba(52,211,153,0.2)" strokeDasharray="4 4" />
        </g>

        {/* 2. Semantic Spine (Left vertical axis connecting all 5 On-Page layers) */}
        <line
          x1="46"
          y1="62"
          x2="46"
          y2="342"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.25"
        />
        <line
          x1="46"
          y1="62"
          x2="46"
          y2="342"
          stroke="url(#opCurveGrad)"
          strokeWidth="2"
          strokeDasharray="48 240"
          className="op-spine-pulse"
        />

        {/* 3. Animated Signal Connectors from Page Layers to Ranking Core */}
        {NODES.map((node, i) => {
          const isActive = activeId === node.id
          const startX = 285
          const startY = node.y + 12
          const midX = 315 + (i % 2) * 14
          const targetX = 370
          const targetY = 215
          const pathD = `M ${startX} ${startY} L ${midX} ${startY} L ${targetX} ${targetY}`
          return (
            <g key={`conn-${node.id}`}>
              <path
                d={pathD}
                stroke={isActive ? node.accent : 'rgba(148,163,184,0.22)'}
                strokeWidth={isActive ? '1.8' : '1'}
                strokeDasharray="3 4"
                className="op-flow-line"
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            </g>
          )
        })}

        {/* 4. Five Floating Semantic Page Layers (Transparent — No Solid Card Box) */}
        {NODES.map((node, i) => {
          const isActive = activeId === node.id
          return (
            <g
              key={node.id}
              onMouseEnter={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
              className="cursor-pointer op-layer-float"
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              {/* Spine Intersection Node */}
              <circle
                cx="46"
                cy={node.y + 12}
                r={isActive ? 6 : 4.5}
                fill="#09090B"
                stroke={isActive ? node.accent : 'rgba(168,85,247,0.65)'}
                strokeWidth="1.75"
              />
              <circle
                cx="46"
                cy={node.y + 12}
                r="2"
                fill={node.accent}
              />

              {/* Horizontal Branch Tick */}
              <line
                x1="52"
                y1={node.y + 12}
                x2="68"
                y2={node.y + 12}
                stroke={isActive ? node.accent : 'rgba(255,255,255,0.16)'}
                strokeWidth="1.25"
              />

              {/* Tag Pill (Minimal translucent outline only) */}
              <rect
                x="68"
                y={node.y}
                width="54"
                height="24"
                rx="6"
                fill={isActive ? 'rgba(147,51,234,0.18)' : 'rgba(255,255,255,0.03)'}
                stroke={isActive ? node.accent : 'rgba(255,255,255,0.14)'}
                strokeWidth="1"
              />
              <text
                x="95"
                y={node.y + 15.5}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#C084FC'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="600"
              >
                {node.tag}
              </text>

              {/* Layer Label */}
              <text
                x="132"
                y={node.y + 9}
                fill="#FAFAFA"
                fontSize="12"
                fontWeight="500"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                {node.label}
              </text>

              {/* Score Value */}
              <text
                x="280"
                y={node.y + 9}
                textAnchor="end"
                fill={node.accent}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="600"
              >
                {node.score}%
              </text>

              {/* Wireframe Progress Track */}
              <rect
                x="132"
                y={node.y + 16}
                width="148"
                height="4"
                rx="2"
                fill="rgba(255,255,255,0.08)"
              />
              {/* Animated Signal Fill Bar */}
              <rect
                x="132"
                y={node.y + 16}
                width={Math.round((node.barW / 225) * 148)}
                height="4"
                rx="2"
                fill={node.accent}
                opacity={isActive ? 1 : 0.78}
                className="op-bar-shimmer"
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            </g>
          )
        })}

        {/* 5. Sweeping Crawler Scan Beam over the Semantic Layers */}
        <g className="op-scanner" pointerEvents="none">
          <rect x="34" y="58" width="258" height="36" fill="url(#opScanBeam)" />
          <line x1="34" y1="76" x2="292" y2="76" stroke="url(#opScanLine)" strokeWidth="1.5" />
        </g>

        {/* 6. Right-Side Borderless Floating Ranking Growth Lens (Transparent Glass, No Solid Box) */}
        <g className="op-lens-float">
          {/* Outer Luminous Ring */}
          <circle
            cx="395"
            cy="215"
            r="96"
            fill="rgba(9,9,11,0.35)"
            stroke="url(#opRingGrad)"
            strokeWidth="2"
          />

          {/* Subtle Inner Grid Crosshairs */}
          <line x1="322" y1="215" x2="468" y2="215" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <line x1="395" y1="142" x2="395" y2="288" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Area Fill under Growth Curve */}
          <path
            d="M 332 260 C 352 252, 360 232, 376 236 C 392 240, 404 198, 422 192 C 436 187, 444 170, 456 158 L 456 268 L 332 268 Z"
            fill="url(#opCurveArea)"
          />

          {/* Ghost Track */}
          <path
            d="M 332 260 C 352 252, 360 232, 376 236 C 392 240, 404 198, 422 192 C 436 187, 444 170, 456 158"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Animated Glowing Growth Trajectory */}
          <path
            d="M 332 260 C 352 252, 360 232, 376 236 C 392 240, 404 198, 422 192 C 436 187, 444 170, 456 158"
            stroke="url(#opCurveGrad)"
            strokeWidth="4.2"
            strokeLinecap="round"
            filter="url(#opGlow)"
            className="op-growth-stroke"
          />

          {/* Peak Arrowhead */}
          <path
            d="M 441 158 L 456 158 L 456 173"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#opGlow)"
            className="op-peak-pulse"
          />

          {/* Key Vertices */}
          <circle cx="332" cy="260" r="3.5" fill="#A855F7" />
          <circle cx="376" cy="236" r="3.5" fill="#C084FC" />
          <circle cx="422" cy="192" r="3.5" fill="#34D399" />

          {/* Breakthrough Peak Beacon */}
          <circle cx="456" cy="158" r="9" fill="#34D399" opacity="0.22" className="op-beacon" />
          <circle cx="456" cy="158" r="4" fill="#FFFFFF" />

          {/* Rising Ambient Spark Particles */}
          <circle cx="355" cy="245" r="2" fill="#A855F7" className="op-spark op-spark-1" />
          <circle cx="402" cy="222" r="2" fill="#34D399" className="op-spark op-spark-2" />
          <circle cx="436" cy="205" r="1.8" fill="#C084FC" className="op-spark op-spark-3" />

          {/* Minimal Floating Lens Caption */}
          <text
            x="395"
            y="292"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            fontFamily="monospace"
            letterSpacing="1.4"
          >
            SERP VELOCITY
          </text>
        </g>
      </svg>

      <style jsx>{`
        .op-scanner {
          animation: opScanVertical 4.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }

        .op-spine-pulse {
          animation: opSpineFlow 3.4s linear infinite;
        }

        .op-flow-line {
          animation: opDashFlow 2.6s linear infinite;
        }

        .op-ring-spin {
          transform-origin: 370px 215px;
          animation: opSlowSpin 28s linear infinite;
        }

        .op-layer-float {
          animation: opSubtleFloat 5.2s ease-in-out infinite;
        }

        .op-lens-float {
          animation: opLensHover 5.8s ease-in-out infinite;
        }

        .op-growth-stroke {
          stroke-dasharray: 220;
          stroke-dashoffset: 220;
          animation: opDrawCurve 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .op-peak-pulse {
          animation: opPeakGlow 3.6s ease-in-out infinite;
        }

        .op-beacon {
          transform-origin: 456px 158px;
          animation: opBeaconPing 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .op-bar-shimmer {
          animation: opBarPulse 4.6s ease-in-out infinite;
        }

        .op-spark {
          animation: opSparkRise 3s ease-out infinite;
        }
        .op-spark-2 {
          animation-delay: 0.9s;
        }
        .op-spark-3 {
          animation-delay: 1.8s;
        }

        @keyframes opScanVertical {
          0% {
            transform: translateY(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          85% {
            transform: translateY(265px);
            opacity: 1;
          }
          100% {
            transform: translateY(275px);
            opacity: 0;
          }
        }

        @keyframes opSpineFlow {
          from {
            stroke-dashoffset: 288;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes opDashFlow {
          from {
            stroke-dashoffset: 28;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes opSlowSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes opSubtleFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-2.5px);
          }
        }

        @keyframes opLensHover {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes opDrawCurve {
          0% {
            stroke-dashoffset: 220;
            opacity: 0.25;
          }
          15% {
            opacity: 1;
          }
          72% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          90% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -220;
            opacity: 0;
          }
        }

        @keyframes opPeakGlow {
          0%, 40% {
            opacity: 0.35;
          }
          72%, 88% {
            opacity: 1;
          }
          100% {
            opacity: 0.35;
          }
        }

        @keyframes opBeaconPing {
          0% {
            transform: scale(0.7);
            opacity: 0.55;
          }
          100% {
            transform: scale(2.1);
            opacity: 0;
          }
        }

        @keyframes opBarPulse {
          0%, 100% {
            opacity: 0.72;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes opSparkRise {
          0% {
            transform: translateY(0px);
            opacity: 0;
          }
          25% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-44px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
