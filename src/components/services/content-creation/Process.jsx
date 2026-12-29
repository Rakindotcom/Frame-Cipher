import {
  FileText,
  Compass,
  Video,
  Sliders,
  CheckCircle2,
  Send,
  Clock,
  RefreshCw,
  CalendarClock,
  Globe,
  Check,
} from 'lucide-react'
import { AutoLinks } from '../../seo/AutoLinks'
import PosterButton from '@/components/home/PosterButton'

const processPhases = [
  {
    icon: FileText,
    number: '01',
    title: 'Discovery & Creative Brief',
    description:
      'We understand your business, audience, brand identity, objectives, required formats, reference materials, and production needs. For larger projects, we also clarify locations, talent, props, timelines, and deliverables.',
  },
  {
    icon: Compass,
    number: '02',
    title: 'Concept & Production Planning',
    description:
      'We develop the creative direction and production plan, including concepts, scripts or outlines, storyboards, shot lists, visual references, locations, schedules, and production requirements.',
  },
  {
    icon: Video,
    number: '03',
    title: 'Production & Content Capture',
    description:
      'The approved concept moves into production — filming, photography, studio work, on-location production, design, animation, or a combination of formats.',
  },
  {
    icon: Sliders,
    number: '04',
    title: 'Editing, Design & Post-Production',
    description:
      'Captured material is developed into final creative assets, including editing, color work, sound, captions, motion graphics, retouching, compositing, resizing, and other agreed post-production work.',
  },
  {
    icon: CheckCircle2,
    number: '05',
    title: 'Review & Revisions',
    description:
      'You review the agreed deliverables and provide feedback within the defined review process. Any included revisions are completed before final approval.',
  },
  {
    icon: Send,
    number: '06',
    title: 'Final Delivery & Ongoing Production',
    description:
      'Approved assets are delivered in the agreed formats. If your business needs ongoing production, we establish a recurring production cadence around your content requirements.',
  },
]

const timelineRanges = [
  { label: 'Simple graphic or short-form production', range: 'Approx. 3–7 business days' },
  { label: 'Photography or multi-asset production', range: 'Approx. 1–2 weeks' },
  { label: 'Larger video or branding projects', range: 'Approx. 2–4 weeks' },
  { label: 'Larger campaigns or complex productions', range: 'Custom timeline' },
]

const serviceRegions = [
  'Bangladesh (Dhaka & nationwide support)',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 6-Step Content Creation Process */}
        <div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
                Our Content Creation Process
              </h2>
              <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                Every project starts with the required outcome and works through a defined production process.
              </p>
            </div>
            <PosterButton href="/contact" variant="primary" className="h-[48px] shrink-0">
              Start Your Production Project
            </PosterButton>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processPhases.map((phase) => {
              const Icon = phase.icon
              return (
                <div
                  key={phase.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {phase.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    <AutoLinks
                      currentPath="/services/content-creation"
                      allowed={['/services/content-creation/graphic-design']}
                    >
                      {phase.description}
                    </AutoLinks>
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Timeline, Revisions & Production Support */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <Clock className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
            <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
              Timeline Planning Ranges
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Starting reference ranges — your proposal confirms the actual production schedule once scope is defined.
            </p>
            <dl className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-sm">
              {timelineRanges.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-white/[0.06] bg-[#18181B] px-3.5 py-2.5"
                >
                  <dt className="text-xs text-zinc-400">{item.label}</dt>
                  <dd className="mt-0.5 font-heading text-sm font-semibold text-white tabular-nums">
                    {item.range}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <RefreshCw className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
            <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
              Review &amp; Revisions
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              Every project includes a structured review process so you can inspect drafts and request refinements before final export.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              The exact number of included revision rounds depends on the selected package or project scope and is confirmed in writing before production begins.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <CalendarClock className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
            <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
              Ongoing Production Support
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              Businesses that need regular content can work with Framecipher on a recurring production cadence.
            </p>
            <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm text-zinc-200">
              {[
                'Scheduled monthly shoot & design batches',
                'Recurring short-form video & social graphics',
                'Photography, campaign assets & content repurposing',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Areas */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <Globe className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                <h2 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
                  Content Creation Service Areas
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                Framecipher provides content creation services for businesses in Bangladesh, including Dhaka and other locations where production requirements can be supported, as well as international clients. For international projects, delivery and production arrangements depend on the required format, location, and scope.
              </p>
              <ul className="grid gap-2 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                {serviceRegions.map((region) => (
                  <li key={region} className="flex items-start gap-2 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span>{region}</span>
                  </li>
                ))}
              </ul>
            </div>

            <PosterButton href="/contact" variant="outline" className="h-[48px] shrink-0">
              Discuss Your Location &amp; Production Needs
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
