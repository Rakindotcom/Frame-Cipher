import Link from 'next/link'
import {
  Video,
  Smartphone,
  PlayCircle,
  Sparkles,
  Camera,
  LayoutGrid,
  PenTool,
  Palette,
  Share2,
  Users,
  Check,
  ArrowRight,
} from 'lucide-react'

const offeringsList = [
  {
    icon: Video,
    num: '01',
    title: 'Video Production',
    description:
      "We produce promotional, corporate, product, brand, campaign, and other commercial videos from concept through final delivery. The exact production setup depends on the project's goals, locations, talent, equipment, duration, and required output.",
    bullets: [
      'Creative direction, scripting or outlines, and shot planning',
      'Filming, editing, sound work, and color correction',
      'Motion graphics, captions, and platform-specific exports',
    ],
    actionText: 'Explore Video Production',
    actionHref: '/services/content-creation/video-production',
  },
  {
    icon: Smartphone,
    num: '02',
    title: 'Short-Form Video for Reels, Shorts & TikTok',
    description:
      'Short-form content needs a different production approach from longer video. We create vertical videos designed around fast openings, clear messaging, strong pacing, visual variety, and platform-ready delivery.',
    bullets: [
      'Concept development and hook development',
      'Filming or footage sourcing with fast-paced editing',
      'Captions, text overlays, motion elements, music, and multiple versions',
    ],
    actionText: 'Plan Your Short-Form Content',
    actionHref: '/services/content-creation/short-form-video',
  },
  {
    icon: PlayCircle,
    num: '03',
    title: 'YouTube Video Production',
    description:
      'Long-form video needs more than simply extending a short clip. We produce YouTube content with attention to structure, pacing, audio quality, visual continuity, editing, thumbnails, and the viewing experience across longer videos.',
    bullets: [
      'Video concept, outline, and script development or support',
      'Filming, video editing, color correction/grading, and sound editing',
      'Motion graphics, captions, thumbnail design, and platform-ready exports',
    ],
    actionText: 'Explore YouTube Production',
    actionHref: '/services/content-creation/youtube-videos',
  },
  {
    icon: Sparkles,
    num: '04',
    title: 'Motion Graphics & Animation',
    description:
      'Some ideas are easier to explain through movement than live footage. We create motion graphics and animation for product explanations, processes, statistics, presentations, social content, advertisements, and brand assets.',
    bullets: [
      'Kinetic typography, animated graphics, and 2D animation',
      'Explainer visuals, product animations, and logo animation',
      'Data visualization and social motion graphics',
    ],
    actionText: 'Explore Motion Graphics',
    actionHref: '/services/content-creation/motion-graphics-animation',
  },
  {
    icon: Camera,
    num: '05',
    title: 'Commercial & Brand Photography',
    description:
      'Professional photography helps businesses present products, people, places, and experiences with greater consistency. Our photography production covers product, ecommerce, lifestyle, corporate, campaign, food, and fashion requirements.',
    bullets: [
      'Shoot planning, styling direction, and location planning',
      'Product, ecommerce, lifestyle, corporate, food, and fashion shoots',
      'Editing, retouching, color calibration, and final delivery',
    ],
    actionText: 'Explore Photography',
    actionHref: '/services/content-creation/product-photography',
  },
  {
    icon: LayoutGrid,
    num: '06',
    title: 'Graphic Design & Marketing Assets',
    description:
      'Graphic design supports the everyday visual needs of a business. Every design is created within an agreed visual direction so individual assets remain part of the same brand system.',
    bullets: [
      'Social media graphics, advertising creatives, and campaign assets',
      'Presentations, pitch decks, brochures, flyers, and one-pagers',
      'Banners, marketing materials, and business collaterals',
    ],
    actionText: 'Explore Graphic Design',
    actionHref: '/services/content-creation/graphic-design',
  },
  {
    icon: PenTool,
    num: '07',
    title: 'Logo Design',
    description:
      'A logo needs to work across more than a presentation mockup. We design logos that can be used across websites, social profiles, packaging, business materials, advertising, print, and other real-world applications.',
    bullets: [
      'Concept development and initial creative directions',
      'Structured refinement for digital and print clarity',
      'Final files in appropriate vector and raster formats and color variations',
    ],
    actionText: 'Explore Logo Design',
    actionHref: '/services/content-creation/logo-design',
  },
  {
    icon: Palette,
    num: '08',
    title: 'Branding & Visual Identity',
    description:
      'A logo is only one part of a brand identity. If your business already has a brand identity, we work within it. If the identity needs development, branding establishes the foundation before production begins.',
    bullets: [
      'Color direction, typography, and imagery style',
      'Graphic elements and cross-channel visual consistency',
      'Brand applications and practical usage guidance',
    ],
    actionText: 'Explore Branding',
    actionHref: '/services/content-creation/branding',
  },
  {
    icon: Share2,
    num: '09',
    title: 'Social Media Graphics',
    description:
      'Social media graphics need to work within the format and context of each platform. We create custom and recurring graphics for announcements, promotions, educational content, campaigns, product launches, and offers.',
    bullets: [
      'Platform-native dimensions for Instagram, Facebook, LinkedIn & more',
      'Campaign announcements, educational carousels, and launch graphics',
      'Reusable templates for efficient recurring production',
    ],
    actionText: 'Explore Social Graphics',
    actionHref: '/services/content-creation/social-media-graphics',
  },
  {
    icon: Users,
    num: '10',
    title: 'UGC & Creator-Style Content',
    description:
      'For businesses that use creator-led or user-generated-style content, we support production requirements including concepts, creative direction, editing, platform formatting, and branded variations.',
    bullets: [
      'Creative direction and hook concepts tailored to native feeds',
      'Editing-only production from supplied footage or original filming',
      'Creator coordination and branded ad variations',
    ],
    actionText: 'Discuss Creator Content',
    actionHref: '/contact',
  },
]

export default function Offerings() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Content Creation Services Include
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Our content creation services cover the main visual formats businesses use to communicate, promote products, launch campaigns, and maintain a consistent brand presence.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {offeringsList.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={item.actionHref}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
