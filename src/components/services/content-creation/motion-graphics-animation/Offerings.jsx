import {
  PlayCircle,
  Type,
  Sparkles,
  BarChart3,
  Megaphone,
  MonitorSmartphone,
  Box,
  Check,
} from 'lucide-react'
import { AutoLinks } from '@/components/seo/AutoLinks'
import PosterButton from '@/components/home/PosterButton'

const services = [
  {
    icon: PlayCircle,
    title: 'Explainer & Process Animation',
    description:
      'Explainer animation makes complex products, services, processes, or concepts easier to follow. We can develop the script, visual structure, storyboard, style frames, animation, voice-over coordination, and sound design as part of the agreed scope.',
    items: [
      'Product and service explainers',
      'Process and workflow animation',
      'SaaS and technology explainers',
      'App and software walkthroughs',
      'Educational & internal training animation',
      'Step-by-step process & concept visualization',
    ],
    cta: 'Request an Explainer Quote',
  },
  {
    icon: Type,
    title: 'Kinetic Typography & Text Animation',
    description:
      'Sometimes the message itself is the visual. Kinetic typography uses movement, timing, typography, and sound to give written or spoken words a stronger visual structure — developed around the tone of the message rather than generic presets.',
    items: [
      'Kinetic typography videos',
      'Animated quotes and testimonials',
      'Text-led promotional content',
      'Lyric and audio-synced animation',
      'Animated captions & social-first text animation',
      'Campaign messages and announcements',
    ],
  },
  {
    icon: Sparkles,
    title: 'Logo Animation & Brand Motion',
    description:
      'A static identity can also have a motion language. We create short animated brand elements for videos, campaigns, presentations, websites, and social channels so different videos remain visually connected.',
    items: [
      'Logo reveals, intro and outro animation',
      'Animated end cards & title cards',
      'Lower thirds & branded transitions',
      'Animated brand elements & reusable motion assets',
      'Motion direction for future content',
    ],
    cta: 'Animate Your Brand',
  },
  {
    icon: BarChart3,
    title: 'Data & Infographic Animation',
    description:
      'Large numbers and static charts can be difficult to process quickly. Animated data visualization reveals information in a controlled sequence so movement supports understanding instead of becoming visual noise.',
    items: [
      'Animated charts, graphs & data visualization',
      'Animated infographics & research/report animation',
      'Before-and-after comparisons & statistical storytelling',
      'Business performance visuals & presentation graphics',
    ],
  },
  {
    icon: Megaphone,
    title: 'Animated Ads & Social Content',
    description:
      'Motion can be used to create campaign assets without requiring a full live-action shoot. For paid campaigns, motion assets can also be developed alongside our Paid Advertising service when creative production and media execution need to work together.',
    items: [
      'Animated social media ads & product feature animations',
      'Promotional motion graphics & campaign creatives',
      'Story, feed & short-form motion content',
      'Animated banners, display assets & seasonal campaigns',
    ],
  },
  {
    icon: MonitorSmartphone,
    title: 'Product, UI & App Animation',
    description:
      'Digital products often need to show functionality that a traditional product video cannot capture clearly. Particularly useful for software, SaaS, fintech, ecommerce, mobile apps, and technology businesses.',
    items: [
      'App & website interface animation',
      'SaaS product flows & UI walkthroughs',
      'Feature demonstrations & onboarding sequences',
      'Product interactions, screen transitions & digital concepts',
    ],
  },
  {
    icon: Box,
    title: '2D Character & 3D Product Animation',
    description:
      'Some projects need a more developed animation style than standard motion graphics. The required production approach depends on visual complexity, product detail, camera movement, realism, and final output.',
    items: [
      '2D character, illustrated & mascot animation',
      '3D product visualization, rotation & walkthroughs',
      '3D feature visualization & 3D environments',
      'Hybrid 2D/3D motion',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Our Motion Graphics &amp; Animation Services
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            We build different animation formats around the message, audience, platform, and production requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = service.icon
            const isLastOdd = idx === services.length - 1
            return (
              <article
                key={service.title}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div>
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

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                    <AutoLinks
                      currentPath="/services/content-creation/motion-graphics-animation"
                      allowed={['/services/paid-advertising']}
                    >
                      {service.description}
                    </AutoLinks>
                  </p>

                  <ul
                    className={`mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 ${
                      isLastOdd ? 'grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-2.5' : ''
                    }`}
                  >
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.cta && (
                  <div className="mt-6 border-t border-white/[0.06] pt-5">
                    <PosterButton href="/contact" variant="outline" className="w-full sm:w-auto min-h-[44px]">
                      {service.cta}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
