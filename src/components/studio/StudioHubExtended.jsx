'use client'

import React from 'react'
import { Check, Compass, Scale } from 'lucide-react'

const guides = [
  {
    icon: Compass,
    h: 'Match the service to the goal',
    items: [
      'Persuade strangers (ads, launches, campaigns): promotional and commercial production, built on a strong hook and multi-ratio cutdowns.',
      'Build authority: corporate video, founder interviews and documentary.',
      'Publish consistently: podcast sessions, social clip batches and catalogue photography.',
      'Preserve moments: wedding cinema and event coverage.',
    ],
  },
  {
    icon: Scale,
    h: 'Compare quotes the right way',
    p1: 'When you compare quotes from any Dhaka studio, check whether crew roles, revision rounds, licensing, versioning and backup power are included. Low quotes often leave these out, and ours list each one.',
    p2: 'A studio day often costs less than a location shoot once venue hire, portable lighting, sound treatment, travel and weather contingency are added up. We itemise both options so you can compare them.',
  },
]

export default function StudioHubExtended() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What to Know Before You Book
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Most Dhaka video problems are practical: noisy audio, mixed lighting, and power cuts. A dedicated physical studio eliminates these bottlenecks with acoustic isolation, softbox lighting, and generator backup.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {guides.map((g, i) => {
            const Icon = g.icon
            return (
              <article
                key={i}
                className="group relative flex flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {g.h}
                </h3>

                {g.items ? (
                  <ul className="mt-5 space-y-3 border-t border-white/[0.06] pt-5">
                    {g.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 space-y-4 text-sm font-normal leading-relaxed text-zinc-300">
                    <p>{g.p1}</p>
                    <p>{g.p2}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
