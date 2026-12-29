'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What a Voice Over Session Covers',
    body: [
      'A voice over session is casting, direction, recording and mastering in one booking: we match a Bangla or English voice to your script, direct the performance for tone and pacing, record in an isolated booth, then process the takes into broadcast masters: optionally timed to your locked picture.',
      'That matters because narration carries videos people never watch with full attention. IVR menus, explainers and course lessons all depend on clarity, pronunciation and consistent energy across minutes of audio. We lock tone on sample lines before recording the full script, so retakes stay rare.',
    ],
  },
  {
    title: 'Booth, Talent and Script Notes',
    body: [
      'The vocal booth is acoustically isolated from street horns, fans and room echo, with a studio condenser chain captured at 24-bit 48kHz. The roster covers male and female voices in shuddho Bangla, conversational Bangla, neutral English and British or American accent options.',
      'Send the final script as editable text with pronunciations for brand names, technical terms and mixed Bangla-English phrases marked. For timing to picture, share the locked video with timecodes; we pace the read to hit each visual beat.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Short Read: IVR prompts, short explainers and social VO up to 2 minutes needing a directed session and a levelled broadcast master within 24 to 48 hours.',
      'Commercial VO: TVC and brand-film narration needing performance direction, timing to picture, multilingual options and usage-rights documentation.',
      'Series & Course: documentaries, audiobooks and course modules needing multi-session voice continuity, glossaries, chaptered delivery and a corrections window.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Noise: the isolated booth and close-pattern condenser remove the horns, construction and fan hum that ruin home recordings.',
      'Language mix: scripts that switch between Bangla and English get pronunciation checks line by line, so code-switched reads sound natural, not translated.',
      'Power: building generator plus IPS backup keeps sessions and masters safe through load-shedding.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Short reads deliver in 24 to 48 hours from script confirmation. Commercial VO follows your picture lock schedule, and series narration runs on agreed multi-session calendars. Review is straightforward: check masters against script and picture, then request pickup lines.',
      'Pickup and correction windows are included on full scopes, re-recorded in the same booth setup for seamless matching. Masters are archived for 60 days with free re-exports. Confirm usage rights (broadcast, digital, duration) at the quote stage, because commercial runs price differently from internal use.',
    ],
  },
]

export default function PlanningGuide() {
  return (
    <section id="planning-guide" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Planning Guide"
          title="Quality, Budget and Delivery"
          index="06"
        >
          How VO sessions work, what to send us, which tier fits, and what happens after delivery.
        </SectionIntro>

        <div className="grid gap-6 md:grid-cols-2">
          {guideBlocks.map((block, i) => {
            const Icon = guideIcons[i % guideIcons.length]
            return (
            <article key={i} className={`group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] ${i === 0 ? 'md:col-span-2' : ''}`}>
              <div className="flex items-center justify-between mb-5">
                <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                {block.title}
              </h3>
              {block.body && block.body.map((para, j) => (
                <p key={j} className="mt-4 text-sm font-normal leading-relaxed text-zinc-300">
                  {para}
                </p>
              ))}
              {block.list && (
                <ul className="mt-4 space-y-2.5">
                  {block.list.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm font-normal leading-relaxed text-zinc-300">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
