'use client'

import React from 'react'
import { VolumeX, CalendarClock, Smartphone, Layers } from 'lucide-react'

const reasons = [
  {
    icon: VolumeX,
    title: 'Controlled Audio and Lighting',
    description: 'Street horns, room echo and uneven shadows pull attention from your message. An acoustically treated room and a calibrated lighting grid fix these before you record.',
  },
  {
    icon: CalendarClock,
    title: 'Planning That Prevents Reshoots',
    description: 'Shoots run over budget when scripts, talking points, product samples and availability are left to chance. A written brief aligns angles, durations and expectations so studio hours stay efficient.',
  },
  {
    icon: Smartphone,
    title: 'Framing for 16:9 and 9:16',
    description: 'A YouTube master needs a different composition from a vertical Reel or TikTok. Knowing where the video will publish lets the operator frame safe zones for every screen.',
  },
  {
    icon: Layers,
    title: 'Shooting and Editing as One Workflow',
    description: 'When one team shoots and edits, the director plans reaction cutaways, b-roll, room tone and hooks that make the final edit smoother.',
  },
]

export default function StudioWhyMatters() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why a Physical Studio in Dhaka Transforms Quality
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Most Dhaka video problems are practical: noisy traffic audio, mixed colour temperatures, power cuts mid-take, and footage never planned for distribution platforms. A dedicated physical studio eliminates these bottlenecks completely.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
