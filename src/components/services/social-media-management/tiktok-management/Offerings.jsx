'use client'

import React from 'react'
import {
  Compass,
  Layers,
  Clapperboard,
  TrendingUp,
  Search,
  CalendarDays,
  MessageSquare,
  Radio,
  Users,
  Repeat2,
  BarChart3,
  Check,
} from 'lucide-react'

const offerings = [
  {
    icon: Compass,
    title: 'TikTok Strategy & Audience Research',
    intro:
      'We begin by understanding who you want to reach, what you offer, and what you want TikTok to accomplish.',
    listLabel: 'Our research can cover:',
    bullets: [
      'Target audience',
      'Customer questions',
      'Buyer interests',
      'Competitor accounts',
      'Competitor content patterns',
      'Content gaps',
      'Market opportunities',
      'Brand positioning',
      'Existing account performance',
      'Conversion paths',
      'Business goals',
    ],
    closing:
      'We also review how competitors communicate with the same audience. This helps us identify repeated content patterns, underserved topics, audience questions, and opportunities for your account to develop a distinct content position. The result is a TikTok strategy connected to your business rather than a generic monthly content calendar.',
  },
  {
    icon: Layers,
    title: 'Content Strategy & Content Pillars',
    intro:
      'A strong TikTok account needs more than individual video ideas. We create content pillars that give your account a clear direction while leaving room for trends, audience questions, cultural moments, and new opportunities.',
    listLabel: 'Depending on your business, content pillars may include:',
    bullets: [
      'Educational content',
      'Product demonstrations',
      'Problem-and-solution videos',
      'Tutorials',
      'Product comparisons',
      'Founder-led content',
      'Behind-the-scenes content',
      'Customer questions',
      'Customer stories',
      'Industry insights',
      'Lifestyle content',
      'Community-focused content',
      'Trend-based content',
    ],
    secondaryLabel: 'We also define the brand voice and creative direction:',
    secondaryBullets: [
      'Messaging style',
      'Tone of voice',
      'Visual direction',
      'On-camera style',
      'Hook style',
      'Storytelling approach',
      'Calls to action',
    ],
    closing:
      'Each content pillar has a purpose. Some content builds awareness. Some create trust. Some introduce products. Others encourage profile visits, website actions, inquiries, or product discovery.',
  },
  {
    icon: Clapperboard,
    title: 'TikTok Video Production & Editing',
    intro:
      'TikTok is a video-first platform, so production needs to support the content strategy. We can manage the short-form production workflow from concept development through editing and publishing, depending on your selected scope.',
    listLabel: 'Production may include:',
    bullets: [
      'Video concepts',
      'Content hooks',
      'Scripts',
      'Talking points',
      'Storyboards or shot planning',
      'Filming guidance',
      'Short-form editing',
      'Captions',
      'On-screen text',
      'Visual transitions',
      'Brand elements',
      'Product demonstrations',
      'Educational videos',
      'Founder or team videos',
      'UGC-based content',
      'Repurposed content',
    ],
    closing:
      'For suitable videos, we can structure the content around a clear sequence such as: Hook → Context → Value → Proof or Demonstration → Next Action. The structure changes according to the content rather than forcing every video into the same template. If you already have footage, we can turn suitable raw material into platform-ready TikTok content. If filming is required, production requirements such as location, talent, equipment, travel, and filming responsibilities are defined in the project scope.',
  },
  {
    icon: TrendingUp,
    title: 'TikTok Trend Research & Adaptation',
    intro:
      'Trends can create opportunities, but blindly copying trends can make a brand look disconnected from its audience.',
    listLabel: 'We monitor relevant:',
    bullets: [
      'Formats',
      'Sounds',
      'Topics',
      'Storytelling patterns',
      'Cultural moments',
      'Creative styles',
      'Audience conversations',
    ],
    closing:
      'We then evaluate whether a trend fits your brand, audience, market, and content strategy. The goal is not to chase every viral format. It is to identify useful opportunities and adapt them in a way that makes sense for your business.',
  },
  {
    icon: Search,
    title: 'TikTok SEO & Content Discoverability',
    intro:
      'TikTok can function as both a content platform and a discovery environment. People may use it to explore products, find information, discover businesses, learn how something works, or research topics that interest them.',
    listLabel: 'Our TikTok SEO approach can include:',
    bullets: [
      'Topic research',
      'Search-oriented content ideas',
      'Keyword research',
      'Search-aware video concepts',
      'Captions',
      'On-screen text',
      'Spoken topic context',
      'Profile optimization',
      'Bio optimization',
      'Pinned-content planning',
      'Relevant hashtags',
      'Content organization',
    ],
    closing:
      'We do not treat any single element as a guaranteed ranking factor. Instead, we make the subject, purpose, and value of each video clearer while using relevant search terminology naturally.',
  },
  {
    icon: CalendarDays,
    title: 'Posting & Publishing Management',
    intro:
      'Consistent publishing becomes easier when strategy, production, scheduling, and publishing are handled through one workflow.',
    listLabel: 'Depending on your plan, publishing management can include:',
    bullets: [
      'Content scheduling',
      'Caption preparation',
      'Hashtag selection',
      'Publishing',
      'Profile checks',
      'Content organization',
      'Publishing calendar management',
      'Campaign-content coordination',
      'Timely trend publishing',
    ],
    closing:
      'We maintain the agreed publishing schedule while allowing room for relevant trends and timely opportunities.',
  },
  {
    icon: MessageSquare,
    title: 'Community Management & Engagement',
    intro:
      'Publishing is only one part of managing a TikTok account. Your audience may ask questions, request product information, share experiences, mention your brand, or provide feedback. We manage these interactions within the agreed scope.',
    listLabel: 'Basic community management may include:',
    bullets: [
      'Comment monitoring',
      'Basic comment responses',
      'Customer questions',
      'Relevant brand mentions',
      'Issue escalation',
    ],
    secondaryLabel: 'Active community management may include:',
    secondaryBullets: [
      'Regular comment monitoring',
      'Comment responses',
      'DM management within scope',
      'Customer-question escalation',
      'Audience feedback collection',
      'Recurring-question identification',
      'Content opportunities from community conversations',
    ],
    closing:
      'Community interactions can also inform future content. A recurring question can become a tutorial. A product concern can become an explanation video. A common customer request can become a new content topic. Response volume, monitoring frequency, and escalation procedures are defined in the selected service scope.',
  },
  {
    icon: Radio,
    title: 'TikTok LIVE Support',
    intro:
      'TikTok LIVE can provide a more direct format for audience interaction when it fits the business and account.',
    listLabel: 'Where LIVE is available and appropriate, we can support:',
    bullets: [
      'LIVE content ideas',
      'Session topics',
      'Promotional planning',
      'Talking points',
      'Product or service demonstrations',
      'Audience-question planning',
      'Promotional content',
      'Post-LIVE content opportunities',
    ],
    closing:
      'Our standard LIVE support focuses on planning and content preparation. If you require hosting, technical production, real-time moderation, or full LIVE operations, those requirements can be scoped separately. LIVE availability and account requirements can vary by market and account.',
  },
  {
    icon: Users,
    title: 'Creator & UGC Coordination',
    intro:
      'Creator and user-generated content can introduce different voices, formats, and audience perspectives to a TikTok strategy. Workflow: Creator Research → Brief → Production → Review → Usage Coordination → Publishing → Performance Review.',
    listLabel: 'Our support may include:',
    bullets: [
      'Creator research',
      'UGC concepts',
      'Creator selection support',
      'Creative briefs',
      'Content requirements',
      'Creator communication',
      'Content review',
      'Usage coordination',
      'Publishing coordination',
      'Repurposing suitable creator content',
    ],
    closing:
      'Creator content is planned around your wider brand strategy rather than treated as a disconnected influencer activity. Creator fees, influencer payments, and third-party production costs are separate unless specifically included in your proposal.',
  },
  {
    icon: Repeat2,
    title: 'Cross-Platform Content Repurposing',
    intro:
      'A strong TikTok idea does not always need to stay on TikTok. Where appropriate, we can adapt suitable short-form content for Instagram Reels, Facebook, YouTube Shorts, and other agreed channels.',
    listLabel: 'Repurposing does not mean publishing the same asset everywhere. We can adapt:',
    bullets: [
      'Hooks',
      'Captions',
      'Format',
      'Aspect requirements',
      'Calls to action',
      'Platform context',
      'Audience angle',
    ],
    closing:
      'We also decide which platform should lead the content when appropriate. Not every TikTok should be copied to another platform, and not every existing social post should automatically become a TikTok.',
  },
  {
    icon: BarChart3,
    title: 'Performance Tracking & Reporting',
    intro: 'We track performance against the goals defined during strategy development.',
    listLabel: 'Depending on your account, goals, and available analytics, reporting may include:',
    bullets: [
      'Video views',
      'Reach',
      'Average watch time',
      'Completion rate',
      'Retention patterns',
      'Engagement',
      'Shares',
      'Saves',
      'Comments',
      'Profile visits',
      'Follower growth',
      'Website clicks',
      'Leads',
      'Product interest',
      'Content-level performance',
      'Top-performing topics',
      'Format performance',
      'Audience response',
    ],
    closing:
      'We do not treat follower growth or views as the only measures of success. For businesses with reliable tracking, we can connect TikTok activity with relevant business outcomes such as website visits, inquiries, leads, product interest, or conversions. The purpose of reporting is not to create a list of numbers. We use performance data to determine what should be repeated, tested, refined, or removed from future content cycles.',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our TikTok Management Service Includes
          </h2>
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
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
