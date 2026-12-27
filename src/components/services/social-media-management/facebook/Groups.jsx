'use client'

import React from 'react'
import { Users, Check } from 'lucide-react'

const groupScope = [
  'Group strategy',
  'Content planning',
  'Discussion prompts',
  'Member engagement',
  'Group moderation',
  'Community guidelines',
  'Page-to-Group coordination',
  'Relevant Facebook Events',
  'Additional Facebook features that support your business goals',
]

export default function Groups() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Facebook Groups &amp; Additional Features
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Not every business needs a Facebook Group.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              If your business has a genuine reason to build an ongoing community, we can help assess whether a Group makes sense.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              We do not recommend creating a Group simply to add another channel to your workload.
            </p>
          </div>

          {/* Right Scope Checklist Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
                <Users className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">09 Items</span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Depending on the scope, Group management may include:
              </h3>

              <ul className="mt-5 grid gap-y-3 gap-x-6 sm:grid-cols-2">
                {groupScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
