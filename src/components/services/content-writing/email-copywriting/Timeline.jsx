'use client'

import { Clock, Calendar, GitBranch, Layers } from 'lucide-react'

const timelines = [
  {
    num: '01',
    icon: Clock,
    project: 'Single Campaign Email',
    duration: 'About 2–3 business days',
  },
  {
    num: '02',
    icon: Calendar,
    project: 'Welcome Sequence',
    duration: 'About 5–7 business days',
  },
  {
    num: '03',
    icon: GitBranch,
    project: 'Nurture Sequence',
    duration: 'About 7–10 business days',
  },
  {
    num: '04',
    icon: Layers,
    project: 'Larger Multi-Sequence Project',
    duration: 'Custom schedule',
  },
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Timeline &amp; Delivery
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Typical timelines depend on the number of emails and research requirements.
            A confirmed schedule is provided after the project scope is agreed.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {timelines.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <Icon className="h-7 w-7 text-purple-600 shrink-0" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium tracking-tight text-white mb-2">
                    {item.project}
                  </h3>

                  <p className="mt-auto pt-3 font-mono text-sm text-purple-400 tabular-nums">
                    {item.duration}
                  </p>
                </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
