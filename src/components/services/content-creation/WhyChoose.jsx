import {
  Palette,
  Zap,
  Layers,
  Repeat,
  Smartphone,
  Users,
  Compass,
  ShieldCheck,
  Globe,
  CheckCircle2,
  Sliders,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const whyMattersPoints = [
  {
    icon: Palette,
    num: '01',
    title: 'Build a Consistent Brand Experience',
    desc: 'When your website, social media, advertising, product photography, and videos follow the same visual direction, the brand becomes easier to recognize.',
  },
  {
    icon: Zap,
    num: '02',
    title: 'Remove Production Bottlenecks',
    desc: 'A content plan is not useful if production cannot keep up. A defined creative workflow gives your team a clearer path from idea to finished asset.',
  },
  {
    icon: Layers,
    num: '03',
    title: 'Reduce Fragmented Creative Work',
    desc: 'Working with different providers for photography, video, graphics, and motion can create inconsistent styles, repeated briefing work, and additional coordination. One production team reduces those handoffs.',
  },
  {
    icon: Repeat,
    num: '04',
    title: 'Create More Value From Every Shoot',
    desc: 'A well-planned production can produce multiple useful assets instead of one isolated piece of content.',
  },
  {
    icon: Smartphone,
    num: '05',
    title: 'Produce Content for the Right Platform',
    desc: 'A YouTube video, Instagram Reel, website banner, and paid advertisement do not necessarily need the same format or edit. Production should begin with the intended use in mind.',
  },
]

const whyChoosePoints = [
  {
    icon: Users,
    num: '01',
    title: 'One In-House Creative Team',
    desc: 'Video, photography, motion, branding, and graphic design are coordinated within one team instead of being managed as unrelated production jobs.',
  },
  {
    icon: Compass,
    num: '02',
    title: 'Strategy Connected to Production',
    desc: 'When content strategy is part of the engagement, production follows a defined content purpose instead of creating assets without a clear role.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    title: 'Brand Consistency Across Formats',
    desc: 'Your visual identity remains recognizable across a product photo, video, social graphic, website asset, and campaign creative.',
  },
  {
    icon: Globe,
    num: '04',
    title: 'Bangladesh Production, International Delivery',
    desc: 'Framecipher works with businesses in Bangladesh and international clients across the US, UK, Australia, Canada, and UAE, planning production around the audience and market.',
  },
  {
    icon: CheckCircle2,
    num: '05',
    title: 'Review Before Final Delivery',
    desc: 'We agree on scope and direction before production, then provide the relevant deliverables for review and agreed revisions before final delivery.',
  },
  {
    icon: Sliders,
    num: '06',
    title: 'Built Around Real Production Requirements',
    desc: 'We consider format, platform, production complexity, timeline, volume, locations, and required versions from day one.',
  },
]

export default function WhyChoose() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Why Consistent Content Production Matters */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Why Consistent Content Production Matters
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Good content is not only about making individual assets look attractive. It also needs to work together as part of the brand.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyMattersPoints.map((item) => {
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
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Why Choose Framecipher */}
        <div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
                Why Choose Framecipher for Content Creation
              </h2>
              <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                Coordinated in-house creative production built around brand consistency, practical scope, and real business channels.
              </p>
            </div>
            <PosterButton href="/projects" variant="outline" className="h-[48px] shrink-0">
              See Our Portfolio
            </PosterButton>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoosePoints.map((item) => {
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
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
