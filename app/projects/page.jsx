import { Suspense } from 'react'
import ProjectsPage from '../../src/views/ProjectsPage'
import { BreadcrumbJsonLd } from '../../src/components/seo/JsonLd'
import ImageGalleryJsonLd from '../../src/components/seo/ImageGalleryJsonLd'
import { getImagesByCategory } from '../../src/data/imageSeoCatalog'

export const metadata = {
  title: 'Work | Frame Cipher',
  description:
    'Explore Frame Cipher work across video production, design, websites, software, content writing, paid advertising, SEO, and measurable growth systems.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    url: '/projects',
    siteName: 'Frame Cipher',
    title: 'Work | Frame Cipher',
    description:
      'Explore Frame Cipher work across video production, design, websites, software, content writing, paid advertising, SEO, and measurable growth systems.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work | Frame Cipher',
    description:
      'Explore Frame Cipher work across video production, design, websites, software, content writing, paid advertising, SEO, and measurable growth systems.',
    images: ['/og-image.png'],
  },
}

export default function Page() {
  const portfolioImages = [
    ...getImagesByCategory('websites'),
    ...getImagesByCategory('case-studies'),
    ...getImagesByCategory('studio'),
  ]

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Work', url: '/projects' },
        ]}
      />
      <ImageGalleryJsonLd
        name="Frame Cipher Portfolio & Work Gallery"
        description="Production websites, SEO and paid advertising case study proof, and 4K Dhaka studio visuals produced by Frame Cipher."
        pageUrl="/projects"
        images={portfolioImages}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#09090B]" />}>
        <ProjectsPage />
      </Suspense>
    </>
  )
}
