'use client'

import PosterButton from '../../../home/PosterButton'

const roadmapSteps = [
  {
    num: '01',
    title: 'Share Offer & Audience',
    description:
      'Tell us what you are selling, who is on your list, and what action each email should support.',
  },
  {
    num: '02',
    title: 'Scope & Sequence Plan',
    description:
      'We define the number of emails, sequence structure, timeline, and deliverables before writing starts.',
  },
  {
    num: '03',
    title: 'Subject & Message System',
    description:
      'We build subject lines, preview text, openings, body copy, proof, and CTAs as one cohesive system.',
  },
  {
    num: '04',
    title: 'Draft Review',
    description:
      'You review the complete sequence for factual accuracy, offer details, and brand-voice alignment.',
  },
  {
    num: '05',
    title: 'Revision & Polish',
    description:
      'Your agreed revision round is incorporated cleanly so every email reads naturally in the inbox.',
  },
  {
    num: '06',
    title: 'Platform-Ready Handoff',
    description:
      'Receive implementation-ready copy formatted for your email platform or internal marketing workflow.',
  },
]

export default function CTA() {
  return (
    <section
      id="cta"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            How Your Email Copywriting Project Starts
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 mb-14">
          {roadmapSteps.map((step) => (
            <div
              key={step.num}
              className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <span className="font-mono text-xs text-purple-400 tabular-nums mb-3">
                STEP {step.num}
              </span>
              <h3 className="text-base font-medium tracking-tight text-white mb-2">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#121214] p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />

            <div className="relative max-w-3xl">
              <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
                Ready to Improve Your Email Communication?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
                If your business already has an audience but your emails are inconsistent,
                generic, or difficult to structure, we can help turn the message into a
                clearer communication system.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Tell us what you are selling, who you are emailing, and what you want the
                reader to do next. We will review the scope and recommend a practical
                starting point.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <PosterButton href="/contact" variant="primary">
                  Get a Free Consultation
                </PosterButton>
                <PosterButton href="/contact" variant="outline">
                  Request an Email Copywriting Quote
                </PosterButton>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
