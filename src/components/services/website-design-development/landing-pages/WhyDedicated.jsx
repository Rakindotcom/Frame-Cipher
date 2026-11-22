import { Target, Layers, Compass, Zap, BarChart3, Sparkles } from 'lucide-react'

const whyDedicatedPage = [
  {
    title: 'Paid Traffic Needs a Focused Destination',
    icon: Target,
    desc: 'Sending ad traffic to a general homepage gives visitors too many paths to explore. A dedicated landing page keeps the message and action aligned with the campaign.',
  },
  {
    title: 'Message Match Builds Continuity',
    icon: Layers,
    desc: 'When the landing page reflects the promise, language, and offer from the ad or campaign, visitors can understand the connection faster.',
  },
  {
    title: 'One Primary CTA Reduces Distraction',
    icon: Compass,
    desc: 'A focused CTA gives visitors a clear next step instead of asking them to decide where to go across a full website.',
  },
  {
    title: 'Faster Launch Supports Faster Testing',
    icon: Zap,
    desc: 'Landing pages can be launched faster than full website projects, allowing campaigns to move from idea to live testing without waiting for a broader website rebuild.',
  },
  {
    title: 'Better Tracking Supports Better Decisions',
    icon: BarChart3,
    desc: 'When the page, traffic source, and conversion events are properly tracked, campaign data can help identify what needs improvement.',
  },
]

export default function WhyDedicated() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why a Dedicated Landing Page Can Improve Campaign Performance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            A landing page gives a campaign a focused destination built around one audience, one offer, and one primary action.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyDedicatedPage.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}

          {/* 6th Slot: Conversion Focus Architecture Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Sparkles
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  06
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                Lower Acquisition Costs
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                By eliminating navigation exits and friction points, dedicated landing funnels consistently maximize ad spend efficiency and drive higher conversion velocity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
