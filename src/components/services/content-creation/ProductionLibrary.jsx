import {
  Clapperboard,
  Camera,
  Sliders,
  FolderArchive,
  Video,
  Image as ImageIcon,
  Sparkles,
  Smartphone,
  FolderCheck,
  FileCode2,
} from 'lucide-react'

const capturePhases = [
  {
    icon: Clapperboard,
    step: '01',
    title: 'Plan the Core Shoot',
    description:
      'We identify the primary asset the production needs to deliver and plan the shoot around it.',
  },
  {
    icon: Camera,
    step: '02',
    title: 'Capture Multiple Content Angles',
    description:
      'Where practical, the same production captures supporting footage, alternative shots, product details, lifestyle visuals, behind-the-scenes material, and other usable assets.',
  },
  {
    icon: Sliders,
    step: '03',
    title: 'Create Platform-Specific Versions',
    description:
      'One piece of footage may need different edits for YouTube, Instagram, TikTok, advertising, or a website. We create the appropriate versions when included in the agreed scope.',
  },
  {
    icon: FolderArchive,
    step: '04',
    title: 'Build Reusable Brand Assets',
    description:
      'A well-planned shoot creates a library of visual assets that supports future campaigns and content instead of requiring a completely new production for every need.',
  },
]

const deliverables = [
  {
    icon: Video,
    num: '01',
    title: 'Production-Ready Video Assets',
    description:
      'Final edited videos prepared for the agreed platforms and placements.',
  },
  {
    icon: ImageIcon,
    num: '02',
    title: 'Edited & Retouched Photography',
    description:
      'Selected photographs processed and delivered in the agreed resolution and format.',
  },
  {
    icon: Sparkles,
    num: '03',
    title: 'Graphic & Motion Assets',
    description:
      'Finished social graphics, campaign designs, presentations, motion graphics, or other agreed visual assets.',
  },
  {
    icon: Smartphone,
    num: '04',
    title: 'Platform-Ready Formats',
    description:
      'Where required, content is prepared in the appropriate dimensions, aspect ratios, file formats, and versions for the intended channels.',
  },
  {
    icon: FolderCheck,
    num: '05',
    title: 'Organized Final Deliverables',
    description:
      'Final approved assets are delivered in an organized format so your team can easily access and use them.',
  },
  {
    icon: FileCode2,
    num: '06',
    title: 'Source Files & Licensing (As Scoped)',
    description:
      'Source files, editable files, licensing, raw footage, and other production materials can be included when specifically agreed in the project scope.',
  },
]

export default function ProductionLibrary() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Shoot-to-Library Multiplier */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              From One Production Session to a Complete Content Library
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              A strong production project should not always end with one finished asset. When the format allows, we plan production to capture multiple useful content opportunities from the same shoot.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capturePhases.map((phase) => {
              const Icon = phase.icon
              return (
                <div
                  key={phase.step}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {phase.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {phase.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* What You Receive */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              What You Receive
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Your final deliverables depend on the project, and production can include a combination of the following organized assets.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => {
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
      </div>
    </section>
  )
}
