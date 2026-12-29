import { LayoutGrid, Video, Sparkles, Check } from 'lucide-react'
import { AutoLinks } from '@/components/seo/AutoLinks'
import PosterButton from '@/components/home/PosterButton'

const motionUseCases = [
  'Software interfaces and digital products',
  'Internal business processes',
  'Data and statistics',
  'Product features',
  'Abstract concepts',
  'Animated diagrams and workflows',
  'Brand motion systems',
  'Kinetic typography',
  'Product visualization',
  'Animated advertising creative',
]

const formats = [
  {
    num: '01',
    icon: LayoutGrid,
    title: 'Static Design',
    description:
      'Static design works when the message can be understood in a single frame. This includes social graphics, brochures, presentations, banners, infographics, and other visual assets covered by our Graphic Design service.',
    highlighted: false,
  },
  {
    num: '02',
    icon: Video,
    title: 'Live-Action Video',
    description:
      'Live-action video works when the subject exists in the physical world. People, locations, products, demonstrations, events, and real environments are often better captured through our Video Production service.',
    highlighted: false,
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Motion Graphics & Animation',
    description:
      'Motion graphics and animation work when the message depends on movement, sequence, abstraction, visualization, or controlled visual storytelling.',
    highlighted: true,
  },
]

export default function FormatComparison() {
  return (
    <section
      id="when-motion-graphics"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Built to Explain, Demonstrate & Move Ideas */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                Motion Graphics Built to Explain, Demonstrate &amp; Move Ideas
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                Motion graphics combines graphic design, typography, illustration, visual elements, timing, movement, and sound to communicate something through motion. The goal is not simply to make a graphic move — it is to help the audience understand, remember, or act on a message.
              </p>
              <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                We start with what the audience needs to understand. Then we choose the visual style, animation approach, pacing, and format around that objective.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-7">
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  Where Motion Graphics Works Best
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {motionUseCases.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* When Motion Graphics Is the Right Format */}
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                When Motion Graphics Is the Right Format
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Not every visual communication problem needs animation. Choosing the right format before production begins prevents unnecessary filming, design work, or animation costs.
              </p>
            </div>
            <PosterButton href="/contact" variant="primary" className="min-h-[48px] shrink-0">
              Discuss Your Project
            </PosterButton>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {formats.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.num}
                  className={`group relative overflow-hidden rounded-2xl border p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                    item.highlighted
                      ? 'border-purple-600/50 bg-[#121214]'
                      : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    <AutoLinks
                      currentPath="/services/content-creation/motion-graphics-animation"
                      allowed={[
                        '/services/content-creation/graphic-design',
                        '/services/content-creation/video-production',
                      ]}
                    >
                      {item.description}
                    </AutoLinks>
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
