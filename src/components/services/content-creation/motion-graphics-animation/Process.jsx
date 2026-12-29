import {
  Compass,
  FileText,
  Palette,
  PlayCircle,
  Volume2,
  MapPin,
  Globe,
  Check,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery & Creative Direction',
    description:
      'We first understand the objective, audience, message, platform, brand guidelines, references, and required output. We also confirm whether motion graphics is actually the right format for the project.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Script & Storyboard',
    description:
      'The message is structured before detailed animation begins. The storyboard maps the main visual moments, transitions, narration, and sequence of information so the project has clear direction before full production.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Style Frames & Visual Design',
    description:
      'Style frames establish typography, colour treatment, illustration style, character direction, UI treatment, composition, visual hierarchy, and motion direction. Once approved, they become the reference for animation.',
  },
  {
    number: '04',
    icon: PlayCircle,
    title: 'Animatic & Animation',
    description:
      'An animatic provides a rough timed version of the planned sequence to review pacing, scene duration, narration timing, and overall flow before full animation moves through the approved scenes.',
  },
  {
    number: '05',
    icon: Volume2,
    title: 'Sound, Review & Final Delivery',
    description:
      'Voice-over, music, sound effects, and final audio treatment are added according to scope. The completed animation goes through client review and agreed revisions before final rendering and delivery.',
  },
]

const timelines = [
  { type: 'Logo animation / short brand sting', duration: 'About 3–7 business days' },
  { type: 'Simple social motion creative', duration: 'About 3–7 business days' },
  { type: 'Standard explainer animation', duration: 'About 2–4 weeks' },
  { type: 'Data or infographic animation', duration: 'About 1–3 weeks' },
  { type: 'Complex 3D animation', duration: 'Scoped individually' },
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
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                Our Motion Graphics Production Process
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Animation benefits from approvals before the most time-intensive production stage begins.
              </p>
            </div>
            <PosterButton href="/contact" variant="primary" className="min-h-[48px] shrink-0">
              Start Your Production Brief
            </PosterButton>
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

        {/* Typical Animation Timelines */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Typical Animation Timelines
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              Timeline depends on project complexity and how quickly approvals are provided. A final timeline is confirmed after the project scope, script, visual direction, and required deliverables are agreed.
            </p>
          </div>

          <div className="mt-10 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <th className="px-6 py-4 font-medium">Project Type</th>
                    <th className="px-6 py-4 font-medium">Typical Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                  {timelines.map((row) => (
                    <tr key={row.type} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-heading font-medium text-white">{row.type}</td>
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
              Motion Graphics Services in Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Framecipher produces motion graphics and animation for businesses across Bangladesh, including brands that need explainers, product visuals, social content, animated advertising, data visualization, and branded motion assets.
            </p>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              For local audiences, projects can incorporate Bangla, English, or bilingual communication where required.
            </p>
          </article>

          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                Motion Graphics for International Clients
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                We also work with businesses targeting markets such as the USA, UK, Australia, Canada, and the UAE. International projects are planned around the intended audience, language, visual references, platform requirements, and campaign objectives.
              </p>
              <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                {['United States', 'United Kingdom', 'Australia', 'Canada & UAE'].map((market) => (
                  <li key={market} className="flex items-start gap-2 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{market}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <PosterButton href="/contact" variant="primary" className="w-full sm:w-auto min-h-[48px]">
                Discuss Your Market &amp; Project
              </PosterButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
