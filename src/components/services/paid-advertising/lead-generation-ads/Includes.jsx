'use client'

import React, { useState } from 'react'
import {
  Compass,
  Layout,
  Filter,
  Sparkles,
  Database,
  TrendingUp,
  Sliders,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const services = [
  {
    id: 'strategy',
    icon: Compass,
    shortName: 'Platform Strategy',
    name: 'Platform & Campaign Strategy',
    subtitle: 'Buyer Intent & Channel Architecture',
    desc: 'We start with your buyer personas, deal size, sales cycle, and margins before selecting channels. We align Google, Meta, and LinkedIn into a coherent acquisition funnel rather than running disjointed campaigns.',
    deliverables: [
      'Multi-channel allocation based on commercial buyer intent',
      'Target account & firmographic criteria definition',
      'Commercial keyword research and search query isolation',
      'Geographic targeting and local exclusion parameters',
      'Competitor ad positioning and offer gap analysis',
      'Budget pacing and initial customer acquisition cost (CAC) modeling',
      'End-to-end multi-touch measurement blueprint',
    ],
    technicalNote:
      'We never force a single platform default. Channel selection is guided by where your buyers actively search, compare, and make financial decisions.',
  },
  {
    id: 'destination',
    icon: Layout,
    shortName: 'Lead Destinations',
    name: 'Lead Destination & Form Strategy',
    subtitle: 'Friction-Calibrated Conversion Paths',
    desc: 'Choosing the right capture point determines both submission volume and lead readiness. We deploy website landing pages, native in-app forms, click-to-WhatsApp funnels, and calendar booking flows.',
    deliverables: [
      'Native in-app Lead Gen Form setup (LinkedIn & Meta)',
      'High-converting mobile landing page UX alignment',
      'Direct Click-to-WhatsApp and Messenger commerce flows',
      'Direct calendar booking funnels (Calendly, HubSpot Meetings)',
      'Call-only ad campaigns for immediate phone inquiries',
      'Form placement and responsive touchpoint testing',
      'Post-submission thank-you page next-step instructions',
    ],
    technicalNote:
      'Native in-app forms reduce friction for mobile discovery, while dedicated landing pages are superior when complex technical requirements must be collected.',
  },
  {
    id: 'form-qualification',
    icon: Filter,
    shortName: 'Qualification',
    name: 'Form & Qualification Design',
    subtitle: 'Filtering Noise Before It Hits Sales',
    desc: 'Balancing form completion rates with lead qualification. We engineer strategic drop-downs, budget selectors, and custom questions that filter out low-intent contacts without tanking conversion rates.',
    deliverables: [
      'Custom qualification question design (budget, timeline, role)',
      'Required vs. optional field strategic balance',
      'Pre-filled profile field configuration on LinkedIn and Meta',
      'Progressive qualification logic across follow-up touchpoints',
      'Spam suppression, honeypot fields, and phone number validation',
      'Clear expectation-setting copy regarding follow-up timing',
      'A/B testing of form question order and micro-copy',
    ],
    technicalNote:
      'Adding just 1 to 2 targeted qualification questions can eliminate up to 70% of low-quality spam submissions while preserving high-intent buyers.',
  },
  {
    id: 'offer-creative',
    icon: Sparkles,
    shortName: 'Offer & Creative',
    name: 'Offer & Creative Strategy',
    subtitle: 'High-Utility Value Propositions',
    desc: 'The offer dictates who responds. We design and test consultation offers, quote calculators, live product demos, and executive audits that attract qualified decision-makers rather than freebie seekers.',
    deliverables: [
      'High-intent commercial offer ideation (demos, audits, quotes)',
      'Direct-response ad copywriting focused on tangible client ROI',
      'Scroll-stopping visual assets (static, carousel, and video)',
      'Social proof, client testimonials, and industry badges integration',
      'Value proposition testing contrasting your service against competitors',
      'Hook testing addressing specific executive pain points',
      'Continuous creative refresh cycles to prevent ad fatigue',
    ],
    technicalNote:
      'We test offers for downstream sales readiness, not simply raw submission volume. An offer that generates 50 qualified leads beats one that generates 300 tire-kickers.',
  },
  {
    id: 'crm-routing',
    icon: Database,
    shortName: 'CRM Routing',
    name: 'CRM Integration & Instant Routing',
    subtitle: 'Sub-Minute Lead Delivery to Sales Reps',
    desc: 'A lead loses 80% of its value if left sitting in an inbox. We configure real-time webhooks, direct API syncs, and automated routing into your CRM within seconds of form submission.',
    deliverables: [
      'Direct CRM integration (HubSpot, Salesforce, Zoho, LeadSquared)',
      'Real-time automated lead routing and sales rep assignment',
      'Instant SMS, Slack, and email notifications for sales teams',
      'Full UTM parameter and ad creative source tracking mapping',
      'Lead status lifecycle mapping (New → Contacted → MQL → SQL)',
      'De-duplication rules preventing overwritten contact records',
      'Custom field mapping ensuring form answers sync cleanly',
    ],
    technicalNote:
      'Connecting ad forms directly to your sales reps via instant Slack or SMS alerts ensures follow-up occurs within the vital 5-minute decision window.',
  },
  {
    id: 'offline-feedback',
    icon: TrendingUp,
    shortName: 'Offline Feedback',
    name: 'Offline Conversion & CRM Feedback',
    subtitle: 'Feeding Sales Reality Back to Ad Algorithms',
    desc: 'Connecting downstream sales milestones back into Google Ads (Enhanced Conversions for Leads / Data Manager) and Meta CAPI so smart bidding optimizes for revenue, not just form fills.',
    deliverables: [
      'Google Enhanced Conversions for Leads implementation',
      'Google Data Manager offline conversion upload workflows',
      'Meta Offline Conversions API integration',
      'Downstream milestone tracking (MQL → SQL → Opportunity → Closed Won)',
      'Value-based bidding calibration tied to actual deal revenue',
      'Hashed first-party data matching compliance (GCLID / email)',
      'Lead-to-opportunity conversion rate cohort analysis',
    ],
    technicalNote:
      'Feeding offline sales data back to Google and Meta trains their machine learning algorithms to seek out profiles identical to your actual paying clients.',
  },
  {
    id: 'testing',
    icon: Sliders,
    shortName: 'Campaign Testing',
    name: 'Creative & Campaign Testing',
    subtitle: 'Continuous Pipeline Iteration',
    desc: 'We execute systematic testing across ad headlines, audience segments, qualification questions, landing page layouts, and lead hooks to systematically lower your Cost Per Qualified Lead (CPQL).',
    deliverables: [
      'A/B testing of ad messaging, pain points, and hooks',
      'Audience segmentation tests (firmographics vs. job titles vs. lookalikes)',
      'Lead destination tests (native forms vs. dedicated landing pages)',
      'Form field friction testing (short forms vs. qualified forms)',
      'Call-to-action (CTA) variation testing (Book Demo vs. Get Quote)',
      'Weekly winner scaling and underperforming variation pruning',
      'Transparent testing logs with statistical significance tracking',
    ],
    technicalNote:
      'We evaluate test winners based on Cost Per Qualified Opportunity and pipeline velocity rather than superficial click-through rates.',
  },
  {
    id: 'reporting',
    icon: BarChart3,
    shortName: 'Sales Reporting',
    name: 'Sales-Aligned Reporting & Analytics',
    subtitle: 'Full-Funnel Pipeline Visibility',
    desc: 'Transparent executive reporting that connects ad spend directly to Cost Per Qualified Lead (CPQL), sales pipeline generated, customer acquisition cost (CAC), and closed revenue.',
    deliverables: [
      'Cost Per Qualified Lead (CPQL) and Cost Per Opportunity tracking',
      'Lead-to-customer conversion rate comparison by channel and ad set',
      'Customer Acquisition Cost (CAC) and customer lifetime value (LTV) context',
      'Sales rep feedback integration identifying lead quality patterns',
      'Channel attribution modeling (first-touch vs. multi-touch)',
      'Bi-weekly executive pipeline review calls',
      'Actionable recommendations based on closed deal data',
    ],
    technicalNote:
      'Our reports speak the language of your executive team: pipeline value, sales velocity, and closed-won revenue rather than disconnected ad metrics.',
  },
]

export default function Includes() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const activeIndex = services.findIndex((s) => s.id === activeTab)
  const currentService = services[activeIndex] || services[0]
  const ActiveIcon = currentService.icon

  return (
    <section id="services" className="scroll-mt-20 relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Lead Generation Ads Services.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Everything required to build, manage, and optimize an end-to-end lead acquisition engine that connects paid advertising to qualified sales pipeline and revenue.
          </p>
        </div>

        {/* Single-Row Segmented Pill Tabs */}
        <div
          role="tablist"
          aria-label="Lead generation ads services"
          className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none pb-1"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            const isActive = service.id === activeTab
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(service.id)}
                className={`inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full border px-3.5 xl:px-4 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'border-purple-600/60 bg-[#18181B] text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:bg-[#18181B] hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{service.shortName}</span>
              </button>
            )
          })}
        </div>

        {/* Peer 2-Column Modality B Stage */}
        <div
          role="tabpanel"
          className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:p-10 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Service Overview */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <ActiveIcon
                    className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-medium leading-tight text-white">
                  {currentService.name}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  {currentService.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                  {currentService.desc}
                </p>

                {currentService.technicalNote && (
                  <p className="mt-5 border-l-2 border-purple-600/60 pl-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {currentService.technicalNote}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <PosterButton href="/contact" variant="outline" className="whitespace-nowrap">
                  Discuss {currentService.shortName} &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Deliverables Checklist */}
            <div className="lg:col-span-7 border-t border-white/[0.08] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                What We Do &amp; Deliver:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {currentService.deliverables.map((del) => (
                  <div key={del} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {del}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
