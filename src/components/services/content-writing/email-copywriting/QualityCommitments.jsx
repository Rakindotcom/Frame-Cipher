'use client'

import { Check, X, ShieldCheck, AlertCircle } from 'lucide-react'

const qualityChecks = [
  'Accuracy',
  'Audience relevance',
  'Brand voice',
  'Subject-to-body consistency',
  'Message clarity',
  'CTA clarity',
  'Offer accuracy',
  'Sequence flow',
  'Proof and claim accuracy',
  'Readability',
  'Unsupported claims',
  'Misleading urgency',
  'Formatting',
]

const noGuarantees = [
  'A specific open rate',
  'A specific click-through rate',
  'A specific conversion rate',
  'A specific revenue figure',
  'A specific sales volume',
]

export default function QualityCommitments() {
  return (
    <section
      id="quality-commitments"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Quality Commitments &amp; Performance Expectations
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Every project goes through a quality review before final delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0" />
                  <h3 className="text-xl font-medium tracking-tight text-white">
                    We Check For
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  QUALITY REVIEW
                </span>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {qualityChecks.map((item) => (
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

          <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-7 w-7 text-purple-600 shrink-0" />
                  <h3 className="text-xl font-medium tracking-tight text-white">
                    What We Don&apos;t Guarantee
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  HONEST SCOPE
                </span>
              </div>

              <p className="text-sm leading-relaxed text-zinc-400 mb-5">
                We do not guarantee:
              </p>

              <ul className="space-y-3">
                {noGuarantees.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <X
                      className="h-4 w-4 text-rose-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
