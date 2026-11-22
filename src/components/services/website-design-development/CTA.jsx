import React from 'react'
import { PhoneCall, Search, FileText, CheckSquare, Code2, Rocket } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const onboardingSteps = [
  {
    step: '01',
    icon: PhoneCall,
    title: 'Book Your Free Consultation',
    description: 'Contact us by phone, WhatsApp, email, or our website form to share your goals and ideas.',
  },
  {
    step: '02',
    icon: Search,
    title: 'Receive a Free Project Assessment',
    description: 'We will review your current site (if you have one), your business goals, and the platform that fits best.',
  },
  {
    step: '03',
    icon: FileText,
    title: 'Get a Custom Proposal',
    description: 'We will explain our recommended approach, estimated timeline, and quotation based on your actual scope, not a generic package price.',
  },
  {
    step: '04',
    icon: CheckSquare,
    title: 'Approve the Plan',
    description: 'No design or development work begins until you review and approve the proposed scope, deliverables, and timeline.',
  },
  {
    step: '05',
    icon: Code2,
    title: 'Design & Development Begins',
    description: 'Our in-house team starts on wireframes and builds, with review checkpoints so you are approving direction at every stage, not seeing the final product for the first time at launch.',
  },
  {
    step: '06',
    icon: Rocket,
    title: 'Launch & Ongoing Support',
    description: 'Once your site goes live, we provide guidance on maintenance needs and next steps for keeping it updated, fast, and secure.',
  },
]

export default function CTA() {
  return (
    <section id="cta" className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-20 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              What Happens Next After You Contact Us?
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            Getting started is simple and transparent. Here is what you can expect from your first inquiry to final launch and handover.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {onboardingSteps.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.step}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon & Monospace Step Sequence */}
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-zinc-400">
                  <span>Milestone</span>
                  <span className="text-purple-400 font-semibold">Stage {item.step}</span>
                </div>
              </article>
            )
          })}
        </div>

        {/* Final Conversion Master Banner */}
        <div className="relative overflow-hidden mt-14 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="max-w-2xl space-y-3">
            <h3 className="font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              Ready to Build Your Next Website?
            </h3>
            <p className="text-base font-normal leading-relaxed text-zinc-300">
              Get a free consultation and see what we would build for you. Straight answers, clear estimates, and zero sales pressure.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <PosterButton href="/contact" variant="accent">
              Get a Free Website Quote
            </PosterButton>
            <PosterButton href="/contact" variant="outline">
              Talk to Our Dev Team
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
