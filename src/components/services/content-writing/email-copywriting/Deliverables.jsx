'use client'

import { Check, PackageCheck } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const deliverables = [
  'Audience and offer review',
  'Email objective definition',
  'Sequence or campaign strategy',
  'Subject line options',
  'Preview text',
  'Email body copy',
  'CTA development',
  'Sequence mapping',
  'Segment-aware messaging',
  'Brand voice alignment',
  'A/B copy variants where appropriate',
  'Platform-ready formatting',
  'One agreed revision round',
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
              What You Receive
            </h2>
            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              The exact deliverables depend on the project, but a typical engagement can
              include:
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              For larger campaigns, the final scope can define the number of emails,
              sequence length, research depth, revision rounds, testing variants, and
              delivery format before work begins.
            </p>

            <div className="mt-8">
              <PosterButton href="/contact" variant="primary">
                Get a Custom Scope
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <PackageCheck className="h-7 w-7 text-purple-600 shrink-0" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    13 DELIVERABLES
                  </span>
                </div>

                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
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
