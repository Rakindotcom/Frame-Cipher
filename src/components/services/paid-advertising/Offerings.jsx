'use client'

import React from 'react'
import {
  Check,
  Compass,
  Users,
  Layers,
  Sparkles,
  Activity,
  Layout,
  RefreshCw,
  BarChart3,
  Target,
  ShieldCheck,
  Download,
  Star,
} from 'lucide-react'

const services = [
  {
    icon: Compass,
    title: 'Paid Media Strategy',
    summary: 'We build a paid media strategy around your business model, customers, sales cycle, offer, market, and budget.',
    body: [
      'The strategy determines which platforms deserve investment, which audiences to prioritize, what funnel stages need support, and how the budget should be distributed. We do not recommend every platform simply because it is available.',
      'For some businesses, that may mean capturing existing search demand. For others, it may require social discovery, lead generation, remarketing, marketplace advertising, or a combination of channels.',
    ],
    telemetry: { speed: '14-Day', tag: 'Strategy', score: 'P01' },
  },
  {
    icon: Users,
    title: 'Audience & Buyer Research',
    summary: 'The right audience is more important than simply reaching a large audience.',
    body: [
      'We examine who is most likely to buy, what they are searching for or responding to, what problems they are trying to solve, what objections may prevent conversion, and where they are in the buying journey. This creates targeting decisions based on customer behavior rather than assumptions.',
    ],
    bullets: [
      'Search intent and keyword behavior',
      'Customer segments',
      'Buyer roles and decision-makers',
      'Geographic markets',
      'Existing website audiences',
      'Remarketing groups',
      'Product or service interests',
      'Funnel stage',
      'Lead and customer quality',
    ],
    telemetry: { speed: 'Audience', tag: 'Intent', score: 'P01' },
  },
  {
    icon: Layers,
    title: 'Campaign & Account Management',
    summary: 'Campaign structure affects how clearly your budget, targeting, creative, and performance can be evaluated.',
    body: [
      'We organize accounts around meaningful business objectives and measurable campaign groups, with the right settings, targeting, budgets, bidding approach, audiences, exclusions, and conversion actions for each campaign. The objective is to make account performance easier to understand and improve.',
    ],
    bullets: [
      'Account and campaign structure',
      'Keyword and audience targeting',
      'Budget allocation',
      'Bid and bidding-strategy management',
      'Ad group and asset organization',
      'Negative targeting and exclusions',
      'Product feed or catalog coordination where applicable',
      'Campaign testing',
      'Ongoing optimization',
    ],
    telemetry: { speed: 'Bi-Weekly', tag: 'Hygiene', score: 'P02' },
  },
  {
    icon: Sparkles,
    title: 'Ad Creative & Testing',
    summary: 'A strong campaign can still struggle when the creative does not communicate the right message.',
    body: [
      'We develop and coordinate ad concepts around the audience, offer, funnel stage, and platform context. Creative performance is reviewed as part of the campaign system rather than treated as a separate design task.',
    ],
    bullets: [
      'Headlines and primary copy',
      'Offers and calls to action',
      'Static creative',
      'Short-form video',
      'Product-focused creative',
      'Customer pain points',
      'Benefits and differentiators',
      'Social proof',
      'Different creative angles',
      'Audience-to-message matching',
    ],
    telemetry: { speed: 'Creative', tag: 'Split-Test', score: 'P01' },
  },
  {
    icon: Activity,
    title: 'Conversion Tracking & Attribution',
    summary: 'You cannot optimize what you cannot measure reliably.',
    body: [
      'We establish the conversion events needed to understand what paid traffic actually produces, subject to the available website, analytics, CRM, and platform setup. Tracking setup is reviewed before launch so campaign optimization is based on conversion data instead of clicks alone.',
    ],
    bullets: [
      'Website leads',
      'Form submissions',
      'Calls',
      'Purchases',
      'Add-to-cart actions',
      'Checkout events',
      'Sign-ups',
      'Bookings',
      'Key engagement events',
      'Platform and analytics reporting',
      'Offline or CRM-based conversion feedback where supported',
    ],
    telemetry: { speed: 'Tracking', tag: 'CAPI', score: 'P01' },
  },
  {
    icon: Layout,
    title: 'Landing Page & Conversion Optimization',
    summary: 'The ad is only one part of the conversion path.',
    body: [
      'A relevant click can still fail because of a slow page, weak offer, poor message alignment, confusing navigation, weak trust signals, or unnecessary friction during conversion. We review the entire relationship from Ad to Landing Page to Offer to Checkout. When needed, our in-house design and development capabilities support the post-click experience.',
    ],
    bullets: [
      'Ad-to-page message alignment',
      'Landing page structure',
      'Offer presentation',
      'Call-to-action placement',
      'Lead form friction',
      'Mobile experience',
      'Ecommerce conversion flow',
      'Trust and credibility elements',
      'Page speed and technical barriers',
    ],
    telemetry: { speed: 'CRO Flow', tag: 'Friction', score: 'P02' },
  },
  {
    icon: RefreshCw,
    title: 'Remarketing & Retargeting',
    summary: 'Not every visitor is ready to convert on the first visit.',
    body: [
      'Remarketing helps reconnect with people who have already interacted with your website, products, ads, or other relevant touchpoints. The message changes according to what the user already knows—someone who only viewed a page receives a different message from someone who added a product to their cart.',
    ],
    bullets: [
      'Website visitors',
      'Product viewers',
      'Cart or checkout visitors',
      'Previous leads',
      'Previous customers',
      'Engaged social audiences',
      'High-intent site visitors',
    ],
    telemetry: { speed: 'Audiences', tag: 'Retention', score: 'P02' },
  },
  {
    icon: BarChart3,
    title: 'Performance Reporting & Optimization',
    summary: 'Reporting should lead to decisions, not simply display numbers.',
    body: [
      'We monitor the metrics that matter for the campaign objective and use performance data to determine what should be changed next. The goal is to explain what happened, why it happened, and what should happen next.',
    ],
    bullets: [
      'Spend',
      'Impressions',
      'Clicks',
      'CTR',
      'CPC',
      'Leads',
      'Cost per lead',
      'Purchases',
      'Conversion rate',
      'Cost per acquisition',
      'Revenue',
      'Return on ad spend',
      'Campaign and audience performance',
    ],
    telemetry: { speed: 'Reporting', tag: 'Decisions', score: 'P01' },
  },
]

const researchAreas = [
  {
    icon: Target,
    title: 'Ad → Landing Page Alignment',
    body: 'The message that earns the click should be the message the page continues. We review whether the landing page delivers the promise the ad made and gives the visitor a clear next step.',
  },
  {
    icon: ShieldCheck,
    title: 'Offer, Friction & Trust Review',
    body: 'A relevant click can still fail because of a weak offer, too much form friction, unclear pricing, missing trust signals, or a conversion path that does not match the customer’s readiness.',
  },
]

export default function Offerings() {
  return (
    <section id="offerings" className="scroll-mt-20 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            What Paid Advertising Services Include.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Paid advertising involves much more than creating ads and pressing launch. We manage the strategy, campaign structure, creative coordination, tracking, landing-page alignment, optimization, and reporting required to turn media spend into measurable business results.
          </p>
        </div>

        {/* 8-Part Blueprint Matrix (Modality B) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon + Monospace Index */}
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Pillar 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-200">
                    {item.summary}
                  </p>

                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300">
                    {item.body.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Footer Telemetry (Anti-Breakdown whitespace-nowrap) */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400" />
                      <span>{item.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600" />
                      <span>{item.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* The Post-Click Experience Subsection */}
        <div className="mt-20 pt-16 border-t border-white/[0.08]">
          <div className="mb-10 max-w-3xl space-y-3">
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              Where Clicks Become Conversions.
            </h3>
            <p className="text-base text-zinc-300">
              Paid advertising does not end when someone clicks. The quality of the landing page, offer, and conversion path determines whether the click produces business value.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {researchAreas.map((area, index) => {
              const Icon = area.icon
              return (
                <div
                  key={index}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                        Focus 0{index + 1}
                      </span>
                    </div>
                    <h4 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                      {area.title}
                    </h4>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {area.body}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
