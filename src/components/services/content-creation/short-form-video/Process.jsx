import {
  Check,
  Globe,
  Compass,
  Zap,
  Camera,
  Scissors,
  CheckCircle2,
  Send,
  Clock,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const processPhases = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery & Content Planning',
    description:
      'We discuss your business objective, target audience, content type, platform, key message, brand direction, location, timeline, and expected deliverables to establish a clear production brief.',
  },
  {
    number: '02',
    icon: Zap,
    title: 'Hook & Concept Development',
    description:
      'We develop opening hooks, multiple creative angles, scripts or structured talking points, visual references, and short-form series frameworks tailored to your industry.',
  },
  {
    number: '03',
    icon: Camera,
    title: 'Batch Filming',
    description:
      'We organize multiple videos into one coordinated filming session across agreed locations, setups, and presenters, capturing multiple takes for natural on-camera delivery.',
  },
  {
    number: '04',
    icon: Scissors,
    title: 'Editing & Finishing',
    description:
      'Footage is edited into mobile-native cuts with fast-paced transitions, branded dynamic captions, licensed music, sound effects, color grading, and clear calls to action.',
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Review & Revisions',
    description:
      'You review the agreed draft milestone. Feedback is consolidated and addressed according to the revision scope defined in your project proposal.',
  },
  {
    number: '06',
    icon: Send,
    title: 'Final Delivery',
    description:
      'Once approved, we prepare final files exported in exact platform specifications (Reels, TikTok, Shorts), organized in cloud folders ready to publish.',
  },
]

const timelineFactors = [
  'Number of videos in the batch',
  'Scripting vs. talking-point formats',
  'Number of shooting locations',
  'Talent & presenter availability',
  'Production complexity & prop setup',
  'Motion graphics & animated text depth',
  'Stakeholder feedback & revision speed',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* 6-Step Process */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              How We Produce Short-Form Video
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              We follow a clear, collaborative workflow to turn business objectives into vertical videos built for mobile attention and consistent publishing.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processPhases.map((phase) => {
              const Icon = phase.icon
              return (
                <article
                  key={phase.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                      {phase.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {phase.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Timeline & Markets */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Clock className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Short-Form Video Production Timeline
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Projects move smoothly from Brief to Concept, Filming, Editing, Review, and Final Delivery. A simple batch can move from brief to final delivery in 3 to 7 business days, while recurring monthly batches follow a scheduled shoot and delivery cycle.
            </p>
            <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
              {timelineFactors.map((factor) => (
                <li key={factor} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                Short-Form Video Production for Bangladesh &amp; International Markets
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                For clients in Dhaka and nationwide across Bangladesh, our team handles end-to-end on-location or studio filming, directing, and post-production.
              </p>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                For international businesses in the USA, UK, Australia, Canada, and UAE, we support remote concept and script development, product shipping for studio shoots, creator-led editing, and platform-ready vertical delivery aligned with your target market.
              </p>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <PosterButton href="/contact" variant="primary" className="w-full sm:w-auto min-h-[48px]">
                Discuss Your International Short-Form Video Project
              </PosterButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
