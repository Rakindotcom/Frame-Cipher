'use client'

import React from 'react'
import {
  FileText,
  Target,
  Presentation,
  Video,
  Megaphone,
  Briefcase,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    title: 'Sales Page & Long-Form Copy',
    icon: FileText,
    intro: ['For offers that require more explanation before a prospect is ready to act.'],
    listHeading: 'We can develop:',
    items: [
      'Sales page copy',
      'Long-form offer pages',
      'Product or service sales pages',
      'Launch and campaign pages',
      'Offer-page sections',
      'Benefit and value-proposition copy',
      'Objection-handling sections',
      'Proof and testimonial placement',
      'Offer and CTA messaging',
    ],
    closing: 'The structure depends on the offer, audience awareness, price, complexity, and amount of proof available.',
  },
  {
    title: 'Offer & Persuasion Copy',
    icon: Target,
    intro: ['Sometimes the problem is not the writing. The offer itself may be difficult to understand or differentiate.'],
    listHeading: 'We help clarify:',
    items: [
      'Core value proposition',
      'Customer problem and desired outcome',
      'Feature-to-benefit messaging',
      'Differentiators',
      'Offer positioning',
      'Supporting proof',
      'Objections and responses',
      'Risk-reduction messaging',
      'Primary and secondary calls to action',
    ],
    closing: 'This gives the final copy a stronger strategic foundation before individual sections are written.',
  },
  {
    title: 'Proposal & Pitch Deck Copy',
    icon: Presentation,
    intro: ['A proposal or pitch deck has to make a business case quickly. We structure proposals and decks around the information a decision-maker needs to evaluate the offer.'],
    listHeading: 'This can include:',
    items: [
      'Executive summary',
      'Client problem and opportunity',
      'Proposed solution',
      'Business benefits',
      'Differentiation',
      'Relevant proof',
      'Scope and deliverables',
      'Commercial value',
      'Objection handling',
      'Next-step messaging',
    ],
    closing: 'For B2B work, the argument is adapted to the buying committee, sales process, and decision context.',
  },
  {
    title: 'Video Sales Letter & Sales Scripts',
    icon: Video,
    intro: ['Sales arguments do not always need to be read. For video-based offers, we write the argument as spoken communication and account for pacing, visuals, and the transition toward the CTA.'],
    listHeading: 'Deliverables can include:',
    items: [
      'VSL scripts',
      'Sales video scripts',
      'Opening hooks',
      'Spoken value propositions',
      'Proof and testimonial sections',
      'Objection-handling segments',
      'Visual and on-screen notes',
      'CTA scripting',
    ],
    closing: 'The final script can be prepared for an in-house production team or coordinated with a separate video production workflow.',
  },
  {
    title: 'Direct-Response & Sales Collateral',
    icon: Megaphone,
    intro: ['Sales copy can also support offline and direct-response campaigns.'],
    listHeading: 'Depending on the project, this may include:',
    items: [
      'One-pagers',
      'Brochures',
      'Sales letters',
      'Direct-response materials',
      'Offer sheets',
      'Campaign collateral',
      'Sales presentation copy',
    ],
    closing: 'The format changes, but the underlying goal remains the same: communicate the offer clearly and make the next action obvious.',
  },
  {
    title: 'Sales Enablement Copy',
    icon: Briefcase,
    intro: ['Your sales team should not have to rebuild the same argument during every conversation.'],
    listHeading: 'We can adapt core sales messaging into practical materials such as:',
    items: [
      'Sales decks',
      'Battlecard content',
      'Objection-response documents',
      'Product or service talking points',
      'Executive summaries',
      'Follow-up messaging',
      'Sales conversation support materials',
    ],
    closing: 'Where appropriate, these assets can be developed from the same research and proof used in the primary sales copy.',
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Sales Copywriting Includes
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Sales copy can live in many places across a buying journey. The format changes, but the underlying argument should remain clear and consistent.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request a Sales Copywriting Quote
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-xs text-zinc-400">
                    {item.listHeading}
                  </p>

                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing}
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
