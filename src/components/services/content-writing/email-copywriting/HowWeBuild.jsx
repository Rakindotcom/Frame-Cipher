'use client'

import React from 'react'
import {
  Users,
  Target,
  Mail,
  MessageSquare,
  ShieldCheck,
  MousePointerClick,
  GitBranch,
  Check,
} from 'lucide-react'

const steps = [
  {
    title: 'Audience & Buying Context',
    icon: Users,
    intro: 'We identify:',
    items: [
      'Who receives the email',
      'Why they joined the list',
      'What they already know',
      'What they may need next',
      'What motivates action',
      'What objections may exist',
      'Where they are in the customer journey',
    ],
    closing: 'The same offer can require completely different messaging for a new subscriber, existing customer, and inactive buyer.',
  },
  {
    title: 'One Clear Job Per Email',
    icon: Target,
    intro: 'Every email should have a primary purpose. That might be to:',
    items: [
      'Learn something',
      'Read an article',
      'Activate a product',
      'Book a call',
      'Start a trial',
      'View a product',
      'Complete a purchase',
      'Return to an unfinished action',
      'Understand a new offer',
    ],
    closing: 'One email can contain supporting information, but the main action should remain clear.',
  },
  {
    title: 'Subject Line, Preview & Opening',
    icon: Mail,
    intro: 'The subject line earns attention. The preview text supports that first impression. The opening then needs to give the reader a reason to continue.',
    closing: 'We write these elements together so the subject does not promise something the body fails to deliver.',
  },
  {
    title: 'Message & Offer',
    icon: MessageSquare,
    intro: 'The body copy explains why the message matters. Depending on the email, that can involve:',
    items: [
      'A customer problem',
      'A useful insight',
      'A product benefit',
      'A new development',
      'An offer',
      'A story',
      'A proof point',
      'A specific opportunity',
    ],
    closing: 'The writing stays focused on what the reader needs to understand rather than how much information the business wants to include.',
  },
  {
    title: 'Proof, Relevance & Objections',
    icon: ShieldCheck,
    intro: 'When a reader needs more confidence, relevant evidence can help. Depending on what is available, we can work with:',
    items: [
      'Customer testimonials',
      'Case studies',
      'Product evidence',
      'Verified results',
      'Demonstrations',
      'Reviews',
      'Specific examples',
      'Relevant data',
    ],
    closing: 'For sales-focused emails, common objections can also be addressed before the CTA. We do not invent proof, results, or urgency to make an email appear stronger.',
  },
  {
    title: 'CTA & Next Step',
    icon: MousePointerClick,
    intro: 'The reader should understand what to do next. Depending on the objective, the CTA may be:',
    items: [
      'Shop now',
      'Read more',
      'Book a call',
      'Start a trial',
      'View the product',
      'Complete an action',
      'Request information',
      'Reply to the email',
    ],
    closing: "The CTA is matched to the email's purpose and the recipient's stage in the journey.",
  },
  {
    title: 'Sequence Flow',
    icon: GitBranch,
    intro: 'A sequence should feel like a series rather than a pile of unrelated emails. We map:',
    items: [
      'What each email needs to accomplish',
      'What the reader should already know',
      'What changes after each message',
      'Where proof belongs',
      'When an offer is introduced',
      'When objections should be addressed',
      'How the sequence ends',
    ],
    closing: 'This is especially important for welcome, nurture, launch, and win-back campaigns.',
  },
]

export default function HowWeBuild() {
  return (
    <section
      id="how-we-build"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Build Email Copy That Moves Readers Forward
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We do not start by writing a clever subject line. We start by understanding what the email needs to accomplish.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
