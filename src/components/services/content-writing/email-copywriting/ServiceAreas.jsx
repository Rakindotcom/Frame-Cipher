'use client'

import { Check, MapPin, Globe } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const bangladeshFormats = [
  'English',
  'Bangla',
  'Bangla-English',
  'Market-specific terminology',
]

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
]

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Bangladesh &amp; International Email Copywriting
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Framecipher is based in Dhaka and provides email copywriting for businesses
            across Bangladesh and international clients in the US, UK, Australia,
            Canada, and UAE.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
              <div className="flex items-start justify-between gap-4 mb-5">
                <MapPin className="h-7 w-7 text-purple-600 shrink-0" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  DHAKA &amp; NATIONWIDE
                </span>
              </div>

              <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                For Bangladesh
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400 mb-5">
                We can develop email copy in:
              </p>

              <ul className="space-y-2.5 mb-6">
                {bangladeshFormats.map((item) => (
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

              <p className="mt-auto border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-zinc-400">
                The writing can be adapted to the intended audience instead of directly
                translating an international template.
              </p>
          </div>

          <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
              <div className="flex items-start justify-between gap-4 mb-5">
                <Globe className="h-7 w-7 text-purple-600 shrink-0" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  GLOBAL MARKETS
                </span>
              </div>

              <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                For International Markets
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400 mb-5">
                We can adapt email messaging around the target market, audience, offer,
                terminology, and brand voice. This includes projects targeting:
              </p>

              <ul className="space-y-2.5 mb-6">
                {internationalMarkets.map((market) => (
                  <li
                    key={market}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>{market}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-zinc-400">
                The goal is to maintain the core offer and brand identity while making the
                communication appropriate for the audience receiving it.
              </p>
          </div>
        </div>

        <div className="mt-10">
          <PosterButton href="/contact" variant="primary">
            Discuss Your Target Market
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
