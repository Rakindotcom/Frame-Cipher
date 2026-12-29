'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { growthPortfolio } from '../data/growthWork'
import { websiteProjects } from '../data/websiteProjects'
import { longVideos, shortVideos } from '../data/videoProjects'
import { barishalEventProjects } from '../data/eventProjects'
import { videoScriptSamples, contentWritingSamples } from '../data/writingWork'
import { designWorks } from '../data/designProjects'
import {
  ProjectsHero,
  ProjectsFilterBar,
  ProjectsWebsitesSection,
  ProjectsVideoSection,
  ProjectsSeoSection,
  ProjectsPaidAdsSection,
  ProjectsDesignSection,
  ProjectsEventCoverageSection,
  ProjectsWritingSection,
  ProjectsFAQ,
  WorkArchiveModal,
  WorkImageModal,
  VideoPlayerModal,
  PreviewToast,
} from '../components/projects'

const paidAds = growthPortfolio.filter((project) => project.category === 'Paid Ads')
const seoProjects = growthPortfolio.filter((project) => project.category === 'SEO')

const filterTabs = [
  { id: 'All', label: 'All' },
  { id: 'Website', label: 'Website' },
  { id: 'Long Video', label: 'Long Video' },
  { id: 'Short Video', label: 'Short Video' },
  { id: 'Event Coverage', label: 'Event Coverage' },
  { id: 'SEO', label: 'SEO' },
  { id: 'Paid ads', label: 'Paid ads' },
  { id: 'Branding', label: 'Branding' },
  { id: 'Writing', label: 'Writing' },
]

function resolveInitialFilter(initialView) {
  if (!initialView) return 'All'
  const normalized = String(initialView).toLowerCase().replace(/-/g, ' ')
  if (normalized === 'software' || normalized === 'website') return 'Website'
  if (normalized === 'long video' || normalized === 'long') return 'Long Video'
  if (normalized === 'short video' || normalized === 'short' || normalized === 'reels') return 'Short Video'
  if (
    normalized === 'event' ||
    normalized === 'event coverage' ||
    normalized === 'events' ||
    normalized === 'barishal' ||
    normalized === 'bakerganj'
  )
    return 'Event Coverage'
  if (normalized === 'video' || normalized === 'media') return 'Long Video'
  if (normalized === 'seo') return 'SEO'
  if (normalized === 'paid ads' || normalized === 'performance' || normalized === 'paid') return 'Paid ads'
  if (normalized === 'branding' || normalized === 'design') return 'Branding'
  if (normalized === 'writing' || normalized === 'copy' || normalized === 'content' || normalized === 'scripts')
    return 'Writing'
  return 'All'
}

const videoWorkSections = [
  {
    title: 'Long videos',
    description: 'Long-form video work produced for deeper storytelling, campaign context, and platform publishing.',
    items: longVideos,
  },
  {
    title: 'Short videos',
    description: 'Vertical short-form edits built for retention, rhythm, and fast social distribution.',
    items: shortVideos,
  },
]

const allWritingSamples = [...contentWritingSamples, ...videoScriptSamples]

export default function ProjectsPage({ initialView = null }) {
  const searchParams = useSearchParams()
  const queryView = searchParams?.get('view') || searchParams?.get('category') || initialView
  const [activeFilter, setActiveFilter] = useState(() => resolveInitialFilter(queryView))

  useEffect(() => {
    setActiveFilter(resolveInitialFilter(queryView))
  }, [queryView])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeWork, setActiveWork] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)
  const [currentWorkIndex, setCurrentWorkIndex] = useState(0)
  const [showWorkArchive, setShowWorkArchive] = useState(false)
  const [showPreviewToast, setShowPreviewToast] = useState(false)
  const [toastDismissed, setToastDismissed] = useState(false)
  const imageSectionRef = useRef(null)
  const carouselRef = useRef(null)
  // Remembers the filter bar's "resting" document position (measured while near
  // the top of the page, before sticky positioning engages). Used to bring the
  // user back to the top of the work list instead of a clamped page bottom.
  const filterBarNaturalTopRef = useRef(null)

  const currentWork = designWorks[currentWorkIndex]

  useEffect(() => {
    const measureBar = () => {
      // Only meaningful near the top where the bar is not sticky-displaced.
      if (window.scrollY > 400) return
      const bar = document.getElementById('portfolio-controls')
      if (bar) filterBarNaturalTopRef.current = bar.getBoundingClientRect().top + window.scrollY
    }
    measureBar()
    window.addEventListener('scroll', measureBar, { passive: true })
    window.addEventListener('resize', measureBar, { passive: true })
    return () => {
      window.removeEventListener('scroll', measureBar)
      window.removeEventListener('resize', measureBar)
    }
  }, [])

  const handleFilterSelect = (filterId) => {
    // Capture scroll BEFORE React re-renders and the browser clamps the scroll
    // position. When the next view is shorter than the current scroll offset
    // (e.g. switching from "All" while deep in the Writing section), the
    // browser would otherwise clamp straight to the very bottom of the page.
    const scrollYBefore = window.scrollY

    setActiveFilter(filterId)

    // The new sections need a frame to mount and layout to settle. Re-check
    // shortly after as well in case images/fonts change the final page height.
    const reAnchor = () => {
      const doc = document.documentElement
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
      // Enough content remains at the old scroll offset: keep the position.
      if (maxScroll >= scrollYBefore) return

      // The viewport was clamped (previous content collapsed). Land the user
      // at the top of the work list with the filter bar pinned under the nav.
      const bar = document.getElementById('portfolio-controls')
      const barTop = bar ? bar.getBoundingClientRect().top : 0
      const targetY =
        filterBarNaturalTopRef.current != null
          ? filterBarNaturalTopRef.current - 76
          : window.scrollY + barTop - 76
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'auto' })
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(reAnchor)
    })
    setTimeout(reAnchor, 200)
  }

  useEffect(() => {
    setActiveFilter(resolveInitialFilter(initialView))
  }, [initialView])

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('website')) setActiveFilter('Website')
      else if (hash.includes('long-video')) setActiveFilter('Long Video')
      else if (hash.includes('short-video')) setActiveFilter('Short Video')
      else if (hash.includes('seo')) setActiveFilter('SEO')
      else if (hash.includes('paid-ads')) setActiveFilter('Paid ads')
      else if (hash.includes('branding')) setActiveFilter('Branding')
      else if (hash.includes('event')) setActiveFilter('Event Coverage')
      else if (hash.includes('writing')) setActiveFilter('Writing')
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!activeWork && !activeVideo && !showWorkArchive) return

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveWork(null)
        setActiveVideo(null)
        setShowWorkArchive(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeWork, activeVideo, showWorkArchive])

  useEffect(() => {
    if (activeFilter !== 'All' && activeFilter !== 'Branding') return

    const timer = setInterval(() => {
      setCurrentWorkIndex((prev) => (prev + 1) % designWorks.length)
    }, 2800)

    return () => clearInterval(timer)
  }, [activeFilter])

  useEffect(() => {
    if (!carouselRef.current) return
    const container = carouselRef.current
    const card = container.querySelector(
      `[data-carousel-card="${currentWork.number}"]`
    )
    if (!card) return

    const cardLeft = card.offsetLeft
    const cardWidth = card.offsetWidth
    const containerWidth = container.clientWidth
    const targetScroll = cardLeft - (containerWidth / 2) + (cardWidth / 2)

    container.scrollTo({
      left: Math.max(0, targetScroll),
      behavior: 'smooth',
    })
  }, [currentWork.number])

  useEffect(() => {
    if (toastDismissed) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowPreviewToast(true)
        }
      },
      { threshold: 0.25 }
    )

    const target = imageSectionRef.current
    if (target) observer.observe(target)

    return () => {
      if (target) observer.unobserve(target)
    }
  }, [toastDismissed])

  // Filtered Lists Based on Active Filter & Search Query
  const q = searchQuery.trim().toLowerCase()

  const filteredPaidAds = paidAds.filter((p) => {
    if (!q) return true
    return (
      p.client.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q))
    )
  })

  const filteredSeo = seoProjects.filter((p) => {
    if (!q) return true
    return (
      p.client.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q))
    )
  })

  const filteredWebsites = websiteProjects.filter((p) => {
    if (!q) return true
    return (
      p.name.toLowerCase().includes(q) ||
      p.domain.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      (p.platform && p.platform.toLowerCase().includes(q))
    )
  })

  const filteredLongVideos = videoWorkSections[0].items.filter((v) => {
    if (!q) return true
    return v.title.toLowerCase().includes(q) || 'video'.includes(q) || 'long video'.includes(q)
  })

  const filteredShortVideos = videoWorkSections[1].items.filter((v) => {
    if (!q) return true
    return (
      v.title.toLowerCase().includes(q) ||
      'video'.includes(q) ||
      'short video'.includes(q) ||
      'reels'.includes(q) ||
      (v.client && v.client.toLowerCase().includes(q)) ||
      (v.category && v.category.toLowerCase().includes(q)) ||
      (v.genre && v.genre.toLowerCase().includes(q)) ||
      (v.tags && v.tags.some((t) => t.toLowerCase().includes(q)))
    )
  })

  const filteredWriting = allWritingSamples.filter((sample) => {
    if (!q) return true
    return (
      sample.title.toLowerCase().includes(q) ||
      (sample.client && sample.client.toLowerCase().includes(q)) ||
      sample.category.toLowerCase().includes(q)
    )
  })

  const filteredEventProjects = barishalEventProjects.filter((p) => {
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      'event'.includes(q) ||
      'coverage'.includes(q) ||
      'barishal'.includes(q) ||
      'bakerganj'.includes(q)
    )
  })

  const matchesBranding =
    !q ||
    'branding'.includes(q) ||
    'design'.includes(q) ||
    'creative'.includes(q) ||
    'visual'.includes(q) ||
    'poster'.includes(q) ||
    'archive'.includes(q)

  // Visibility flags per category
  const isWebsitesVisible =
    (activeFilter === 'All' || activeFilter === 'Website') && filteredWebsites.length > 0
  const isLongVideosVisible =
    (activeFilter === 'All' || activeFilter === 'Long Video') && filteredLongVideos.length > 0
  const isShortVideosVisible =
    (activeFilter === 'All' || activeFilter === 'Short Video') && filteredShortVideos.length > 0
  const isEventCoverageVisible =
    (activeFilter === 'All' || activeFilter === 'Event Coverage') && filteredEventProjects.length > 0
  const isSeoVisible =
    (activeFilter === 'All' || activeFilter === 'SEO') && filteredSeo.length > 0
  const isPaidAdsVisible =
    (activeFilter === 'All' || activeFilter === 'Paid ads' || activeFilter === 'Paid Ads') &&
    filteredPaidAds.length > 0
  const isBrandingVisible =
    (activeFilter === 'All' || activeFilter === 'Branding') && matchesBranding
  const isWritingVisible =
    (activeFilter === 'All' || activeFilter === 'Writing') && filteredWriting.length > 0

  const hasZeroMatches =
    q !== '' &&
    !isWebsitesVisible &&
    !isLongVideosVisible &&
    !isShortVideosVisible &&
    !isEventCoverageVisible &&
    !isSeoVisible &&
    !isPaidAdsVisible &&
    !isBrandingVisible &&
    !isWritingVisible

  return (
    <main className="projects-page min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden [overflow-anchor:none]">
      <ProjectsHero />

      <ProjectsFilterBar
        filterTabs={filterTabs}
        activeFilter={activeFilter}
        onFilterSelect={handleFilterSelect}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {isWebsitesVisible && <ProjectsWebsitesSection websites={filteredWebsites} />}

      <ProjectsVideoSection
        longVideos={filteredLongVideos}
        shortVideos={filteredShortVideos}
        isLongVideosVisible={isLongVideosVisible}
        isShortVideosVisible={isShortVideosVisible}
        onPlayVideo={setActiveVideo}
      />

      {isSeoVisible && <ProjectsSeoSection projects={filteredSeo} />}

      {isPaidAdsVisible && <ProjectsPaidAdsSection projects={filteredPaidAds} />}

      {isBrandingVisible && (
        <ProjectsDesignSection
          designWorks={designWorks}
          currentWork={currentWork}
          currentWorkIndex={currentWorkIndex}
          imageSectionRef={imageSectionRef}
          carouselRef={carouselRef}
          onSelectWork={setActiveWork}
          onOpenArchive={() => setShowWorkArchive(true)}
        />
      )}

      {isEventCoverageVisible && (
        <ProjectsEventCoverageSection
          projects={filteredEventProjects}
          number="07"
        />
      )}

      {isWritingVisible && <ProjectsWritingSection samples={filteredWriting} number="08" />}

      <ProjectsFAQ />

      {hasZeroMatches && (
        <div className="mx-auto my-16 max-w-2xl rounded-2xl border border-white/[0.08] bg-[#121214] p-8 text-center sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl" />
          <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-purple-300">
            No matches found
          </span>
          <h3 className="mt-4 font-heading text-2xl font-medium tracking-tight text-white md:text-3xl">
            No projects found matching &ldquo;{searchQuery}&rdquo;
          </h3>
          <p className="mt-3 text-sm text-zinc-400 max-w-md mx-auto">
            Try searching for another client name, service, or keyword, or reset the filters to browse all verified work.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveFilter('All')
            }}
            className="group mt-6 inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-zinc-200 active:scale-[0.98]"
          >
            <span>Reset filters &amp; search</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      )}

      <WorkArchiveModal
        isOpen={showWorkArchive}
        onClose={() => setShowWorkArchive(false)}
        designWorks={designWorks}
        onSelectWork={(work) => {
          setCurrentWorkIndex(work.number - 1)
          setActiveWork(work)
        }}
      />

      <PreviewToast
        show={showPreviewToast}
        onClose={() => {
          setToastDismissed(true)
          setShowPreviewToast(false)
        }}
      />

      <WorkImageModal work={activeWork} onClose={() => setActiveWork(null)} />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  )
}
