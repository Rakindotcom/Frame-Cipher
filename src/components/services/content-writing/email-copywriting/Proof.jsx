'use client'

import { Check, FileCheck2 } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const sampleTypes = [
  'Welcome email samples',
  'Nurture sequence samples',
  'Promotional email examples',
  'Newsletter samples',
  'Before-and-after subject lines',
  'Re-engagement examples',
  'Ecommerce email examples',
  'Client testimonials',
  'Case studies',
  'Verified performance results',
]

export default function Proof() {
  return (
    <section
      id="samples"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
              Email Copywriting Samples &amp; Client Proof
            </h2>
            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              The best way to evaluate email copy is to see how the writing handles a
              real communication problem.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <PosterButton href="/projects" variant="primary">
                View Email Copy Samples
              </PosterButton>
              <PosterButton href="/contact" variant="outline">
                Discuss Your Email Project
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <FileCheck2 className="h-7 w-7 text-purple-600 shrink-0" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    VERIFIED SAMPLES
                  </span>
                </div>

                <p className="text-xs font-medium text-zinc-300 mb-4">
                  Where client permission allows, this section can include:
                </p>

                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {sampleTypes.map((item) => (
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
