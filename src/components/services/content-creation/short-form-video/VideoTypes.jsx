import {
  Smartphone,
  Video,
  PlayCircle,
  ShoppingBag,
  Mic,
  MessageSquare,
  Lightbulb,
  Megaphone,
  Check,
} from 'lucide-react'

const videoTypes = [
  {
    icon: Smartphone,
    num: '01',
    title: 'Instagram Reels',
    description:
      'Vertical Reels built around your creative direction, visual style, and messaging for awareness, product promotion, education, founder stories, and recurring social publishing.',
    bullets: ['Brand awareness & product Reels', 'Educational & founder-led Reels', 'Customer stories & campaign series'],
  },
  {
    icon: Video,
    num: '02',
    title: 'TikTok Videos',
    description:
      'Direct communication, strong openings, clear visual context, and native pacing built for how users actually browse TikTok.',
    bullets: ['Product promotion & demonstrations', 'Founder-led & educational content', 'Promotional campaigns & paid ads'],
  },
  {
    icon: PlayCircle,
    num: '03',
    title: 'YouTube Shorts',
    description:
      'Standalone short-form content or vertical cut-downs supporting your broader YouTube channel and search discovery.',
    bullets: ['Educational, business & product Shorts', 'Interview clips & founder highlights', 'Short clips repurposed from long-form videos'],
  },
  {
    icon: ShoppingBag,
    num: '04',
    title: 'Product & Promotional Videos',
    description:
      'Demonstrate a product or communicate a promotion clearly without requiring a heavy multi-day commercial shoot.',
    bullets: ['Product demonstrations & feature highlights', 'Product launches & offer-focused promos', 'Ecommerce & product-use videos'],
  },
  {
    icon: Mic,
    num: '05',
    title: 'Founder, Expert & Talking-Head Videos',
    description:
      'Make complex ideas easier to understand through direct, credible human presentation.',
    bullets: ['Founder updates & company announcements', 'Expert advice & industry insights', 'Personal brand & thought-leadership clips'],
  },
  {
    icon: MessageSquare,
    num: '06',
    title: 'Testimonial & Customer Videos',
    description:
      'Customer stories that give real context around a product, service, or business experience using interviews, supporting B-roll, captions, and clean edits.',
    bullets: ['Customer review & story clips', 'Case study highlights with B-roll', 'Platform-ready captioned edits'],
  },
  {
    icon: Lightbulb,
    num: '07',
    title: 'Educational & Explainer Shorts',
    description:
      'Simplify a topic into one clear, memorable idea that answers common buyer questions.',
    bullets: ['Tips, how-to guides & FAQs', 'Product education & service explanations', 'Industry insights & problem breakdowns'],
  },
  {
    icon: Megaphone,
    num: '08',
    title: 'Paid Social Video Creatives',
    description:
      'Short-form ad creatives structured for testing multiple hooks, offers, audiences, and calls to action.',
    bullets: ['Multiple opening hook variations', 'Offer, message & product angle tests', 'Audience-specific CTA cutdowns'],
  },
]

export default function VideoTypes() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Short-Form Videos We Produce
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            We produce different types of short-form video based on the content objective, audience, and target platform.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videoTypes.map((item) => {
            const Icon = item.icon
            return (
              <article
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
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.description}</p>
                <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-4">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-200">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
