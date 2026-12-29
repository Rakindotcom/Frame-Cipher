import { Clapperboard, Compass, Share2, ArrowRight } from 'lucide-react'
import { AutoLinks } from '../../seo/AutoLinks'
import PosterButton from '@/components/home/PosterButton'

const serviceRoles = [
  {
    icon: Clapperboard,
    num: '01',
    title: 'Content Creation Makes the Asset',
    lead: 'The production stage',
    description:
      'Content creation turns concepts and requirements into actual videos, photographs, graphics, animations, and other creative assets.',
    highlighted: true,
  },
  {
    icon: Compass,
    num: '02',
    title: 'Content Strategy Decides What Should Be Made',
    lead: 'The planning layer',
    description:
      'Content strategy determines what content should be created, who it is for, what role it plays, how it fits into the buyer journey, and how priorities should be set. Our Content Strategy Service can work alongside production when a business needs strategic planning first.',
    highlighted: false,
  },
  {
    icon: Share2,
    num: '03',
    title: 'Social Media Management Publishes & Manages It',
    lead: 'Ongoing channel operations',
    description:
      'Social media management covers ongoing publishing, scheduling, community management, platform activity, and account-management responsibilities. Content can be produced by Framecipher or supplied by your business.',
    highlighted: false,
  },
]

const workflowSteps = [
  { step: '01', title: 'Strategy', note: 'Audience & goals' },
  { step: '02', title: 'Content Plan', note: 'Priorities & calendar' },
  { step: '03', title: 'Production', note: 'Content creation' },
  { step: '04', title: 'Publishing', note: 'Channel distribution' },
  { step: '05', title: 'Performance Review', note: 'Data & iteration' },
]

export default function ContentVsStrategy() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Content Creation vs. Content Strategy vs. Social Media Management
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            These services work together, but they solve different problems.
          </p>
        </div>

        {/* 3 Distinct Roles */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {serviceRoles.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className={`group relative overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  item.highlighted
                    ? 'border-purple-600/50 bg-[#121214] hover:bg-[#18181B]'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">{item.lead}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  <AutoLinks
                    currentPath="/services/content-creation"
                    allowed={[
                      '/services/content-writing/content-strategy',
                      '/services/social-media-management/community-management',
                    ]}
                  >
                    {item.description}
                  </AutoLinks>
                </p>
              </div>
            )
          })}
        </div>

        {/* Integrated Workflow */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10">
          <div className="max-w-3xl">
            <h3 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
              How the Services Work Together
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              You can use only the stage you need, or combine multiple services when you want one coordinated workflow.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {workflowSteps.map((wf, idx) => (
              <div
                key={wf.step}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#18181B] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    {wf.step}
                  </span>
                  {idx < workflowSteps.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-600 lg:block" />
                  )}
                </div>
                <div className="mt-3">
                  <h4 className="font-heading text-base font-medium text-white">{wf.title}</h4>
                  <p className="mt-1 text-xs text-zinc-400">{wf.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
              Already have a content strategy? We produce against your brief. Need planning first? Our strategy team can map your roadmap before shoots begin.
            </p>
            <PosterButton href="/contact" variant="primary" className="shrink-0">
              Build Your Content Production Plan
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
