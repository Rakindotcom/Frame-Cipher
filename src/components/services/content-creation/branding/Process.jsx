import {
  Search,
  BarChart3,
  Compass,
  Sparkles,
  Palette,
  Sliders,
  BookOpen,
  Rocket,
  ShieldCheck,
  MapPin,
  Globe,
  Check,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & Brand Audit',
    description:
      'For a new brand, we study the business model, audience, category, competitors, and goals. For an existing brand, we audit what works, where inconsistency exists, and what brand equity to preserve.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Research & Competitive Review',
    description:
      'We examine competitors and category conventions to understand the visual and verbal territory your business is entering and identify meaningful differentiation.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Strategy & Positioning',
    description:
      'We translate discovery into positioning, personality, differentiation, values, and messaging pillars.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Creative Direction',
    description:
      'Strategy becomes a clear visual and verbal territory before expanding into the full identity system.',
  },
  {
    number: '05',
    icon: Palette,
    title: 'Identity System Development',
    description:
      'The selected direction is developed as a cohesive whole across color, typography, imagery, graphic elements, voice, and agreed components.',
  },
  {
    number: '06',
    icon: Sliders,
    title: 'Review & Refinement',
    description:
      'Your feedback is incorporated at defined stages so the final identity reflects the approved strategic direction and works across applications.',
  },
  {
    number: '07',
    icon: BookOpen,
    title: 'Guidelines & Handoff',
    description:
      'The approved system is documented into a practical guideline structure and organized for future use.',
  },
  {
    number: '08',
    icon: Rocket,
    title: 'Rollout Support',
    description:
      'Where included, we help establish how the identity applies to selected business materials, with ongoing production available through our related creative services.',
  },
]

const timelines = [
  { stage: 'Discovery & Brand Audit', duration: '2–4 business days' },
  { stage: 'Research & Strategy', duration: '3–7 business days' },
  { stage: 'Creative Direction', duration: '3–5 business days' },
  { stage: 'Identity Development', duration: '5–10 business days' },
  { stage: 'Review & Refinement', duration: '3–5 business days' },
  { stage: 'Guidelines & Final Handoff', duration: '2–5 business days' },
]

const reviewStages = [
  'Strategic direction',
  'Creative direction',
  'Identity development',
  'Brand voice',
  'Guidelines',
  'Final applications',
]

const bangladeshSectors = [
  'Startups, SMEs & ecommerce businesses',
  'Professional services & established companies',
  'Product brands & lifestyle brands',
  'New business divisions, products & sub-brands',
  'Bangla-English bilingual brand communication',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 8-Stage Process */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              How We Approach Branding
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              An eight-stage strategic and creative workflow resolving direction at every milestone before final handoff.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Timeline & Quality Review */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Typical Branding Project Timeline
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-200">
              A complete branding project generally takes 4–6 weeks depending on strategy depth, identity components, stakeholder availability, and documentation.
            </p>

            <div className="mt-8 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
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

          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 lg:col-span-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <ShieldCheck className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Quality, Revisions &amp; Final Handoff
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              We structure feedback around agreed project stages so major direction is resolved before full identity development. Agreed brand assets are organized at final delivery for effortless team and vendor adoption.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
              {reviewStages.map((stage) => (
                <li key={stage} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{stage}</span>
                </li>
              ))}
            </ul>
          </article>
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
              Branding Services in Bangladesh
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {bangladeshSectors.map((item) => (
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
              Branding for International Markets
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We work remotely with businesses in markets including the US, UK, Australia, and Canada. Branding direction is adapted to the audience and market rather than assuming that the same visual and communication conventions work everywhere.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
