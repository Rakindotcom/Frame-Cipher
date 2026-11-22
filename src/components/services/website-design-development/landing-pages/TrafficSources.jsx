import { Search, Share2, Smartphone, Building2, Mail, Layers } from 'lucide-react'

const trafficSources = [
  {
    title: 'Google Ads Landing Pages',
    icon: Search,
    desc: 'We align the landing page with the search intent, keyword theme, ad message, offer, and conversion goal so visitors immediately understand they are in the right place.',
  },
  {
    title: 'Meta & Instagram Ad Landing Pages',
    icon: Share2,
    desc: 'The page can be structured around the audience, creative, offer, and message introduced in the ad, creating a smoother transition from social click to conversion.',
  },
  {
    title: 'TikTok Campaign Landing Pages',
    icon: Smartphone,
    desc: 'For mobile-first audiences, we focus on fast loading, strong visual communication, concise messaging, and a clear action that matches the campaign.',
  },
  {
    title: 'LinkedIn & B2B Landing Pages',
    icon: Building2,
    desc: 'B2B campaigns often need stronger value propositions, proof, trust signals, qualification questions, and a clear path to a demo, consultation, or sales conversation.',
  },
  {
    title: 'Email & Social Campaign Landing Pages',
    icon: Mail,
    desc: 'Dedicated pages can be created for product launches, promotions, registrations, downloads, events, and other campaign-specific actions.',
  },
]

export default function TrafficSources() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Landing Pages Built for Your Traffic Source.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            Visitors arrive with different expectations depending on where they came from. A landing page should carry the same message and intent from the traffic source through to the final action.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trafficSources.map((source, index) => {
            const Icon = source.icon
            return (
              <div
                key={source.title}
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

                  <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                    {source.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {source.desc}
                  </p>
                </div>
              </div>
            )
          })}

          {/* 6th Slot: Omnichannel Traffic Orchestration Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Layers
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  06
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                Cross-Channel Retargeting Traffic
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Pages optimized for warm traffic and retargeting pools that need specific urgency triggers, social proof, and objections addressed directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
