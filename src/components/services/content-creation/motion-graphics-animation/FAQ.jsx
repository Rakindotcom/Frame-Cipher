'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: "What is motion graphics and animation?",
    answer: "Motion graphics and animation use designed visual elements such as typography, shapes, illustrations, interfaces, characters, or 3D objects with movement, timing, and sound to communicate a message clearly."
  },
  {
    question: "When should I choose animation instead of live-action video?",
    answer: "Animation is useful when the subject is abstract, digital, data-driven, process-based, or difficult to capture physically. Live-action is often better for real people, physical locations, unboxings, and real-world environments. If you are unsure, we help determine the ideal medium during discovery before production begins."
  },
  {
    question: "Do you provide both 2D and 3D animation?",
    answer: "Yes. The appropriate approach depends on the project. 2D is commonly used for explainers, kinetic typography, infographics, and character work. 3D is useful for product visualization, realistic environments, and projects that require volumetric depth or complex camera movement."
  },
  {
    question: "Can you animate our existing logo?",
    answer: "Yes. An existing logo can usually be animated without redesigning it. If the supplied artwork is not in a clean vector format (AI, EPS, SVG), we identify what needs adjustment before production begins."
  },
  {
    question: "Can you create animation for SaaS, apps, and software products?",
    answer: "Yes. We specialize in UI animation, mobile app walkthroughs, feature demonstrations, SaaS onboarding sequences, and product-focused motion graphics."
  },
  {
    question: "Can you create Bangla and English animation content?",
    answer: "Yes. Bangla, English, or bilingual scripting, voice-over, and on-screen typography can be incorporated based on your target audience."
  },
  {
    question: "Can you create different versions for social media?",
    answer: "Yes. Additional versions can be prepared for formats such as 16:9, 1:1 square, and 9:16 vertical (Reels, TikTok, Shorts). Cutdowns and platform-specific adaptations can also be scoped from the master animation."
  },
  {
    question: "Do you provide voice-over and sound design?",
    answer: "Yes. Professional voice-over coordination, licensed music tracks, custom sound effects (SFX), and final audio sweetening are included according to project scope."
  },
  {
    question: "Do you provide source files?",
    answer: "Source files (After Effects, Blender, Illustrator) can be included when agreed as part of the project scope. Third-party plugins, proprietary fonts, or licensed music tracks may have separate usage conditions."
  },
  {
    question: "How many revisions are included?",
    answer: "Revision rounds are structured around specific approval milestones (script, storyboard, style frames, animatic, and animation draft) to ensure both sides stay aligned without unexpected delays or costs."
  },
  {
    question: "How long does a 30 to 60 second explainer take?",
    answer: "A standard explainer can take around two to four weeks, depending on visual complexity, script readiness, approval speed, voice-over requirements, and the number of delivery versions."
  },
  {
    question: "Do you work with clients outside Bangladesh?",
    answer: "Yes. Framecipher works with businesses across Bangladesh as well as international brands in the USA, UK, Australia, Canada, and UAE."
  }
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : defaultFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
