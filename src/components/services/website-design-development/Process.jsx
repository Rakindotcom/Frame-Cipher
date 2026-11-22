import React from 'react'
import { Check, Clock, Search, Compass, FileText, Code2, CheckCircle2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery and Consultation',
    description: 'We learn about your business, target audience, goals, and current website. We identify whether you need a new website, redesign, or platform migration.',
    deliverable: 'Project brief and initial requirements.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Planning & Recommendation',
    description: 'We review your content needs, functionality, budget, and growth plans. We recommend a platform and outline the website structure.',
    deliverable: 'Sitemap, platform recommendation, and project scope.',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Proposal & Estimate',
    description: 'You receive a clear scope of work, estimated timeline, and quotation before development begins. We discuss what is included and what may require additional work.',
    deliverable: 'Project proposal and estimate.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'UI/UX Design & Development',
    description: 'We plan page layouts, create the visual design, and build the website. You review agreed milestones before we move to the next stage.',
    deliverable: 'Approved design and working website.',
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Testing & Quality Check',
    description: 'We test the website across devices and browsers. We review mobile responsiveness, forms, functionality, and performance.',
    deliverable: 'Tested website and revision checklist.',
  },
  {
    number: '06',
    icon: Rocket,
    title: 'Launch & Handover',
    description: 'We prepare the website for launch, publish it, and provide agreed handover guidance. We can also discuss maintenance and future improvements.',
    deliverable: 'Live website and handover materials.',
  },
]

const timelines = [
  { type: 'Landing Page', time: '1 to 2 weeks', note: 'Single-offer campaign page with conversion tracking setup' },
  { type: 'Business Website', time: '3 to 5 weeks', note: 'Multi-page conversion website with CMS and lead forms' },
  { type: 'eCommerce Website', time: '6 to 10 weeks', note: 'Full store build with payment gateways, inventory, and logistics' },
  { type: 'Website Redesign', time: '4 to 8 weeks', note: 'Rebuilding underperforming sites while preserving valuable SEO rankings' },
]

export default function Process() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Our 6-Step Website Process.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            We follow a structured engineering process from initial consultation to final launch and handover. Exact timelines depend on scope and content readiness.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon & Monospace Step Phase */}
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      PHASE {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight group-hover:text-purple-400 transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </div>

                {/* Dedicated Deliverable Tray with Vector Emerald Checkmark */}
                <div className="mt-7 pt-4 border-t border-white/[0.06]">
                  <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-400 block mb-1.5 font-semibold">
                    Key Deliverable
                  </span>
                  <div className="flex items-start gap-2.5 text-xs font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{step.deliverable}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Production Timelines Architectural Ledger */}
        <div className="relative overflow-hidden mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <h3 className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Typical Turnaround Timelines
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              Scope-Dependent Delivery
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {timelines.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/[0.04] bg-[#151518] p-5 space-y-2 transition-colors hover:border-white/[0.1]"
              >
                <span className="font-heading text-sm font-semibold text-white block">
                  {item.type}
                </span>
                <span className="font-mono text-xs text-purple-400 font-semibold tabular-nums block">
                  {item.time}
                </span>
                <p className="text-xs font-normal text-zinc-300 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
