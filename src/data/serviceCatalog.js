import serviceCatalog from './serviceCatalog.generated.json'

const ADS_PLATFORM_SLUGS = [
  'paid-advertising/google-ads',
  'paid-advertising/meta-ads',
  'paid-advertising/linkedin-ads',
  'paid-advertising/chatgpt-ads',
  'paid-advertising/pinterest-ads',
  'paid-advertising/tiktok-ads',
  'paid-advertising/microsoft-ads',
  'paid-advertising/amazon-ads',
  'paid-advertising/remarketing',
  'paid-advertising/lead-generation-ads',
]

const catalogBySlug = new Map(serviceCatalog.map((item) => [item.slug, item]))

export function getServiceDisplayName(page) {
  if (!page) return ''
  if (page.displayName) return page.displayName
  return String(page.sheetTitle || '')
    .replace(/^Best\s+/i, '')
    .replace(/\s+Service Page$/i, '')
    .replace(/\s+Services? in Bangladesh$/i, '')
    .replace(/\s+Services?$/i, '')
}

export function getSubServicesForPillar(pillarSlug) {
  return serviceCatalog.filter(
    (page) => page.pageType === 'Sub Service' && page.pillarSlug === pillarSlug
  )
}

export function getAdsComparisonLinks(page, limit) {
  if (!page?.slug || !ADS_PLATFORM_SLUGS.includes(page.slug)) return []

  const set = ADS_PLATFORM_SLUGS.filter((candidate) => candidate !== page.slug)
  const ordered = getSubServicesForPillar(page.pillarSlug || 'paid-advertising')
    .slice()
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))

  const selfIndex = ordered.findIndex((item) => item.slug === page.slug)
  const siblingSlugs = new Set()
  if (ordered.length > 1) {
    const start = selfIndex === -1 ? 0 : selfIndex
    const max = Math.min(3, ordered.length - 1)
    for (let offset = 1; offset <= max; offset += 1) {
      const target = ordered[(start + offset) % ordered.length]
      if (target && target.slug !== page.slug) siblingSlugs.add(target.slug)
    }
  }

  const orderedSlugs = [
    ...set.filter((slug) => siblingSlugs.has(slug)),
    ...set.filter((slug) => !siblingSlugs.has(slug)),
  ]

  const links = orderedSlugs
    .map((slug) => catalogBySlug.get(slug))
    .filter(Boolean)
    .map((target) => ({
      slug: target.slug,
      href: target.fullPath,
      anchor: `compare with ${target.displayName.replace(/\s+management$/i, '')}`,
    }))

  return typeof limit === 'number' ? links.slice(0, limit) : links
}
