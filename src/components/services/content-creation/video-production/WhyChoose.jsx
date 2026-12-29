import {
  Users,
  Clapperboard,
  Target,
  Sliders,
  Smartphone,
  MessageSquare,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    icon: Users,
    num: '01',
    title: 'One In-House Creative Team',
    desc: 'Your project stays connected across creative development, production, editing, and delivery.',
  },
  {
    icon: Clapperboard,
    num: '02',
    title: 'Planned Around the Final Edit',
    desc: 'We think about the final video before filming begins, determining the exact shots, interviews, B-roll, and supporting footage the edit requires.',
  },
  {
    icon: Target,
    num: '03',
    title: 'Business-Focused Production',
    desc: "We don't start with a camera and figure out the purpose later. Production is planned around your audience, message, platform, and business objective.",
  },
  {
    icon: Sliders,
    num: '04',
    title: 'Flexible Production Scope',
    desc: 'A simple interview video does not need the same production structure as a campaign film. We scope around what your project actually requires.',
  },
  {
    icon: Smartphone,
    num: '05',
    title: 'Multi-Platform Deliverables',
    desc: 'Where appropriate, we plan production around the different formats, durations, and placements where your video will be used.',
  },
  {
    icon: MessageSquare,
    num: '06',
    title: 'Clear Production Communication',
    desc: 'You always know what is being produced, what is included, what happens next, and what is required from your side.',
  },
  {
    icon: Globe,
    num: '07',
    title: 'Bangladesh-Based, Internationally Oriented',
    desc: 'We work with businesses in Bangladesh and clients targeting international markets, with workflows planned around each project.',
  },
]

export default function WhyChoose() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Why Choose Framecipher for Video Production
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            End-to-end video production planned around business outcomes, clear communication, and multi-platform delivery.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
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
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">{item.num}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
