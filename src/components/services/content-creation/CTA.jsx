import PosterButton from '@/components/home/PosterButton'

const howItWorksSteps = [
  {
    num: '01',
    title: 'Book a Free Consultation',
    desc: 'Tell us about your business, content requirements, and goals.',
  },
  {
    num: '02',
    title: 'Review Relevant Work',
    desc: 'We show you portfolio examples related to your required format or industry where available.',
  },
  {
    num: '03',
    title: 'Receive a Custom Production Plan',
    desc: 'We outline the recommended formats, scope, timeline, and estimated investment.',
  },
  {
    num: '04',
    title: 'Approve the Scope',
    desc: 'Production begins after the agreed plan and requirements are approved.',
  },
  {
    num: '05',
    title: 'Create & Review',
    desc: 'Our team produces the agreed assets and incorporates the included review process.',
  },
  {
    num: '06',
    title: 'Receive Your Final Content',
    desc: 'Approved assets are delivered in the agreed formats, ready for your marketing channels.',
  },
]

export default function CTA() {
  return (
    <section
      id="cta"
      className="scroll-mt-24 bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-10 md:p-14">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Start Your Content Creation Project
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              You do not need to know exactly what production package you need before contacting us. Tell us what you are trying to create, where you plan to use it, and what your business needs to achieve. We can review the requirements, show you relevant work, and recommend a practical production approach.
            </p>
          </div>

          {/* 6-Step How It Works Onboarding Matrix */}
          <div className="mt-10">
            <h3 className="font-heading text-lg font-medium text-white sm:text-xl">
              How It Works
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {howItWorksSteps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    {step.num}
                  </span>
                  <h4 className="mt-2 font-heading text-base font-medium text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PosterButton href="/projects" variant="outline" className="h-[52px]">
              See Our Portfolio
            </PosterButton>
            <PosterButton href="/contact" variant="primary" className="h-[52px]">
              Get a Free Production Consultation
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
