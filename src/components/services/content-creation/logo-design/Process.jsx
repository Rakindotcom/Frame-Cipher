import {
  Compass,
  Lightbulb,
  Sliders,
  Eye,
  Send,
  MapPin,
  Globe,
  Check,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery & Competitive Review',
    description:
      'We begin by understanding your business, target audience, positioning, industry, competitors, existing visual identity, and intended logo applications.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Concept Development',
    description:
      'We develop distinct visual directions exploring combinations of typography, symbols, shapes, letterforms, color, and composition based on the agreed brief.',
  },
  {
    number: '03',
    icon: Sliders,
    title: 'Refinement',
    description:
      'After you select a direction, we refine proportion, typography, spacing, shape, color, alignment, visual balance, and application requirements.',
  },
  {
    number: '04',
    icon: Eye,
    title: 'Real-World Testing',
    description:
      'Before final delivery, we check the logo across small-size, monochrome, reversed-background, digital, print, icon, packaging, and signage applications.',
  },
  {
    number: '05',
    icon: Send,
    title: 'Final Delivery',
    description:
      'After the agreed review and revision stage, we prepare the final handover including approved logo variations, vector artwork, digital exports, and usage guidance.',
  },
]

const timelines = [
  { stage: 'Discovery & Direction', duration: '2–4 business days' },
  { stage: 'Initial Concepts', duration: '4–7 business days' },
  { stage: 'Refinement', duration: '3–5 business days' },
  { stage: 'Final File Preparation', duration: '1–3 business days' },
]

const bangladeshClients = [
  'Startups & small businesses',
  'Ecommerce & product businesses',
  'Professional services & established companies',
  'New products and business lines',
  'Bangla typography & bilingual brand applications',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 5-Step Process */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Our Logo Design Process
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A five-stage workflow engineered to move from competitive discovery to real-world tested vector delivery.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Typical Logo Design Timeline */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Typical Logo Design Timeline
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              Most logo projects require approximately 2–3 weeks, depending on the scope, feedback cycle, number of concepts, and required variations. The actual timeline is confirmed before production begins.
            </p>
          </div>

          <div className="mt-10 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <th className="px-6 py-4 font-medium">Stage</th>
                    <th className="px-6 py-4 font-medium">Typical Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                  {timelines.map((row) => (
                    <tr key={row.stage} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-heading font-medium text-white">{row.stage}</td>
                      <td className="px-6 py-4 font-mono text-xs tabular-nums text-zinc-200">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bangladesh & International Markets */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <MapPin
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Logo Design in Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We provide logo design for businesses in Bangladesh across different industries and business stages.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {bangladeshClients.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Globe
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Logo Design for International Businesses
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We also support businesses serving international markets through a remote design workflow. Projects are handled from discovery and concept development through feedback, refinement, final preparation, and delivery.
            </p>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Where brand guidelines or market-specific requirements already exist, we incorporate them directly into the design process.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
