'use client'

import React from 'react'
import { AlertTriangle, XCircle } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const signals = [
  'The product detail page is weak, lacking lifestyle photography, clear bullets, or basic A+ Content.',
  'Product margins are too compressed to absorb Amazon referral fees, FBA fulfillment costs, and PPC CPCs.',
  'Inventory levels are unstable, risking immediate stock-outs as soon as ad velocity ramps up.',
  'The product has fewer than 10-15 verified reviews or an average rating below 4.0 stars in a crowded niche.',
  'The product does not consistently hold Featured Offer (Buy Box) eligibility against competing resellers.',
  'The category has minimal organic search volume, requiring top-of-funnel brand creation before search ads.',
  'The listing is currently flagged, restricted, or under compliance review inside Seller Central.',
  'The brand has not validated core product-market fit or customer acceptance in the target marketplace.',
]

export default function WhenNotRight() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 lg:p-12 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="mb-5 flex items-start gap-3.5 max-w-3xl">
            <AlertTriangle
              className="mt-1 h-7 w-7 shrink-0 text-purple-600"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white">
              When Amazon Ads May Not Be the Right Move.
            </h2>
          </div>

          <p className="mb-8 max-w-3xl text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Paid advertising accelerates marketplace momentum, but it cannot fix fundamental product or listing readiness issues. Increasing ad spend is usually premature when:
          </p>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/[0.06] pt-6 md:grid-cols-2">
            {signals.map((signal) => (
              <li key={signal} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" aria-hidden="true" />
                <span className="text-sm text-zinc-300 font-normal leading-relaxed">{signal}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="max-w-2xl text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              In these situations, optimizing product photography, generating initial early-reviewer feedback, stabilizing stock, and adjusting pricing should take precedence before scaling paid advertising.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0 whitespace-nowrap">
              Get an Honest Listing Audit &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
