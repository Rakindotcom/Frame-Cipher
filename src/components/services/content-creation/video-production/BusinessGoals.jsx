import {
  Sparkles,
  ShoppingBag,
  Target,
  Megaphone,
  Globe,
  ShieldCheck,
  Users,
} from 'lucide-react'

const goals = [
  {
    icon: Sparkles,
    num: '01',
    title: 'Build Brand Awareness',
    desc: 'Brand films and promotional videos introduce your business, product, or service to a wider audience.',
  },
  {
    icon: ShoppingBag,
    num: '02',
    title: 'Explain a Product or Service',
    desc: 'Demonstrations, product videos, and explainer-style content make features, processes, and benefits easier to understand.',
  },
  {
    icon: Target,
    num: '03',
    title: 'Generate Leads',
    desc: 'Video supports landing pages, campaigns, sales presentations, and other conversion-focused marketing assets.',
  },
  {
    icon: Megaphone,
    num: '04',
    title: 'Support Paid Advertising',
    desc: 'Shorter versions and platform-specific edits support advertising campaigns when planned as part of the production scope.',
  },
  {
    icon: Globe,
    num: '05',
    title: 'Strengthen Your Website',
    desc: 'A company, service, product, or brand video helps visitors understand your business and offering more quickly.',
  },
  {
    icon: ShieldCheck,
    num: '06',
    title: 'Build Trust',
    desc: 'Interviews, testimonials, customer stories, and founder-led videos give audiences a clearer view of the people and experience behind your business.',
  },
  {
    icon: Users,
    num: '07',
    title: 'Support Internal Communication',
    desc: 'Training, onboarding, instructional, and corporate communication videos help teams receive information in a consistent format.',
  },
]

export default function BusinessGoals() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Video Production for Different Business Goals
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Every production is structured around the specific commercial, marketing, or operational goal it needs to serve.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((g) => {
            const Icon = g.icon
            return (
              <div
                key={g.num}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">{g.num}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{g.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
