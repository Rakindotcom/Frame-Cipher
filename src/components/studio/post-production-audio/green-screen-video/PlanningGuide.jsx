'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What Green Screen Production Covers',
    body: [
      'Green screen production is a lit stage, a directed shoot and a keyed composite in one booking: we light the chroma wall evenly, frame and record presenters with live key preview, then replace the green with virtual sets, slides or 3D environments: colour-matched so subjects sit inside the background instead of floating on it.',
      'That matters because compositing quality is decided on the shoot day, not in post. Even light, correct wall distance and spill control at capture are what make edges crisp. We check all three before the first take, which is why our keys rarely need rescue work.',
    ],
  },
  {
    title: 'Lighting, Keying and Wardrobe Notes',
    body: [
      'The seamless green wall is lit by a calibrated overhead softbox grid tuned for zero hot spots and even falloff, with dedicated rim and backlight on subjects to cancel green reflections on hair and shoulders. A hardware keyer shows the live composite on floor monitors while you record.',
      'Avoid green clothing, reflective jewellery, shiny silk and thin green-tinted glasses. Bring wardrobe options; we check each outfit against spill risk on the monitors. Send slides, logos and background references before the session so sets are built before you arrive.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Chroma Session: you need clean keyable footage fast: walk in, present to teleprompter, leave with flat-profile 4K the same day and composite elsewhere or with us later.',
      'Virtual Half-Day: presentations needing finished backgrounds: newsroom, classroom or brand sets with slides, lower thirds and chapter graphics composited in-house.',
      'VFX Production Day: effects-heavy work: multi-subject keys, moving cameras, 3D environments, tracking and rotoscoping for difficult edges.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Uneven rental stages: many rooms call a painted wall a green screen. Our pre-lit grid and separation depth exist precisely to avoid the spill and ragged edges those rooms produce.',
      'Load-shedding: building generator plus IPS backup keeps the lighting grid, cameras and keyer running without flicker or dropped takes.',
      'Access: the studio is at Matikata ECB Chattar, reachable from Mirpur DOHS, Banani and Airport Road, with parking beside Eurasia Building.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Raw keyable footage hands over the same day. Finished composites deliver in 5 to 7 working days on standard tiers. Review runs through a timestamped cloud link with 2 structured revision rounds on full scopes, followed by final colour matching and multi-ratio masters.',
      'Express 48 to 72 hour compositing is available at a 30% priority fee. Masters and transparent ProRes files are archived for 60 days with free re-exports to new aspect ratios. Confirm backgrounds, slides and graphics at the brief stage, because new sets after delivery mean re-compositing.',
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
          How chroma production works, what to wear and send, which tier fits, and what happens after delivery.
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
