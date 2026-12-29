import { buildImageGalleryJsonLd } from '@/lib/seo/imageSeo'

export default function ImageGalleryJsonLd({ name, description, pageUrl, images }) {
  const schema = buildImageGalleryJsonLd({ name, description, pageUrl, images })
  if (!schema) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
