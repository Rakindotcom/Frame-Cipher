import {
  MapPin,
  ListChecks,
  Mic,
  Palette,
  Video,
  Scissors,
  ArrowRight,
  Check,
} from 'lucide-react'

const connectedSteps = [
  { num: '01', title: 'Creative Direction', note: 'Informs the shoot plan' },
  { num: '02', title: 'Planned Shoot', note: 'Built around the edit' },
  { num: '03', title: 'Objective-Led Edit', note: 'Follows the original goal' },
  { num: '04', title: 'Platform Exports', note: 'Sized for intended channels' },
]

const preProdPillars = [
  {
    icon: MapPin,
    num: '01',
    title: 'Locations & Talent',
    description:
      'Offices, commercial locations, studios, outdoor environments, retail spaces, or approved workplaces — coordinated with presenters, executives, employees, customers, or actors.',
  },
  {
    icon: ListChecks,
    num: '02',
    title: 'Shot Lists & Storyboards',
    description:
      'Primary shots, supporting B-roll, detail shots, product shots, interview angles, establishing shots, and action sequences mapped before filming begins.',
  },
  {
    icon: Mic,
    num: '03',
    title: 'Audio & Lighting',
    description:
      'Controlled lighting and clean dialogue capture — careful microphone placement, acoustic conditions, and lighting tailored to the subject and visual style.',
  },
  {
    icon: Palette,
    num: '04',
    title: 'Brand & Production Requirements',
    description:
      'Brand guidelines, visual identity, messaging, typography, product presentation, on-screen graphics, and calls to action kept consistent across every frame.',
  },
]

export default function ConnectedWorkflow() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* One Production Plan */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl">
              One Production Plan From Brief to Final Export
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              A common production problem occurs when concept, filming, and editing are split across disconnected teams. Framecipher keeps every stage connected so there are no gaps between the original idea and the final video.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {connectedSteps.map((st, idx) => (
              <div
                key={st.num}
                className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    {st.num}
                  </span>
                  {idx < connectedSteps.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-600 lg:block" />
                  )}
                </div>
                <h3 className="mt-3 font-heading text-base font-medium text-white">{st.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{st.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pre-Production Planning */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Pre-Production Planning for a Smoother Shoot
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              What happens before filming has a direct impact on what happens during editing.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {preProdPillars.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Video Production vs Video Editing */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl">
              Video Production vs. Video Editing
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Video production and video editing serve different starting points.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-600/50 bg-purple-600/[0.06] p-6 sm:p-8">
              <Video className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-4 font-heading text-xl font-medium text-white">
                Complete Video Production Service
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Covers the wider process from the beginning — ideal when you need the project planned, filmed, edited, and delivered end-to-end.
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm text-zinc-200">
                {[
                  'Concept development, scripting & pre-production',
                  'Studio or on-location filming & audio capture',
                  'Full editing, color grading, graphics & final delivery',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8">
              <Scissors className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
              <h3 className="mt-4 font-heading text-xl font-medium text-white">
                Dedicated Video Editing Service
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Starts with existing footage you have already captured and focuses on turning that material into a polished, platform-ready video.
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm text-zinc-200">
                {[
                  'Story assembly, pacing & rough-to-fine cuts',
                  'Color correction, sound balancing & captions',
                  'Best when you already have raw footage ready',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
