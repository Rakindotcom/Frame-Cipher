import {
  Users,
  Smartphone,
  Compass,
  Layers,
  Share2,
  MessageSquare,
  Globe,
} from 'lucide-react'

const advantages = [
  {
    icon: Users,
    title: 'One In-House Creative Team',
    desc: 'Concept development, filming, editing, and delivery stay connected through one team, ensuring creative intent is preserved from the hook script to the final cut.',
  },
  {
    icon: Smartphone,
    title: 'Vertical From the Start',
    desc: 'We plan and shoot with the 9:16 frame in mind from the beginning, instead of treating vertical content as an awkward crop of a horizontal master.',
  },
  {
    icon: Compass,
    title: 'Strategy Before Production',
    desc: 'We start with your audience, key message, commercial objective, and platform nuances before turning on a camera, ensuring every short serves a tangible purpose.',
  },
  {
    icon: Layers,
    title: 'Batch Production',
    desc: 'We organize multiple short-form assets into coordinated filming sessions, reducing repeated setup time and maximizing your content output.',
  },
  {
    icon: Share2,
    title: 'Multi-Platform Deliverables',
    desc: 'We deliver tailored cuts, captions, and safe-zone layouts for Instagram Reels, TikTok, YouTube Shorts, and paid performance ad formats.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Production Communication',
    desc: 'You always know what is being produced, what is included, what feedback is needed, and when finished assets will be delivered.',
  },
  {
    icon: Globe,
    title: 'Bangladesh-Based, Internationally Oriented',
    desc: 'Framecipher produces for businesses in Bangladesh and global clients across the US, UK, Australia, Canada, and UAE with platform-native execution.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Why Choose Framecipher for Short-Form Video
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            We combine fast-paced visual storytelling with commercial strategy, helping brands build consistent, high-retention vertical content that supports real business goals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, idx) => {
            const Icon = item.icon
            const isLastOdd = idx === advantages.length - 1
            return (
              <article
                key={item.title}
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
                  {item.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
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
