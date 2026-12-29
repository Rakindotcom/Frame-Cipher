import {
  FileText,
  Compass,
  ClipboardList,
  Video,
  Sliders,
  CheckCircle2,
  Send,
  Clock,
  Globe,
  MapPin,
  Check,
  ArrowRight,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const processSteps = [
  {
    icon: FileText,
    num: '01',
    title: 'Discovery',
    desc: 'We discuss your business objective, audience, message, platform, preferred style, location, timeline, and expected deliverables.',
  },
  {
    icon: Compass,
    num: '02',
    title: 'Creative Direction',
    desc: 'We define the creative approach — concept development, narrative structure, scripting, visual references, storyboarding, and production direction.',
  },
  {
    icon: ClipboardList,
    num: '03',
    title: 'Pre-Production',
    desc: 'Locations, talent, schedule, shots, equipment, crew requirements, and logistics are organized before filming begins.',
  },
  {
    icon: Video,
    num: '04',
    title: 'Production',
    desc: 'The approved plan guides the shoot as we capture interviews, scenes, products, B-roll, and supporting footage.',
  },
  {
    icon: Sliders,
    num: '05',
    title: 'Post-Production',
    desc: 'Footage moves into editing, pacing, sound, color grading, graphics, captions, and agreed finishing.',
  },
  {
    icon: CheckCircle2,
    num: '06',
    title: 'Review & Revisions',
    desc: 'You receive the agreed draft for review, and consolidated feedback is addressed within the defined revision scope.',
  },
  {
    icon: Send,
    num: '07',
    title: 'Final Delivery',
    desc: 'Once approved, we prepare and export final files according to your agreed specifications and platforms.',
  },
]

const timelineFlow = [
  'Brief',
  'Creative Direction',
  'Pre-Production',
  'Filming',
  'Editing',
  'Review',
  'Revisions',
  'Final Delivery',
]

const timelineFactors = [
  'Type and number of videos',
  'Filming location & required footage',
  'Script requirements & production complexity',
  'Number of final versions & approval speed',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 7-Step Process */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Our Video Production Process
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Seven structured stages from initial discovery to final platform-ready exports.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* How Long Does Video Production Take? */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10">
          <div className="flex items-center gap-3">
            <Clock className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
            <h2 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
              How Long Does Video Production Take?
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Production timelines vary according to scope. A simple production moves quickly from briefing to delivery, while larger corporate videos, commercials, and brand films require more time for creative development, scheduling, filming, editing, and revisions.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {timelineFlow.map((stage, idx) => (
              <div key={stage} className="inline-flex items-center gap-2">
                <span className="rounded-lg border border-white/[0.08] bg-[#18181B] px-3 py-1.5 text-xs font-medium text-zinc-200">
                  {stage}
                </span>
                {idx < timelineFlow.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <ul className="mt-6 grid gap-2.5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            {timelineFactors.map((factor) => (
              <li key={factor} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bangladesh & International Markets */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8">
            <MapPin className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
            <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
              Video Production Services in Bangladesh
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              Framecipher provides video production services in Dhaka and across Bangladesh, helping businesses produce corporate videos, brand films, product videos, commercial content, promotional videos, and social media content planned around your location, audience, timeline, and deliverables.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8">
            <div>
              <Globe className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Clients in the USA, UK, Australia, Canada &amp; UAE
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                We also support international brands with Bangladesh-based filming, creative development, editing, post-production, and platform-ready delivery around remote briefs and supplied footage.
              </p>
            </div>
            <div className="mt-6">
              <PosterButton href="/contact" variant="outline" className="h-[46px]">
                Discuss Your International Video Project
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
