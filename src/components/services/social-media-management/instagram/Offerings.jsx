'use client'

import React from 'react'
import {
  Compass,
  Search,
  Layers,
  Clapperboard,
  LayoutGrid,
  Sparkles,
  MessageSquare,
  Users,
  ShoppingBag,
  CalendarDays,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    icon: Compass,
    title: 'Instagram Strategy, Audience & Competitor Research',
    intro:
      'Effective Instagram management starts with understanding your business, audience, market, and competitors. We review your existing account and research the people you want to reach. We also study competing accounts to identify content patterns, positioning opportunities, audience questions, and gaps your brand can address.',
    listLabel: 'Our strategy work can include:',
    bullets: [
      'Business and account discovery',
      'Target audience research',
      'Customer question and pain-point research',
      'Competitor content analysis',
      'Competitor positioning review',
      'Content gap analysis',
      'Content pillar development',
      'Audience interests and behavior',
      'Market-specific content opportunities',
      'Content objectives',
      'Recurring content themes',
      'Format selection',
      'Brand messaging direction',
      'Content opportunities based on customer intent',
    ],
    closing:
      'The result is a structured content direction instead of publishing ideas whenever something comes to mind.',
  },
  {
    icon: Search,
    title: 'Instagram Profile Optimization & SEO',
    intro:
      'Your Instagram profile is often the first place someone evaluates after discovering your content. We optimize the profile so visitors can quickly understand who you serve, what you offer, and what action they can take next.',
    listLabel: 'Profile optimization can include:',
    bullets: [
      'Username review',
      'Profile name optimization',
      'Bio optimization',
      'Relevant keyword placement',
      'Business category',
      'Contact information',
      'Location information',
      'Website and link strategy',
      'Profile image guidance',
      'Call-to-action setup',
      'Pinned post strategy',
      'Story Highlight organization',
      'Service or product information',
      'Search-friendly content structure',
      'Profile-to-conversion journey',
      'Relevant topic and hashtag discovery where appropriate',
    ],
    closing:
      'Instagram search and discovery can change over time, so we focus on making your profile and content clear, relevant, and aligned with the language your target audience uses.',
  },
  {
    icon: Layers,
    title: 'Multi-Format Content Strategy',
    intro:
      'Instagram gives businesses several content formats, and each format can support a different objective.',
    listLabel: 'We build a content system that can combine:',
    bullets: [
      'Reels for short-form discovery and storytelling',
      'Feed posts for brand communication',
      'Carousels for educational and informational content',
      'Stories for regular interaction and updates',
      'Highlights for important evergreen information',
      'Product content for ecommerce brands',
      'Customer-focused content for trust and conversion',
    ],
    closing:
      'The format should support the idea. A product demonstration may work better as a Reel. A step-by-step explanation may work better as a Carousel. A limited-time update may work better through Stories. We plan content around that distinction.',
  },
  {
    icon: Clapperboard,
    title: 'Reels Strategy, Production & Optimization',
    intro:
      "Reels are an important part of Instagram's current content ecosystem, particularly for brands looking to reach people beyond their existing audience.",
    listLabel: 'Our Reels management can include:',
    bullets: [
      'Reel concept development',
      'Topic research',
      'Audience-focused content angles',
      'Hook development',
      'Scriptwriting',
      'Short-form storytelling',
      'Trend and audio research',
      'Brand-specific trend adaptation',
      'Vertical video editing',
      'On-screen text',
      'Captions and subtitles',
      'Pacing and scene selection',
      'Cover design',
      'Caption writing',
      'Calls to action',
      'Performance review',
    ],
    closing:
      'We do not use every trend simply because it is popular. A trend should fit your audience, brand, message, and objective before it becomes part of your content plan. We also prioritize original and meaningful content rather than building your strategy around repetitive or low-value reposting.',
  },
  {
    icon: LayoutGrid,
    title: 'Feed, Carousel & Visual Content',
    intro:
      'Your Feed remains important for people evaluating your brand after discovering your account.',
    listLabel: 'We create and manage:',
    bullets: [
      'Static Feed posts',
      'Educational Carousels',
      'Product Carousels',
      'Service-focused content',
      'Promotional posts',
      'Brand storytelling',
      'Customer-focused content',
      'Testimonials and social proof',
      'Educational graphics',
      'Infographics',
      'Product features',
      'Announcements',
      'Seasonal content',
      'FAQ-based content',
    ],
    secondaryLabel: 'Carousel content can be structured around:',
    secondaryBullets: [
      'Checklists',
      'Comparisons',
      'Processes',
      'FAQs',
      'Step-by-step guides',
      'Practical tips',
      'Product education',
      'Industry insights',
    ],
    closing:
      'We maintain visual consistency without allowing design to become more important than the message.',
  },
  {
    icon: Sparkles,
    title: 'Stories & Highlights Management',
    intro:
      'Stories create a more frequent and interactive layer of communication between your brand and audience.',
    listLabel: 'Our Stories strategy can include:',
    bullets: [
      'Daily or scheduled Story planning',
      'Product and service updates',
      'Behind-the-scenes content',
      'Polls',
      'Questions',
      'Quizzes',
      'Customer feedback',
      'Product demonstrations',
      'Promotions',
      'Announcements',
      'Website and campaign links where available',
      'Story replies',
      'Audience interactions',
      'Highlight organization',
    ],
    closing:
      'We can also structure highlights around information people may need after discovering your profile. Examples include: Services, Products, Reviews, FAQs, About Us, Offers, Locations, and Contact.',
  },
  {
    icon: MessageSquare,
    title: 'Community & DM Management',
    intro:
      'Instagram can function as an important customer communication channel, not just a publishing platform.',
    listLabel: 'Depending on your selected scope, we can manage:',
    bullets: [
      'Comment responses',
      'Direct messages',
      'Story replies',
      'Customer questions',
      'Product inquiries',
      'Service inquiries',
      'Basic information requests',
      'Lead qualification',
      'Inquiry escalation',
      'Spam and inappropriate comments',
      'Community interactions',
      'Customer communication guidelines',
    ],
    closing:
      'For sensitive, complex, or sales-critical conversations, we follow an agreed escalation process so the appropriate person from your business can take over. Community coverage, response windows, and escalation procedures are defined according to the selected management plan.',
  },
  {
    icon: Users,
    title: 'UGC, Creator & Collaboration Management',
    intro:
      'User-generated content and creator collaborations can provide additional content opportunities and social proof when the partnership fits your audience.',
    listLabel: 'Where applicable, our management can include:',
    bullets: [
      'UGC content planning',
      'Creator research',
      'Collaboration planning',
      'Creator briefs',
      'Content requirements',
      'Communication coordination',
      'Content approval workflows',
      'Campaign content organization',
      'Brand guidelines for creators',
      'Performance tracking',
      'Usage-rights coordination with relevant parties',
      'Creator Marketplace research or coordination where available and applicable',
    ],
    closing:
      'We focus on audience relevance and brand fit rather than selecting creators based only on follower count.',
  },
  {
    icon: ShoppingBag,
    title: 'Instagram Ecommerce & Product Content',
    intro:
      'For ecommerce brands, Instagram can support product discovery, education, social proof, customer questions, and purchase consideration.',
    listLabel: 'We can build content around:',
    bullets: [
      'Product launches',
      'Product demonstrations',
      'Product features',
      'Benefits and use cases',
      'Product comparisons',
      'Customer reviews',
      'UGC',
      'Product-focused Reels',
      'Promotional campaigns',
      'Seasonal collections',
      'Product FAQs',
      'Purchase-related DMs',
      'Website traffic',
      'Product discovery',
    ],
    closing:
      "Where Instagram Shopping or related commerce features are available and your account meets the applicable requirements, we can incorporate them into the broader content strategy. The exact commerce features available can depend on market, account eligibility, product category, and Instagram's current requirements.",
  },
  {
    icon: CalendarDays,
    title: 'Publishing & Content Calendar Management',
    intro:
      'Consistent publishing becomes easier when content is planned before the publishing date.',
    listLabel: 'We build and manage content calendars around:',
    bullets: [
      'Content themes',
      'Formats',
      'Campaigns',
      'Product launches',
      'Promotions',
      'Important dates',
      'Seasonal opportunities',
      'Audience needs',
      'Brand priorities',
      'Production timelines',
      'Approval schedules',
    ],
    closing:
      'Before publishing, content follows the agreed review and approval process. We then schedule or publish approved content according to the agreed plan.',
  },
  {
    icon: BarChart3,
    title: 'Performance Tracking & Optimization',
    intro:
      'Publishing content without reviewing performance makes it difficult to know what deserves more investment.',
    listLabel: 'We monitor relevant account and content metrics such as:',
    bullets: [
      'Reach',
      'Views',
      'Watch time where available',
      'Engagement',
      'Saves',
      'Shares',
      'Comments',
      'Profile visits',
      'Follows',
      'Link clicks where available',
      'DM activity',
      'Content format performance',
      'Audience response',
      'Discovery activity',
    ],
    closing:
      'Where reliable tracking is available, we can also consider relevant website visits, inquiries, product interest, or other agreed business actions. We compare performance across formats, content themes, audience responses, and business objectives to identify what should be repeated, improved, reduced, or tested next.',
    ctaLabel: 'Request Your Instagram Management Quote',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Instagram Management Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our Instagram Management Service covers the strategic, creative, operational, and analytical work required to maintain and grow a professional Instagram presence.
          </p>
        </div>

        {/* 3-Column Modality B Capability Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    {item.listLabel && (
                      <p className="mb-3 font-mono text-xs text-zinc-400">{item.listLabel}</p>
                    )}
                    <ul className="space-y-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.secondaryBullets && item.secondaryBullets.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {item.secondaryLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">
                          {item.secondaryLabel}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {item.secondaryBullets.map((asset, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{asset}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>

                {item.ctaLabel && (
                  <div className="mt-6 border-t border-white/[0.06] pt-5">
                    <PosterButton
                      href="/contact"
                      variant="primary"
                      className="w-full justify-center"
                    >
                      {item.ctaLabel}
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
