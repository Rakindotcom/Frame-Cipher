import { Rocket, Layers, TrendingUp, RefreshCw, Globe } from 'lucide-react'

const profiles = [
  {
    icon: Rocket,
    title: 'New Businesses Building a Brand From Scratch',
    description:
      'Establish your strategic direction, personality, visual identity, messaging, and guidelines from the beginning before inconsistent design decisions become difficult to change.',
  },
  {
    icon: Layers,
    title: 'Businesses With a Logo but No Brand System',
    description:
      'When your logo works but colors, fonts, social content, and presentations lack a shared reference, branding builds a cohesive system around the existing mark.',
  },
  {
    icon: TrendingUp,
    title: 'Growing Businesses With Inconsistent Branding',
    description:
      'As employees, freelancers, agencies, designers, marketers, and developers all produce customer-facing materials, a documented system gives everyone the same reference.',
  },
  {
    icon: RefreshCw,
    title: 'Established Businesses Preparing for a Rebrand',
    description:
      'When strong recognition exists but the identity no longer reflects your market, audience, products, or positioning, a rebrand evaluates what should change and what should remain.',
  },
  {
    icon: Globe,
    title: 'Businesses Entering New Markets',
    description:
      'Determine what should remain consistent and what needs to adapt in positioning, messaging, visual conventions, or communication style for the new audience.',
  },
]

export default function WhoNeedsBranding() {
  return (
    <section
      id="who-needs-branding"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Who Needs a Branding Service?
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Branding is not limited to companies launching for the first time. Different stages of growth require different levels of brand architecture.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profiles.map((item, idx) => {
            const Icon = item.icon
            const isWide = idx === profiles.length - 1
            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
