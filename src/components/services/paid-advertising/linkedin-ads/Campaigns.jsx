'use client'

import React, { useState } from 'react'
import {
  FileText,
  Target,
  MessageSquare,
  Building2,
  RotateCcw,
  Sparkles,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const campaigns = [
  {
    id: 'sponsored-content',
    num: '01',
    title: 'Sponsored Content Campaigns',
    label: 'Reach Professionals in the Feed',
    icon: FileText,
    body: [
      'Sponsored Content places advertising into the LinkedIn feed and can support formats including single-image, video, carousel, document, and other eligible creative types.',
    ],
    listLabel: 'We can use Sponsored Content for:',
    bullets: [
      'B2B demand generation',
      'Industry education',
      'Product or service discovery',
      'Thought leadership',
      'Content promotion',
      'Webinar promotion',
      'Lead generation',
      'Website conversions',
      'Retargeting',
    ],
    metric: 'Feed Engagement / CTR & Conversions',
    tail: 'Cold audiences may need a problem-led or educational message. Warmer audiences may respond better to case studies, proof, demonstrations, or a direct consultation offer. The creative and objective should change with the stage of the buying journey.',
  },
  {
    id: 'lead-gen-forms',
    num: '02',
    title: 'Lead Gen Form Campaigns',
    label: 'Capture Leads Inside LinkedIn',
    icon: Target,
    body: [
      'LinkedIn Lead Gen Forms allow prospects to submit information directly within the LinkedIn experience using pre-filled professional profile data.',
    ],
    listLabel: 'We manage:',
    bullets: [
      'Lead Gen Form strategy',
      'Form field selection',
      'Qualification questions',
      'Offer and CTA alignment',
      'Confirmation experience',
      'Lead routing',
      'CRM integration where supported',
      'Lead-quality measurement',
      'Retargeting after form interaction',
    ],
    metric: 'Form Completion Rate / Cost per Qualified Lead',
    tail: 'LinkedIn recommends keeping forms focused, with three to four fields often providing a better balance between information and completion rate, while custom questions can be used when additional qualification is important. The objective is not to collect the maximum number of form submissions. It is to collect information that helps your sales team identify useful prospects.',
  },
  {
    id: 'sponsored-messaging',
    num: '03',
    title: 'Sponsored Messaging & Conversation Ads',
    label: 'Reach Professionals in Their Inbox',
    icon: MessageSquare,
    body: [
      'LinkedIn offers advertising formats that can reach professionals through its messaging environment, including Message Ads and Conversation Ads.',
    ],
    listLabel: 'These formats can support:',
    bullets: [
      'Consultation offers',
      'Event registration',
      'Content promotion',
      'Product education',
      'Lead qualification',
      'Sales conversations',
      'Follow-up campaigns',
      'Retargeting',
    ],
    metric: 'Open Rate / Message Response Velocity',
    tail: 'Conversation Ads can provide multiple calls to action and connect prospects with Lead Gen Forms, landing pages, or other relevant destinations. Messaging needs to provide a useful reason to engage. We avoid turning professional inboxes into generic promotional blasts.',
  },
  {
    id: 'abm',
    num: '04',
    title: 'Account-Based Marketing Campaigns',
    label: 'Target Defined Companies',
    icon: Building2,
    body: [
      'For businesses selling high-value products or services to a defined set of companies, LinkedIn can support account-based marketing around named target accounts.',
    ],
    listLabel: 'We can structure campaigns around:',
    bullets: [
      'Target company lists',
      'Industry',
      'Company size',
      'Job function',
      'Seniority',
      'Geography',
      'Target-account priority',
      'Existing customers',
      'Prospect accounts',
      'Multiple buying-committee roles',
    ],
    metric: 'Target Account Penetration / Committee Reach',
    tail: 'This allows campaigns to reach several stakeholders inside a target organization rather than relying on one job title. We can also coordinate account-based advertising with sales outreach and CRM feedback where the client’s sales infrastructure supports it.',
  },
  {
    id: 'retargeting',
    num: '05',
    title: 'Retargeting & Website Audiences',
    label: 'Reconnect with Engaged Professionals',
    icon: RotateCcw,
    body: [
      'B2B prospects rarely make a high-value decision after one interaction.',
    ],
    listLabel: 'Retargeting can reconnect with people who have:',
    bullets: [
      'Visited key website pages',
      'Viewed high-value content',
      'Engaged with LinkedIn campaigns',
      'Interacted with Lead Gen Forms',
      'Visited product or service pages',
      'Shown other eligible engagement signals',
    ],
    metric: 'Pipeline Progression / Opportunity Velocity',
    tail: 'The message can then progress from education to proof, consultation, demo, or another relevant conversion.',
  },
  {
    id: 'formats',
    num: '06',
    title: 'Document, Video, Carousel & Thought Leader Ads',
    label: 'Match Format to Buying Stage',
    icon: Sparkles,
    body: [
      'Different formats can support different stages of a B2B buying journey.',
    ],
    listLabel: 'We can use:',
    bullets: [
      'Document Ads for reports, guides, research, case studies, and presentations',
      'Video Ads for demonstrations and education',
      'Carousel Ads for multiple products, benefits, or use cases',
      'Thought Leader Ads for executive or expert content',
      'Single-image ads for focused offers and messages',
    ],
    metric: 'Dwell Time / Asset Consumption & Authority',
    tail: 'LinkedIn Document Ads can promote content such as ebooks, case studies, white papers, presentations, and infographics, with support for lead-generation, website-visit, website-conversion, engagement, and awareness objectives. Thought Leader Ads allow approved LinkedIn member content to be promoted through Campaign Manager, making them useful for amplifying credible founder, executive, or subject-matter content.',
  },
]

export default function Campaigns() {
  const [activeTab, setActiveTab] = useState(0)
  const current = campaigns[activeTab]
  const Icon = current.icon

  return (
    <section id="campaigns" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            LinkedIn Ads Campaigns We Manage.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We select objectives, formats, audiences, and conversion paths based on your sales process rather than treating every LinkedIn campaign as a standard feed-ad setup.
          </p>
        </div>

        {/* Single-Row Segmented Pill Selector Bar (Never Wraps) */}
        <div
          role="tablist"
          aria-label="LinkedIn Ads Campaign Types"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {campaigns.map((camp, index) => {
            const TabIcon = camp.icon
            const isActive = activeTab === index
            return (
              <button
                key={camp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(index)}
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer select-none ${
                  isActive
                    ? 'border-purple-600/70 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#18181B] hover:text-white'
                }`}
              >
                <TabIcon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">{camp.num}</span>
                <span>{camp.title}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage (Zero Nested Box-in-Box) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Card: Narrative & Context (6 cols) */}
          <div className="lg:col-span-6 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <Icon
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  {current.num} / 0{campaigns.length} · {current.label}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {current.title}
              </h3>

              <div className="space-y-4 text-base font-normal leading-relaxed text-zinc-300">
                {current.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p className="text-sm sm:text-base text-zinc-400">
                  {current.tail}
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Capabilities Checklist & CTA (6 cols) */}
          <div className="lg:col-span-6 group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                <h4 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  {current.listLabel}
                </h4>
                <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                  {current.bullets.length} Capabilities
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {current.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-end border-t border-white/[0.08] pt-5">
              <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                Consult With Our B2B Team &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
