import { Smartphone, Palette, Users, Copy, ClipboardCheck } from 'lucide-react'

const reasons = [
  {
    icon: Smartphone,
    title: 'Platform-Aware Creative',
    desc: 'We do not treat social graphics as generic artwork resized for different platforms. Format, crop, hierarchy, and display conditions influence the design itself.',
  },
  {
    icon: Palette,
    title: 'Brand-Consistent Production',
    desc: 'Recurring graphics are designed to strengthen visual recognition rather than create a collection of disconnected posts.',
  },
  {
    icon: Users,
    title: 'One In-House Creative Team',
    desc: 'Social graphics connect with branding, graphic design, photography, video, motion graphics, paid advertising, and social media management when a project requires multiple creative capabilities.',
  },
  {
    icon: Copy,
    title: 'Reusable Design Systems',
    desc: 'For recurring content, we build templates and repeatable visual structures so future production becomes more consistent and efficient.',
  },
  {
    icon: ClipboardCheck,
    title: 'Clear Scope',
    desc: 'You know what is being designed, how many formats are included, what files you receive, and what the revision process covers before production begins.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Why Businesses Choose Framecipher
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Platform-native design discipline backed by one coordinated in-house creative team.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            const isWide = idx === reasons.length - 1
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
                  {item.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
