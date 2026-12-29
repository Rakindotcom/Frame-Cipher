'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What Full Podcast Production Covers',
    body: [
      'Full production means one team owns the episode from brief to publish: format definition, talking points, recording, multi-mic audio, 4K capture, editing, colour grading, subtitles and platform-specific exports. At FrameCipher Studio this happens in one building at Matikata ECB Chattar, so the engineer who tracks your audio works in the same place as the editor who cuts it.',
      'That matters because handoffs are where shows lose quality. Audio recorded without an edit plan often needs rescue work later. We agree format, speaker count, branding and deliverables in writing before the session, so recording and editing both serve where the episode will run: Spotify, Apple Podcasts, YouTube or all three.',
    ],
  },
  {
    title: 'Audio-Only or 4K Video Recording',
    body: [
      'An audio-only session removes cameras, lighting design and video edit from the budget. Whether it costs less than video depends on the show, so we itemise both options for you to compare.',
      'Inside the ECB Chattar stage, acoustic isolation, broadcast microphones and backup power are already in place. The 3-camera rig records host, guest and wide master at once, which gives the editor real switching choices instead of a single static frame.',
      'For shows that need both, a video session plus audio mastering covers every platform in one sitting, and we will price it alongside an audio-only booking.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Audio Podcast Session: you need clean broadcast audio for Spotify and Apple Podcasts, with mastered loudness and raw stems for your own editor. It is recording plus mastering, not video.',
      '4K Video Podcast Session: the episode must also work on YouTube. Three 4K angles, lighting and live switching are what separate it from an audio recording.',
      'Full Production Suite: you want record-to-published with edit, grade, subtitles, vertical clips and packaging handled for you.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Noise: the sound-isolated room and close-pattern broadcast microphones keep out horns, construction and traffic.',
      'Power: building generator plus IPS backup keeps recording running through load-shedding and protects your files.',
      'Access: the studio is at Matikata ECB Chattar, reachable from Mirpur DOHS, Banani and Airport Road, with parking beside Eurasia Building.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Audio sessions hand over raw stems the same day with mastered files in 48 hours. Full Production episodes deliver the edited master in 3 to 5 business days. Review runs through a timestamped cloud link with the revision rounds listed in your package.',
      'Express 48-hour delivery is available at a 30% priority fee. Masters are archived for 60 days with free re-exports to new aspect ratios. Plan vertical cutdowns and subtitled versions at the brief stage, because adding them later means re-editing.',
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
          How full podcast production works, when video beats audio-only, which tier fits, and what happens after delivery.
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
