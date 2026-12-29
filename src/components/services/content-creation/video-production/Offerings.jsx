import {
  Compass,
  FileText,
  ClipboardList,
  Video,
  Sliders,
  Send,
  Check,
} from 'lucide-react'

const offerings = [
  {
    icon: Compass,
    num: '01',
    title: 'Creative Direction & Concept Development',
    description:
      'We turn your initial idea, campaign brief, or business objective into a practical video concept. If you already have a detailed brief, we work from it; if you only have a rough idea, we help shape the direction.',
    bullets: [
      'Creative direction, core message & visual direction',
      'Narrative structure, audience definition & tone',
      'Platform planning, creative references & video concepts',
    ],
  },
  {
    icon: FileText,
    num: '02',
    title: 'Scriptwriting & Video Structure',
    description:
      'A strong shoot starts with a clear idea of what the final video needs to say. We match the level of planning to the format — from scene-by-scene commercial scripts to structured interview talking points.',
    bullets: [
      'Video scripts, voiceover scripts & interview questions',
      'Scene structures, story treatments & shot lists',
      'Storyboards, on-screen messaging & calls to action',
    ],
  },
  {
    icon: ClipboardList,
    num: '03',
    title: 'Pre-Production Planning',
    description:
      'Pre-production turns the creative direction into a practical production plan so we capture the right footage for the final edit instead of trying to solve gaps later.',
    bullets: [
      'Location planning, talent/presenter & casting coordination',
      'Production scheduling, crew & equipment planning',
      'Lighting, audio, props, set & shot logistics',
    ],
  },
  {
    icon: Video,
    num: '04',
    title: 'Filming & Video Production',
    description:
      'Once the plan is ready, we move into production. The setup is selected according to the project — whether a focused interview, product demo, or multi-asset commercial campaign.',
    bullets: [
      'Interviews, talking-head videos & directed scenes',
      'Product shots, demonstrations & workplace footage',
      'Brand environments, detail shots & supporting B-roll',
    ],
  },
  {
    icon: Sliders,
    num: '05',
    title: 'Video Editing & Post-Production',
    description:
      'Post-production turns footage into a complete story refined around the original objective rather than simply joining clips together.',
    bullets: [
      'Footage organization, rough-cut, fine-cut & pacing refinement',
      'Color correction, color grading, audio cleanup & sound balancing',
      'Music integration, titles, lower thirds, motion graphics & captions',
    ],
  },
  {
    icon: Send,
    num: '06',
    title: 'Final Export & Delivery',
    description:
      'We prepare the agreed deliverables around every platform and format required — from a horizontal website master to YouTube edits, vertical social versions, and ad cut-downs.',
    bullets: [
      'Horizontal 16:9 master for websites & presentations',
      'YouTube-ready exports & vertical 9:16 social cuts',
      'Shorter promotional & paid advertising cut-downs',
    ],
  },
]

export default function Offerings() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our Video Production Service Includes
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Video production is a connected process. Each stage affects the quality and effectiveness of the next.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
