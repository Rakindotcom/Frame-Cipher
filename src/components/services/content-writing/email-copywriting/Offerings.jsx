'use client'

import React from 'react'
import {
  Sparkles,
  UserPlus,
  GitBranch,
  Rocket,
  Newspaper,
  ShoppingCart,
  RefreshCw,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    title: 'Subject Line & Preview Text Strategy',
    icon: Sparkles,
    intro: ['The subject line and preview text create the first impression in the inbox.'],
    listHeading: 'We develop:',
    items: [
      'Subject line options',
      'Preview text',
      'Sender-message alignment',
      'Curiosity and relevance angles',
      'Benefit-led subject lines',
      'Offer-led subject lines',
      'Testing variants where appropriate',
    ],
    closing: 'We do not use misleading subject lines simply to generate an opening. The subject should create a reason to open that the email itself can support. Where testing is available, we can provide subject-line variants for your email platform to test against actual audience data.',
  },
  {
    title: 'Welcome & Onboarding Sequences',
    icon: UserPlus,
    intro: ['The first emails after signup or purchase establish expectations for the relationship.'],
    listHeading: 'We can write:',
    items: [
      'Welcome emails',
      'Lead-magnet delivery sequences',
      'Subscriber onboarding',
      'Customer onboarding',
      'Product education',
      'First-value emails',
      'Expectation-setting emails',
      'Early engagement prompts',
    ],
    closing: 'The sequence can introduce the brand, establish context, provide useful value, and guide the subscriber toward the appropriate next step.',
  },
  {
    title: 'Lead Nurture & Lifecycle Campaigns',
    icon: GitBranch,
    intro: ['Not every subscriber is ready to buy immediately. Nurture sequences can help move prospects through different stages of awareness and consideration.'],
    listHeading: 'We can develop:',
    items: [
      'Lead nurture sequences',
      'Educational email sequences',
      'Consideration-stage emails',
      'Free-trial nurture',
      'Post-demo follow-up',
      'Post-call nurture',
      'Lifecycle messaging',
      'Segment-specific email copy',
    ],
    closing: 'The messaging changes according to where the recipient is in the relationship with the business.',
  },
  {
    title: 'Sales & Launch Campaigns',
    icon: Rocket,
    intro: ['When there is a specific offer to communicate, the sequence needs to build toward a clear action.'],
    listHeading: 'We can write:',
    items: [
      'Product launch emails',
      'Service launch campaigns',
      'Sales sequences',
      'Promotional campaigns',
      'Early-access emails',
      'Announcement emails',
      'Offer emails',
      'Deadline emails based on genuine deadlines',
    ],
    closing: 'Each email has a defined role within the campaign rather than repeating the same sales message.',
  },
  {
    title: 'Newsletter & Content Emails',
    icon: Newspaper,
    intro: ['Regular newsletters can keep your audience informed without turning every send into a sales pitch.'],
    listHeading: 'We can write:',
    items: [
      'Weekly newsletters',
      'Monthly newsletters',
      'Educational emails',
      'Industry updates',
      'Content promotion emails',
      'Curated content emails',
      'Company announcements',
      'Product and service updates',
    ],
    closing: 'The format can be adapted to your existing brand voice and publishing cadence.',
  },
  {
    title: 'Ecommerce Lifecycle Emails',
    icon: ShoppingCart,
    intro: ['Ecommerce businesses often need different messages at different points in the customer journey.'],
    listHeading: 'We can write:',
    items: [
      'Abandoned-cart emails',
      'Browse-abandonment copy',
      'Post-purchase emails',
      'Product education',
      'Cross-sell messaging',
      'Upsell messaging',
      'Review-request emails',
      'Customer retention emails',
      'Win-back sequences',
    ],
    closing: "The goal is to match the message to the customer's actual stage rather than send the same promotional email to everyone.",
  },
  {
    title: 'Re-Engagement & Win-Back Campaigns',
    icon: RefreshCw,
    intro: ['Some subscribers stop opening, clicking, or buying. A re-engagement sequence can test whether there is still a useful relationship to rebuild.'],
    listHeading: 'We can write:',
    items: [
      'Re-engagement emails',
      'Win-back sequences',
      'Inactivity campaigns',
      'Preference prompts',
      'Final re-engagement messages',
      'Customer reactivation campaigns',
    ],
    closing: 'The goal is not to chase every inactive subscriber indefinitely. It is to give disengaged contacts a clear, relevant reason to return before they are removed from an active audience.',
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Our Email Copywriting Service Includes
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request an Email Copywriting Quote
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-xs text-zinc-400">
                    {item.listHeading}
                  </p>

                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
