import {
  Share2,
  Megaphone,
  Globe,
  ShoppingBag,
  PlayCircle,
  Rocket,
} from 'lucide-react'
import { AutoLinks } from '../../seo/AutoLinks'
import PosterButton from '@/components/home/PosterButton'

const marketingStages = [
  {
    icon: Share2,
    number: '01',
    title: 'Social Media Content',
    description:
      'Create a consistent library of Reels, Shorts, graphics, photography, promotional visuals, and campaign assets for ongoing social publishing.',
  },
  {
    icon: Megaphone,
    number: '02',
    title: 'Paid Advertising Creative',
    description:
      'Produce video ads, static creatives, product visuals, motion graphics, and variations for paid campaigns adapted to the platform, placement, audience, and campaign objective.',
  },
  {
    icon: Globe,
    number: '03',
    title: 'Website & Landing Page Visuals',
    description:
      'Use professional photography, videos, illustrations, graphics, and motion assets to support website pages, landing pages, product pages, and conversion-focused experiences.',
  },
  {
    icon: ShoppingBag,
    number: '04',
    title: 'Ecommerce & Product Content',
    description:
      'Product photography, product videos, promotional graphics, lifestyle imagery, and campaign assets that help ecommerce brands present products consistently across their store and marketing channels.',
  },
  {
    icon: PlayCircle,
    number: '05',
    title: 'YouTube & Long-Form Content',
    description:
      'Build longer-form video content for YouTube, educational content, interviews, brand stories, presentations, and other extended formats.',
  },
  {
    icon: Rocket,
    number: '06',
    title: 'Brand Launches & Campaigns',
    description:
      'For launches and campaigns, multiple creative formats are produced from the same visual direction so the campaign feels consistent across advertising, social media, website content, and other touchpoints.',
  },
]

export default function MarketingStages() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Content for Every Stage of Your Marketing
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Content creation is not limited to social media posts. The same production system can support multiple areas of your marketing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {marketingStages.map((stage) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {stage.number}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  <AutoLinks
                    currentPath="/services/content-creation"
                    allowed={['/services/website-design-development/landing-pages']}
                  >
                    {stage.description}
                  </AutoLinks>
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h3 className="font-heading text-xl font-medium tracking-tight text-white">
              Need a coordinated campaign or multi-format asset package?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              We align video, photography, ad creatives, and website visuals under one unified visual direction.
            </p>
          </div>
          <PosterButton href="/contact" variant="primary" className="shrink-0">
            Request a Custom Production Plan
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
