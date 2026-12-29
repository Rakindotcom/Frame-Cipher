'use client'

import {
  Compass,
  GitBranch,
  Inbox,
  UserCheck,
  ShieldCheck,
  Layers,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    num: '01',
    icon: Compass,
    title: 'Strategy Before Writing',
    description:
      'We define the purpose of the email or sequence before drafting individual messages.',
  },
  {
    num: '02',
    icon: GitBranch,
    title: 'We Think in Sequences, Not Single Sends',
    description:
      'Welcome, nurture, launch, and win-back campaigns are structured as connected journeys.',
  },
  {
    num: '03',
    icon: Inbox,
    title: 'Inbox-Aware Writing',
    description:
      'Subject lines, preview text, openings, and message length are considered together rather than treating the subject line as an afterthought.',
  },
  {
    num: '04',
    icon: UserCheck,
    title: 'Buyer-Focused Messaging',
    description:
      'The copy is built around what the recipient needs to understand, believe, or do next.',
  },
  {
    num: '05',
    icon: ShieldCheck,
    title: 'Proof Before Hype',
    description:
      'We work with real customer evidence, product information, and verified claims rather than invented results.',
  },
  {
    num: '06',
    icon: Layers,
    title: 'One In-House Team',
    description:
      'When email copy connects with landing pages, website content, paid campaigns, or broader content strategy, our in-house capabilities can help keep the messaging consistent across the project.',
  },
  {
    num: '07',
    icon: Globe,
    title: 'Bangladesh & International Experience',
    description:
      'We write for businesses in Bangladesh and clients targeting international markets, adapting language, tone, and audience context rather than relying on direct translation.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Why Choose Framecipher
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <Icon className="h-7 w-7 text-purple-600 shrink-0" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
