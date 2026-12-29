'use client'

import {
  Check,
  Users,
  ShoppingBag,
  Cpu,
  Briefcase,
  Rocket,
  Newspaper,
} from 'lucide-react'

const goals = [
  {
    num: '01',
    icon: Users,
    title: 'Lead Generation & Nurture',
    description:
      'For businesses that need to turn new subscribers into informed prospects.',
    lead: 'Email can support:',
    items: [
      'Lead-magnet follow-up',
      'Educational sequences',
      'Service awareness',
      'Consideration-stage messaging',
      'Consultation CTAs',
      'Long B2B buying journeys',
    ],
  },
  {
    num: '02',
    icon: ShoppingBag,
    title: 'Ecommerce & Customer Retention',
    description:
      'For ecommerce brands that need communication beyond individual promotions.',
    lead: 'We can develop copy for:',
    items: [
      'Abandoned carts',
      'Post-purchase communication',
      'Product education',
      'Cross-sells',
      'Upsells',
      'Promotions',
      'Win-back campaigns',
    ],
  },
  {
    num: '03',
    icon: Cpu,
    title: 'SaaS & Product Onboarding',
    description:
      'Software products often require users to understand value before they become active customers.',
    lead: 'Email copy can support:',
    items: [
      'Welcome',
      'Product onboarding',
      'Feature education',
      'Activation',
      'Trial nurture',
      'Upgrade messaging',
      'Re-engagement',
    ],
  },
  {
    num: '04',
    icon: Briefcase,
    title: 'B2B Sales Cycles',
    description:
      'B2B decisions can involve multiple stakeholders and longer consideration periods.',
    lead: 'We can write:',
    items: [
      'Lead nurture emails',
      'Post-demo follow-ups',
      'Post-call emails',
      'Educational sequences',
      'Proposal follow-ups',
      'Sales enablement emails',
      'Re-engagement campaigns',
    ],
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Product Launches & Promotions',
    description:
      'Launch campaigns can build awareness before an offer becomes available and provide clear communication while the campaign is active.',
    lead: 'Depending on the project, this may include:',
    items: [
      'Announcement emails',
      'Pre-launch emails',
      'Early-access emails',
      'Launch emails',
      'Offer emails',
      'Deadline messaging',
      'Follow-up emails',
    ],
  },
  {
    num: '06',
    icon: Newspaper,
    title: 'Content & Newsletter Programs',
    description:
      'For businesses that want consistent communication without making every email promotional.',
    lead: 'We can develop recurring content around:',
    items: [
      'Education',
      'Industry insights',
      'Company updates',
      'New content',
      'Product news',
      'Useful resources',
      'Customer stories',
    ],
  },
]

export default function BusinessGoals() {
  return (
    <section
      id="business-goals"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Email Copywriting for Different Business Goals
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => {
            const Icon = goal.icon
            return (
              <div
                key={goal.num}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <Icon className="h-7 w-7 text-purple-600 shrink-0" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {goal.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                    {goal.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400 mb-5">
                    {goal.description}
                  </p>

                  <div className="mt-auto border-t border-white/[0.06] pt-5">
                    <p className="text-xs font-medium text-zinc-300 mb-3">
                      {goal.lead}
                    </p>
                    <ul className="space-y-2.5">
                      {goal.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
