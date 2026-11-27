'use client'

import React, { useState } from 'react'
import {
  Search,
  Share2,
  Briefcase,
  Video,
  ShoppingBag,
  Bot,
  TrendingUp,
} from 'lucide-react'

const PLATFORM_NODES = [
  {
    id: 'google',
    name: 'Google Ads',
    spec: 'Search Intent & Performance Max',
    angle: 0,
    icon: Search,
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    spec: 'Advantage+ & Server-Side CAPI',
    angle: 60,
    icon: Share2,
  },
  {
    id: 'tiktok',
    name: 'TikTok Ads',
    spec: 'Creative Testing & Spark Ads',
    angle: 120,
    icon: Video,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Ads',
    spec: 'B2B Account-Based Marketing',
    angle: 180,
    icon: Briefcase,
  },
  {
    id: 'amazon',
    name: 'Amazon Ads',
    spec: 'Sponsored Products & TACoS',
    angle: 240,
    icon: ShoppingBag,
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT Ads',
    spec: 'Conversational Intent & Citations',
    angle: 300,
    icon: Bot,
  },
]

export default function PaidAdsHeroVisual() {
  const [hoveredId, setHoveredId] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isContainerHovered, setIsContainerHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    setMousePos({ x, y })
  }

  const activeNode = PLATFORM_NODES.find((node) => node.id === hoveredId)

  return (
    <div
      className="relative flex aspect-square w-full max-w-[480px] sm:max-w-[520px] xl:max-w-[560px] select-none items-center justify-center py-2"
      onMouseEnter={() => setIsContainerHovered(true)}
      onMouseLeave={() => {
        setIsContainerHovered(false)
        setMousePos({ x: 0, y: 0 })
      }}
      onMouseMove={handleMouseMove}
      style={{
        transform: isContainerHovered
          ? `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg) scale(1.01)`
          : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)',
        transition: isContainerHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
      }}
    >
      {/* Atmospheric Violet-Purple Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.18)_0%,rgba(168,85,247,0.06)_45%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Animation Styles: Orbit & Upright Counter-Rotation */}
      <style jsx>{`
        @keyframes orbitAds {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes counterOrbitAds {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        @keyframes radarSweepAds {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .orbit-wheel {
          animation: orbitAds 38s linear infinite;
        }
        .orbit-node-upright {
          animation: counterOrbitAds 38s linear infinite;
        }
        .orbit-wheel:hover,
        .orbit-wheel:hover .orbit-node-upright {
          animation-play-state: paused;
        }
        .radar-cone {
          animation: radarSweepAds 14s linear infinite;
        }
      `}</style>

      {/* SVG Stepped Orbital Track Rings & Fine Degree Grids */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="fcAdsDepth" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E1030" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#09090B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central Depth Shading */}
        <circle cx="300" cy="300" r="190" fill="url(#fcAdsDepth)" />

        {/* Outer Fine Degree Tick Ring */}
        <circle
          cx="300"
          cy="300"
          r="235"
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />

        {/* Main Orbital Track Ring */}
        <circle
          cx="300"
          cy="300"
          r="190"
          fill="none"
          stroke="rgba(147, 51, 234, 0.35)"
          strokeWidth="1.2"
        />

        {/* Middle Dashed Ring */}
        <circle
          cx="300"
          cy="300"
          r="135"
          fill="none"
          stroke="rgba(168, 85, 247, 0.22)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Crosshair Guides */}
        <line
          x1="300"
          y1="70"
          x2="300"
          y2="530"
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="70"
          y1="300"
          x2="530"
          y2="300"
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Inner Core Guide Ring */}
        <circle
          cx="300"
          cy="300"
          r="78"
          fill="none"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle Conic Radar Sweep */}
      <div
        className="radar-cone pointer-events-none absolute h-[340px] w-[340px] sm:h-[380px] sm:w-[380px] rounded-full opacity-35 motion-reduce:animate-none"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(147, 51, 234, 0.4) 360deg)',
        }}
        aria-hidden="true"
      />

      {/* Rotating Orbital Wheel with 6 Platform Nodes */}
      <div
        className="orbit-wheel relative flex h-[340px] w-[340px] sm:h-[380px] sm:w-[380px] items-center justify-center motion-reduce:animate-none z-10"
      >
        {PLATFORM_NODES.map((node) => {
          const Icon = node.icon
          const isHovered = hoveredId === node.id

          return (
            <div
              key={node.id}
              className="absolute inset-0 flex items-start justify-center pointer-events-none"
              style={{ transform: `rotate(${node.angle}deg)` }}
            >
              {/* Positioned Node */}
              <div
                className="-mt-6 pointer-events-auto"
                style={{ transform: `rotate(-${node.angle}deg)` }}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="orbit-node-upright flex flex-col items-center motion-reduce:animate-none">
                  <div
                    title={`${node.name} - ${node.spec}`}
                    aria-label={node.name}
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer ${isHovered
                      ? 'border-purple-600 bg-[#1D1233] scale-120 shadow-[0_0_28px_rgba(147,51,234,0.6)]'
                      : 'border-purple-600/40 bg-[#121214]/90 hover:scale-110 shadow-[0_4px_18px_rgba(147,51,234,0.25)]'
                      }`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 transition-transform duration-300" strokeWidth={2} />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Central Kinetic Conversion Core */}
      <div
        className="pointer-events-none absolute z-20 flex items-center justify-center"
      >
        <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-purple-600/50 bg-gradient-to-br from-[#18181B] via-[#121214] to-[#1E1030] shadow-[0_0_45px_rgba(147,51,234,0.45)] ring-4 ring-purple-600/15">
          <TrendingUp className="h-8 w-8 sm:h-9 sm:w-9 text-purple-600 animate-pulse" strokeWidth={2} />
        </div>
      </div>
    </div>
  )
}
