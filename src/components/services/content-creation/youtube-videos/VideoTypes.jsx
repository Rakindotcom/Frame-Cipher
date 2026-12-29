import {
  User,
  Mic,
  BookOpen,
  MonitorPlay,
  Award,
  Film,
  Building2,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const videoTypes = [
  {
    icon: User,
    title: 'Talking-Head & Presenter Videos',
    description:
      'Professional presenter videos for businesses, educators, consultants, founders, and personal brands. Production can include controlled framing, lighting, audio, presenter direction, B-roll, graphics, and long-form editing.',
  },
  {
    icon: Mic,
    title: 'Interview & Podcast-Style Videos',
    description:
      'Interview and podcast formats benefit from proper camera coverage and audio planning. We can produce multi-camera interviews, expert conversations, founder discussions, podcast episodes, and other discussion-based YouTube content.',
  },
  {
    icon: BookOpen,
    title: 'Educational & Tutorial Videos',
    description:
      'Educational content needs clear structure and supporting visuals. We can combine presenter footage with screen recordings, demonstrations, graphics, B-roll, and on-screen text to make longer explanations easier to follow.',
  },
  {
    icon: MonitorPlay,
    title: 'Product & Demonstration Videos',
    description:
      'Product videos show customers how something works rather than simply describing it. We produce product walkthroughs, feature demonstrations, tutorials, service explainers, and use-case videos.',
  },
  {
    icon: Award,
    title: 'Founder & Expert Videos',
    description:
      'Founder and expert content can support personal branding, thought leadership, education, and business communication. We can produce founder interviews, expert commentary, educational series, industry insights, and recurring presenter-led content.',
  },
  {
    icon: Film,
    title: 'Documentary & Story-Driven Videos',
    description:
      'Documentary-style content combines interviews, location footage, B-roll, narration, and structured editing to tell a longer story. This format can work well for brands, organizations, company stories, projects, and customer-focused content.',
  },
  {
    icon: Building2,
    title: 'Corporate & Brand Videos',
    description:
      'YouTube can support more than promotional content. We produce company profiles, executive interviews, behind-the-scenes videos, customer stories, business explainers, employer-brand content, and corporate communication videos.',
  },
]

export default function VideoTypes() {
  return (
    <section
      id="video-types"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Types of YouTube Videos We Produce
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Different YouTube formats require different production approaches. We match the filming, direction, and editing process to the content.
            </p>
          </div>
          <PosterButton href="/contact" variant="outline" className="min-h-[48px] shrink-0">
            Discuss Your Video Format
          </PosterButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoTypes.map((type, idx) => {
            const Icon = type.icon
            const isLastOdd = idx === videoTypes.length - 1
            return (
              <article
                key={type.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isLastOdd ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {type.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                  {type.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
