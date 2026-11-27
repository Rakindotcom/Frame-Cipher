'use client'

import React from 'react'
import {
  Check,
  Search,
  Share2,
  Monitor,
  Briefcase,
  Video,
  Sparkles,
  ShoppingBag,
  Bot,
  ArrowRight,
  Download,
  Star,
  Activity,
} from 'lucide-react'
import Link from 'next/link'

const platforms = [
  {
    title: 'Google Ads',
    icon: Search,
    slug: '/services/paid-advertising/google-ads',
    tag: 'Search & PMax',
    body: 'Google Ads helps businesses capture demand when people are actively searching for products, services, solutions, or information related to what they offer. Campaign structure is built around intent, conversion goals, product categories, and geographic markets.',
    bullets: [
      'Search campaigns',
      'Shopping campaigns',
      'Performance Max',
      'Display & YouTube',
      'First-party remarketing',
    ],
    telemetry: { speed: 'High Intent', tag: 'PMax', score: 'P01' },
  },
  {
    title: 'Meta Ads',
    icon: Share2,
    slug: '/services/paid-advertising/meta-ads',
    tag: 'Facebook & IG',
    body: 'Meta Ads across Facebook and Instagram can support demand generation, lead generation, ecommerce, remarketing, and customer acquisition. We build campaigns around audience behavior, creative angles, offers, and funnel stages. For ecommerce, this includes catalog ads; for services, qualified leads.',
    bullets: [
      'Advantage+ shopping campaigns',
      'Reels & Stories video testing',
      'Conversions API (CAPI) tracking',
      'High-intent lead generation',
      'Dynamic catalog retargeting',
    ],
    telemetry: { speed: 'Creative', tag: 'CAPI', score: 'P01' },
  },
  {
    title: 'Microsoft Ads',
    icon: Monitor,
    slug: '/services/paid-advertising/microsoft-ads',
    tag: 'Bing & Copilot',
    body: 'Microsoft Advertising provides search and advertising opportunities across the Microsoft network, Windows Copilot, and partner environments. We use Microsoft Ads where its audience, lower competition, market coverage, or incremental search demand makes it commercially relevant.',
    bullets: [
      'Desktop high-income reach',
      'LinkedIn profile targeting',
      'Shopping & Merchant feeds',
      'Google Ads campaign import',
      'UET conversion tracking',
    ],
    telemetry: { speed: 'Desktop', tag: 'Copilot', score: 'P02' },
  },
  {
    title: 'LinkedIn Ads',
    icon: Briefcase,
    slug: '/services/paid-advertising/linkedin-ads',
    tag: 'B2B & ABM',
    body: 'LinkedIn is particularly useful when the audience is defined by professional or company attributes. The emphasis is on reaching the people and organizations relevant to a higher-consideration buying process.',
    bullets: [
      'Job roles & industries',
      'Company characteristics',
      'Professional seniority',
      'Account-based audience strategies',
      'Native Lead Gen Forms',
    ],
    telemetry: { speed: 'ABM B2B', tag: 'Leads', score: 'P01' },
  },
  {
    title: 'TikTok Ads',
    icon: Video,
    slug: '/services/paid-advertising/tiktok-ads',
    tag: 'Short-Form Video',
    body: 'TikTok can support awareness, demand generation, traffic, lead generation, ecommerce, and conversion campaigns. Successful TikTok advertising requires creative designed specifically for the platform rather than simply reposting another channel\'s ads.',
    bullets: [
      'Spark Ads & creator content',
      'TikTok Shop & GMV Max',
      'Smart+ automation',
      'Events API tracking',
      'Native short-form video hooks',
    ],
    telemetry: { speed: 'Viral Hooks', tag: 'TikTok Shop', score: 'P02' },
  },
  {
    title: 'Pinterest Ads',
    icon: Sparkles,
    slug: '/services/paid-advertising/pinterest-ads',
    tag: 'Visual Intent',
    body: 'Pinterest can be useful for products, services, and content connected to discovery, planning, inspiration, and purchase consideration. We assess whether the platform fits your product category and audience behavior before allocating budget.',
    bullets: [
      'Visual search discovery',
      'Promoted pins & shopping',
      'Performance+ automation',
      'Keyword intent targeting',
      '30-day attribution window',
    ],
    telemetry: { speed: 'Visual Search', tag: 'Catalog', score: 'P02' },
  },
  {
    title: 'Amazon Ads',
    icon: ShoppingBag,
    slug: '/services/paid-advertising/amazon-ads',
    tag: 'Marketplace',
    body: 'Amazon Ads can help ecommerce sellers reach shoppers within a marketplace where users are already browsing products and comparing purchase options. The strategy is built around marketplace dynamics rather than treating Amazon like a standard search channel.',
    bullets: [
      'Sponsored product campaigns',
      'Sponsored brand campaigns',
      'Product & ASIN targeting',
      'Search-term & budget optimization',
      'ACoS & TACoS profitability',
    ],
    telemetry: { speed: 'ACoS Engine', tag: 'ASIN', score: 'P01' },
  },
  {
    title: 'ChatGPT Ads - Where Available',
    icon: Bot,
    slug: '/services/paid-advertising/chatgpt-ads',
    tag: 'Conversational AI',
    body: 'AI advertising is becoming a new paid-media environment built around conversational discovery, contextual intent, and decision-making. Because availability and account eligibility can change, we assess access and suitability before including this channel.',
    bullets: [
      'Conversational intent triggers',
      'Context hints & relevance',
      'Sponsored answer citations',
      'Pixel & Conversions API',
      'International market access',
    ],
    telemetry: { speed: 'AI Intent', tag: 'Context', score: 'P01' },
  },
]

export default function Platforms() {
  return (
    <section id="platforms" className="bg-[#09090B] py-20 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Paid Advertising Platforms We Manage.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            We choose platforms according to your buyers, offer, market, funnel, and commercial objective rather than running every available channel by default.
          </p>
        </div>

        {/* Modality B Matrix (4-col on lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => {
            const Icon = platform.icon
            return (
              <div
                key={platform.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent sm:p-7"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon + Monospace Channel Index */}
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Channel 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                    {platform.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {platform.body}
                  </p>

                  {platform.bullets && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-3 text-xs text-zinc-300">
                      {platform.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4 space-y-3">
                  {/* Footer Telemetry (Anti-Breakdown whitespace-nowrap) */}
                  <div className="flex items-center justify-between overflow-hidden gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 min-w-0 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{platform.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600" />
                        <span>{platform.telemetry.score}</span>
                      </span>
                    </div>
                    <span className="flex h-5 px-1.5 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[10px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:text-purple-600 transition-colors">
                      &gt;_
                    </span>
                  </div>

                  <Link
                    href={platform.slug}
                    className="inline-flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-purple-600/50 hover:bg-purple-600/10 hover:text-white transition-all"
                  >
                    <span>Explore Channel</span>
                    <ArrowRight className="h-3.5 w-3.5 text-purple-600 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
