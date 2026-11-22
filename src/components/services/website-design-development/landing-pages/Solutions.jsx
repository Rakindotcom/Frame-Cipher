import { UserPlus, ShoppingBag, Megaphone, Video, Laptop, CalendarCheck, Download, Sparkles } from 'lucide-react'

const campaignGoals = [
  {
    title: 'Lead Generation Landing Pages',
    icon: UserPlus,
    desc: 'Designed to generate qualified inquiries, quote requests, consultation bookings, or sales leads through focused forms and clear calls to action.',
  },
  {
    title: 'Product & Sales Landing Pages',
    icon: ShoppingBag,
    desc: 'Built around a specific product, offer, or promotion with focused messaging, product benefits, trust signals, and a clear path to purchase.',
  },
  {
    title: 'Paid Advertising Landing Pages',
    icon: Megaphone,
    desc: 'Designed for campaign traffic from Google Ads, Meta, TikTok, LinkedIn, and other advertising platforms where message match and conversion efficiency matter.',
  },
  {
    title: 'Webinar & Event Landing Pages',
    icon: Video,
    desc: 'Focused on registrations, event details, speaker information, and a clear registration action without unnecessary navigation or distractions.',
  },
  {
    title: 'SaaS & Demo Landing Pages',
    icon: Laptop,
    desc: 'Built to explain software value clearly and encourage visitors to request a demo, start a trial, book a call, or take another defined action.',
  },
  {
    title: 'Booking & Consultation Landing Pages',
    icon: CalendarCheck,
    desc: 'Designed for businesses that want visitors to request appointments, consultations, estimates, or service inquiries.',
  },
  {
    title: 'App & Download Landing Pages',
    icon: Download,
    desc: 'Focused on app installs, downloads, registrations, or other measurable actions connected to the campaign.',
  },
]

export default function Solutions() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Landing Page Solutions for Different Campaign Goals.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            A landing page should be built around the action your campaign needs visitors to take. The page structure, message, proof, and call to action should all support that goal.
          </p>
        </div>

        {/* Nuxt Modality B: 4-Column Module Cards Grid (Symmetrical 2x4 Grid for 8 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campaignGoals.map((goal, index) => {
            const Icon = goal.icon
            return (
              <div
                key={goal.title}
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
                    {goal.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {goal.desc}
                  </p>
                </div>
              </div>
            )
          })}

          {/* 8th Slot: Custom Campaign Objective Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Sparkles
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  08
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                Multi-Step &amp; Hybrid Funnels
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                If your campaign requires multi-step qualification quizzes, dynamic cost calculators, or personalized conditional paths, we engineer custom interactive experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
