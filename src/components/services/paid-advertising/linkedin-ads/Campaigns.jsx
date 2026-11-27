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
  ChevronRight,
  ArrowRight,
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
    <section id="campaigns" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.98] tracking-[-0.03em] text-white">
            LinkedIn Ads Campaigns We Manage.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We select objectives, formats, audiences, and conversion paths based on your sales process rather than treating every LinkedIn campaign as a standard feed-ad setup.
          </p>
        </div>

        {/* Master Y-Axis Tabbed Layout: Left Sidebar + Right Display Panel */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Vertical Y-Axis Navigation Tabs (4 cols on desktop) */}
          <div className="flex flex-col space-y-2 lg:col-span-4">
            <div className="mb-2 hidden lg:flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <span>Select Campaign Type</span>
              <span>06 Formats</span>
            </div>

            {campaigns.map((camp, index) => {
              const TabIcon = camp.icon
              const isActive = activeTab === index

              return (
                <button
                  key={camp.id}
                  onClick={() => setActiveTab(index)}
                  className={`group relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${isActive
                    ? 'border-purple-600 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#151518] hover:text-white'
                    }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold ${isActive ? 'text-purple-600' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                    >
                      {camp.num}
                    </span>
                    <TabIcon
                      className={`h-4 w-4 shrink-0 transition-colors ${isActive ? 'text-purple-600' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                    />
                    <div className="min-w-0">
                      <div className="truncate font-heading text-sm font-medium leading-tight">
                        {camp.title}
                      </div>
                      <div className="truncate font-mono text-[11px] text-zinc-500">
                        {camp.label}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${isActive ? 'text-purple-600 translate-x-0.5' : 'text-zinc-600 group-hover:text-zinc-400'
                      }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Column: Display Surface Panel (8 cols on desktop) */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-black text-purple-600">
                  <Icon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                    Format 0{activeTab + 1}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {current.title}
                  </h3>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-[#09090B] px-3.5 py-1.5 font-mono text-xs text-zinc-300 flex items-center gap-1.5 self-start sm:self-auto">
                <span className="text-purple-600 font-semibold">Focus:</span>
                <span>{current.metric}</span>
              </div>
            </div>

            <div className="space-y-3 text-base font-normal leading-relaxed text-zinc-300">
              {current.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block">
                {current.listLabel}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#09090B] p-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {current.tail}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/[0.06]">
              <span className="font-mono text-xs text-zinc-400">
                Ready to configure this campaign type for your pipeline?
              </span>
              <PosterButton href="/contact" variant="primary">
                Consult With Our B2B Team &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
