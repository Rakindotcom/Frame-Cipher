'use client'

import Link from 'next/link'
import {
  ArrowRight,
  TrendingUp,
  Search,
  Video,
  Bot,
  Layers,
  Target,
  Check,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const SERVICE_CARDS = [
  {
    icon: TrendingUp,
    title: 'Meta Ads Management',
    slug: '/services/paid-advertising/meta-ads',
    description:
      'Advantage+ shopping campaigns, dynamic creative testing (DCT), CAPI server-side tracking, and creative fatigue rotation for high-volume scale.',
    deliverables: ['Creative Testing Matrices', '7-Day Click Attribution', 'Advantage+ Audience Setup'],
    ctaText: 'View Meta Ads Service',
  },
  {
    icon: Search,
    title: 'Google Ads Architecture',
    slug: '/services/paid-advertising/google-ads',
    description:
      'High-intent search keyword structures, negative match keyword shields, single-theme ad groups (STAGs), and Performance Max asset groups.',
    deliverables: ['Search Intent Funnels', 'Quality Score Engineering', 'Server-Side Conversions'],
    ctaText: 'View Google Ads Service',
  },
  {
    icon: Video,
    title: 'TikTok Ads & Creative Sprints',
    slug: '/services/paid-advertising/tiktok-ads',
    description:
      'Viral creator hook mechanics, 6-second retention engineering, Spark Ads amplification, and direct TikTok Shop catalog integration.',
    deliverables: ['Short-Form UGC Production', 'Spark Ads Management', 'TikTok Shop Funnels'],
    ctaText: 'View TikTok Ads Service',
  },
  {
    icon: Bot,
    title: 'ChatGPT & AI Search Optimization',
    slug: '/services/paid-advertising/chatgpt-ads',
    description:
      'Sponsored answers, interactive AI product cards, entity citations, and conversational search engine optimization (GEO/AEO).',
    deliverables: ['Entity Knowledge Optimization', 'Conversational Citations', 'Shopping Assistant Feeds'],
    ctaText: 'View ChatGPT Ads Service',
  },
  {
    icon: Target,
    title: 'Full Paid Advertising Engine',
    slug: '/services/paid-advertising',
    description:
      'Holistic cross-channel performance marketing combining Search, Social, Video, and Retargeting with strict unit economics discipline.',
    deliverables: ['Omnichannel Media Allocation', 'Blended MER Tracking', 'Continuous Creative Testing'],
    ctaText: 'Explore Paid Advertising Pillar',
  },
  {
    icon: Layers,
    title: '360 Marketing Operating System',
    slug: '/services/360-marketing',
    description:
      'Complete omnichannel system uniting brand strategy, high-converting landing pages, SEO authority, paid media, and customer retention.',
    deliverables: ['16-Module Growth System', 'Conversion Rate Optimization', 'Full Brand Architecture'],
    ctaText: 'Explore 360 Marketing OS',
  },
]

export default function CalculatorServiceBridge() {
  return (
    <div className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-12">
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Turn These Projections Into Real Revenue
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Calculations without execution are just theoretical spreadsheets. Frame Cipher is the
            specialized growth partner that brings these models to life.
          </p>
        </div>

        <PosterButton href="/contact" variant="primary" className="h-[52px] shrink-0">
          Book a Free Media Audit
        </PosterButton>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CARDS.map((srv, idx) => {
          const Icon = srv.icon
          return (
            <div
              key={srv.slug}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#18181B] p-6 transition-colors duration-200 hover:border-purple-600/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-6 w-6 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {srv.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {srv.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {srv.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={srv.slug}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600 hover:text-white"
                >
                  <span className="truncate">{srv.ctaText}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
