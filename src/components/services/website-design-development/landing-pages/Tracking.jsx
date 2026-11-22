import { Activity, BarChart3, Share2, Send, TrendingUp, PieChart } from 'lucide-react'

const trackingCapabilities = [
  {
    title: 'Conversion Event Setup',
    icon: Activity,
    desc: 'Track important actions such as form submissions, purchases, bookings, signups, downloads, or other campaign goals.',
  },
  {
    title: 'GA4 & Analytics',
    icon: BarChart3,
    desc: 'Configure relevant analytics tracking so you can understand traffic sources, engagement, and conversion activity.',
  },
  {
    title: 'Advertising Platform Tracking',
    icon: Share2,
    desc: 'Where supported, we can configure relevant pixels and conversion events for platforms such as Google Ads, Meta, TikTok, or LinkedIn.',
  },
  {
    title: 'CRM & Lead Routing',
    icon: Send,
    desc: 'Lead forms can connect with supported CRM, email, or marketing platforms so campaign leads move into the appropriate follow-up workflow.',
  },
  {
    title: 'Funnel Measurement',
    icon: TrendingUp,
    desc: 'Tracking can help identify where visitors enter, engage, drop off, and convert across the landing-page journey.',
  },
  {
    title: 'Reporting & Campaign Insights',
    icon: PieChart,
    desc: 'Where included in the project scope, analytics can be structured around the campaign\'s primary KPIs so performance is easier to monitor and improve.',
  },
]

export default function Tracking() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Landing Page Tracking &amp; Analytics.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            A landing page should make campaign performance measurable. We can connect the page to the analytics, advertising, and lead-management tools needed to track the actions that matter.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trackingCapabilities.map((track, index) => {
            const Icon = track.icon
            return (
              <div
                key={track.title}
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
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {track.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
