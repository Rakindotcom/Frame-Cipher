import {
  Check,
  Clock,
  Globe,
  MapPin,
  Clapperboard,
  Scissors,
  Compass,
  FileText,
  Camera,
  CheckCircle2,
  Layers,
  PlayCircle,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery & Format Selection',
    description:
      "We start with the video's purpose, audience, subject, format, expected runtime, filming environment, and required deliverables.",
  },
  {
    number: '02',
    icon: FileText,
    title: 'Pre-Production Planning',
    description:
      'We develop the script or outline and prepare the shot list, location, equipment, talent, lighting, audio, and supporting visual requirements.',
  },
  {
    number: '03',
    icon: Camera,
    title: 'Filming',
    description:
      'Production covers the agreed camera setup, lighting, audio, direction, primary footage, and supporting B-roll.',
  },
  {
    number: '04',
    icon: Scissors,
    title: 'Editing & Post-Production',
    description:
      'We assemble the footage into the final video and handle the agreed editing, graphics, audio, color, captions, and other post-production requirements.',
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Review & Delivery',
    description:
      'You review the agreed draft and provide feedback. We handle the included revisions before exporting and delivering the final video.',
  },
]

const deliverableGroups = [
  {
    icon: FileText,
    title: 'Creative Deliverables',
    items: [
      'Video concept or structure',
      'Script or outline',
      'Talking points',
      'Interview questions',
      'Production direction',
    ],
  },
  {
    icon: Camera,
    title: 'Production Deliverables',
    items: [
      'Professional filming',
      'Camera coverage',
      'Lighting',
      'Audio recording',
      'Presenter or interview direction',
      'B-roll',
    ],
  },
  {
    icon: Scissors,
    title: 'Post-Production Deliverables',
    items: [
      'Long-form video edit',
      'Color correction',
      'Audio mixing',
      'B-roll integration',
      'Graphics and lower-thirds',
      'Motion elements where included',
      'Captions or subtitles where included',
    ],
  },
  {
    icon: PlayCircle,
    title: 'YouTube Assets',
    items: [
      'Final YouTube video',
      'Thumbnail',
      'Supporting graphics',
      'Agreed short-form cutdowns',
    ],
  },
]

const timelineStages = [
  {
    num: '01',
    icon: FileText,
    stage: 'Pre-production',
    duration: 'A few business days to 1 week',
    detail: 'Depending on scripting, location, talent, and production complexity.',
  },
  {
    num: '02',
    icon: Camera,
    stage: 'Filming',
    duration: 'Scheduled on approval',
    detail: 'Scheduled after the script, outline, and production requirements are approved.',
  },
  {
    num: '03',
    icon: Clock,
    stage: 'Editing',
    duration: '1 to 2 weeks after filming',
    detail: 'For standard long-form projects. Complex editing, graphics, multiple videos, or additional revisions may require more time.',
  },
]

const internationalSupport = [
  'Remote content planning',
  'Script and outline development',
  'Video editing',
  'Motion graphics',
  'Thumbnail production',
  'Supplied-footage editing',
  'Content repurposing',
  'Remote review and delivery',
]

const productionIncludes = [
  'Scripting & pre-production',
  'Filming, lighting & audio',
  'On-set direction',
  'Editing, graphics & thumbnail production',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 5-Step Process */}
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                How We Produce YouTube Videos
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                A structured five-stage workflow from initial format selection to final platform-ready delivery.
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
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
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

        {/* What You Receive */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              What You Receive
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              Your exact deliverables depend on the project scope. The complete deliverable list is confirmed before production begins.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverableGroups.map((group, idx) => {
              const Icon = group.icon
              return (
                <article
                  key={group.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>

        {/* Production Timeline */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              YouTube Video Production Timeline
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              A typical production moves through three main stages. The final timeline is confirmed before production begins.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {timelineStages.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.stage}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {item.stage}
                  </h3>
                  <div className="mt-2 font-mono text-xs tabular-nums text-zinc-400">
                    {item.duration}
                  </div>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.detail}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Bangladesh & International Markets */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <MapPin className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              YouTube Video Production Services in Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Framecipher provides YouTube production for businesses across Bangladesh. Content can be produced in Bangla, English, or bilingual formats depending on the intended audience.
            </p>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              For local businesses, production can be planned around offices, commercial locations, studios, products, teams, founders, and other suitable environments.
            </p>
          </article>

          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                YouTube Video Production for Clients in the USA, UK, Australia, Canada &amp; UAE
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                We also support international clients that need professional YouTube content from a Bangladesh-based creative team.
              </p>
              <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                {internationalSupport.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <PosterButton href="/contact" variant="primary" className="w-full sm:w-auto min-h-[48px]">
                Discuss Your International YouTube Project
              </PosterButton>
            </div>
          </article>
        </div>

        {/* YouTube Video Production vs. Video Editing */}
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                YouTube Video Production vs. Video Editing
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                Choose full production when you need filming from scratch, or dedicated editing when you already have recorded footage.
              </p>
            </div>
            <PosterButton href="/contact" variant="outline" className="min-h-[48px] shrink-0">
              Not Sure Which Service You Need? Talk to Our Team
            </PosterButton>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="group relative overflow-hidden rounded-2xl border border-purple-600/40 bg-[#121214] p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Clapperboard className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium text-white">
                YouTube Video Production
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Covers the creation of the video from planning through filming and final delivery.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                {productionIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium text-white">
                YouTube Video Editing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Starts with footage you already have and focuses on post-production. Choose editing when you already have the necessary footage and only need it turned into a finished YouTube video.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
