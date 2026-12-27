'use client'

import React from 'react'
import {
  MessageSquare,
  Star,
  AlertTriangle,
  ShieldAlert,
  Ear,
  Users,
  HeartHandshake,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    icon: MessageSquare,
    title: 'Comment & Message Management',
    intro:
      'We monitor and respond to customer interactions across the social platforms included in your scope.',
    listLabel: 'What We Do:',
    bullets: [
      'Comment monitoring and response',
      'Direct message management',
      'Customer inquiry response',
      'Frequently asked question handling',
      'Response tone and brand voice consistency',
      'Response status tracking',
      'Identification of conversations requiring escalation',
      'Platform-specific response management',
    ],
    closing:
      'We can follow approved response guidelines while adapting each reply to the actual question or situation.',
  },
  {
    icon: Star,
    title: 'Review Monitoring & Response',
    intro:
      'Public reviews can influence how prospective customers perceive your business. We help monitor relevant review channels and respond professionally to customer feedback.',
    listLabel: 'What We Do:',
    bullets: [
      'Google Business Profile review monitoring',
      'Relevant social platform review monitoring',
      'Positive review responses',
      'Professional responses to negative feedback',
      'Review escalation for serious complaints',
      'Identification of recurring customer concerns',
      'Review response reporting',
    ],
    closing:
      "Legitimate negative feedback should not simply be removed because it is unfavorable. Where a review violates the applicable platform's policies, we can help identify and flag it through the appropriate process.",
    ctaLabel: 'Discuss Review Management',
  },
  {
    icon: AlertTriangle,
    title: 'Customer Service Escalation',
    intro:
      'Community managers should know when they can answer something themselves and when the issue belongs with your internal team. We create an escalation process for situations that require additional authority, information, or access.',
    listLabel: 'Examples include:',
    bullets: [
      'Order or delivery problems',
      'Refund or payment issues',
      'Account-specific problems',
      'Technical issues',
      'Complaints requiring investigation',
      'Sensitive customer situations',
      'Legal or compliance-related concerns',
      'High-risk reputation issues',
    ],
    closing:
      'Instead of guessing, we route the issue to the appropriate person. Where your team provides the resolution, we can also track the escalation so important issues do not disappear after handoff.',
  },
  {
    icon: ShieldAlert,
    title: 'Moderation & Brand Safety',
    intro:
      'A healthy community needs clear moderation standards. We help keep your comment and community spaces useful without treating legitimate criticism as something that should automatically be removed.',
    listLabel: 'What We Do:',
    bullets: [
      'Spam and bot-comment monitoring',
      'Inappropriate content moderation',
      'Repeated promotional comment management',
      'Suspicious or abusive interaction monitoring',
      'Community guideline enforcement',
      'Blocked-word and moderation-rule coordination where supported',
      'Escalation of serious or threatening situations',
    ],
    closing:
      'Moderation standards are based on your brand guidelines and the rules of each platform.',
  },
  {
    icon: Ear,
    title: 'Social Listening & Sentiment Monitoring',
    intro:
      'Not every important conversation happens directly on your page. We monitor relevant community activity within the agreed scope to identify recurring themes, customer concerns, questions, and changes in audience sentiment.',
    listLabel: 'What We Look For:',
    bullets: [
      'Frequently asked customer questions',
      'Repeated complaints',
      'Product or service concerns',
      'Positive customer feedback',
      'Emerging conversation themes',
      'Brand mentions where monitoring access is available',
      'Potential reputation issues',
      'Content topics suggested by audience feedback',
    ],
    closing:
      'These insights can feed back into your content strategy, customer experience, and marketing decisions.',
  },
  {
    icon: Users,
    title: 'Proactive Community Engagement',
    intro:
      'Community management should not always wait for someone to comment first. Where included in your scope, we can participate in relevant conversations and encourage meaningful interaction around your brand.',
    listLabel: 'This can include:',
    bullets: [
      'Responding to audience questions',
      'Starting relevant conversations',
      'Engaging with appropriate customer comments',
      'Supporting campaign discussions',
      'Encouraging useful audience participation',
      'Highlighting relevant community contributions',
    ],
    closing: 'The objective is meaningful interaction, not artificial engagement.',
  },
  {
    icon: HeartHandshake,
    title: 'User-Generated Content & Community Advocacy',
    intro:
      'Your customers can become an important source of authentic brand content. We can help identify relevant customer contributions and coordinate appropriate engagement around them.',
    listLabel: 'What We Can Support:',
    bullets: [
      'Identifying useful customer-generated content',
      'Encouraging customers to share experiences',
      'Coordinating approved repost opportunities',
      'Recognizing highly engaged customers',
      'Identifying potential brand advocates',
      'Supporting community-driven campaigns',
    ],
    closing:
      'Any reposting, usage rights, permissions, or incentives should follow your approval process and applicable platform rules.',
  },
  {
    icon: BarChart3,
    title: 'Community Reporting & Insights',
    intro:
      'Community activity should produce more than a list of replies. Our reporting can help you understand what your audience is asking, what issues are recurring, and how consistently your community is being managed.',
    listLabel: 'Depending on your scope and available platform data, reporting can include:',
    bullets: [
      'Response volume',
      'Response time',
      'Comment and message trends',
      'Review activity',
      'Common customer questions',
      'Escalated issues',
      'Sentiment or feedback themes',
      'Community engagement patterns',
      'Notable customer feedback',
      'Recommendations for future content or response workflows',
    ],
    closing:
      'Where website, lead, or conversion tracking is available, relevant downstream actions can also be reviewed.',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Community Management Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our community management service combines reactive response, proactive engagement, moderation, monitoring, and reporting.
          </p>
        </div>

        {/* Modality B Capability Grid */}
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
                      variant="outline"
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
