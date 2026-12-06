import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { studioServices } from '../src/data/studioServices.js'

const servicePagesData = JSON.parse(
  readFileSync(path.resolve('src/data/servicePagesData.json'), 'utf8')
)

function getServiceDisplayName(page) {
  return String(page.sheetTitle || '')
    .replace(/^Best\s+/i, '')
    .replace(/\s+Service Page$/i, '')
    .replace(/\s+Services? in Bangladesh$/i, '')
    .replace(/\s+Services?$/i, '')
}

const GENERIC_PHRASES = new Set([
  'services',
  'service',
  'marketing',
  'digital marketing',
  'online marketing',
  'business',
  'growth',
  'support',
  'maintenance',
  'development',
  'design',
  'strategy',
  'management',
  'content',
  'ongoing support maintenance',
  'contact us',
  'get started',
  'learn more',
  'in house team',
])

const LINK_STOPWORDS = new Set([
  'and', 'for', 'with', 'in', 'the', 'of', 'to', 'a', 'an', 'on', 'at', 'by', 'or', 'plus',
  'your', 'our', 'site', 'website', 'web', 'services', 'service', 'development', 'design',
])

function normalizePhrase(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function isUsablePhrase(phrase) {
  const words = phrase.split(' ').filter(Boolean)
  if (words.length < 2 || words.length > 6) return false
  if (phrase.length < 10) return false
  if (GENERIC_PHRASES.has(phrase)) return false
  return true
}

function nameVariants(base) {
  const out = new Set()
  if (!base) return out
  out.add(base)
  if (!base.endsWith('s')) out.add(`${base}s`)
  if (!/\bservices?\b/.test(base)) out.add(`${base} services`)
  return out
}

function geoVariants(base, h1) {
  const out = new Set()
  if (!base) return out
  const h = normalizePhrase(h1)
  if (/\bin bangladesh\b/.test(h)) out.add(`${base} in bangladesh`)
  if (/\bin dhaka\b/.test(h)) out.add(`${base} in dhaka`)
  return out
}

function slugPhrase(page) {
  const tail = String(page.slug || '').split('/').pop() || ''
  return normalizePhrase(tail.replace(/-/g, ' '))
}

function identityTokens(...values) {
  const tokens = new Set()
  for (const value of values) {
    for (const word of normalizePhrase(value).split(' ')) {
      if (word && !LINK_STOPWORDS.has(word) && word.length > 2) tokens.add(word)
    }
  }
  return tokens
}

function sharesIdentity(phrase, tokens) {
  return normalizePhrase(phrase).split(' ').some((word) => tokens.has(word))
}

function buildServiceTargets() {
  return servicePagesData.map((page) => {
    const name = normalizePhrase(getServiceDisplayName(page))
    const slug = slugPhrase(page)
    const tier1 = new Set([
      ...nameVariants(name),
      ...nameVariants(slug),
      ...geoVariants(name, page.h1),
    ])
    const tokens = identityTokens(name, slug, page.h1)
    const tier2 = new Set()
    for (const offering of page.offerings || []) {
      const phrase = normalizePhrase(offering?.title)
      if (isUsablePhrase(phrase) && sharesIdentity(phrase, tokens)) tier2.add(phrase)
    }
    return {
      href: page.fullPath,
      kind: 'service',
      label: getServiceDisplayName(page),
      tier1: [...tier1].filter(isUsablePhrase),
      tier2: [...tier2],
    }
  })
}

function buildStudioTargets() {
  return studioServices.map((service) => {
    const short = normalizePhrase(service.shortTitle)
    const full = normalizePhrase(service.name)
    const slug = normalizePhrase(String(service.slug || '').replace(/-/g, ' '))
    const tier1 = new Set([...nameVariants(short), ...nameVariants(slug), full])
    if (full.endsWith('and studio')) tier1.add(full.replace(/\s+and studio$/, ''))
    return {
      href: `/studio/${service.slug}`,
      kind: 'studio',
      label: service.shortTitle || service.name,
      tier1: [...tier1].filter(isUsablePhrase),
      tier2: [],
    }
  })
}

const targets = [...buildServiceTargets(), ...buildStudioTargets()]
const claims = new Map()
const claim = (phrase, href, tier) => {
  if (!claims.has(phrase)) claims.set(phrase, { tier1: new Set(), tier2: new Set() })
  claims.get(phrase)[tier === 1 ? 'tier1' : 'tier2'].add(href)
}

for (const target of targets) for (const phrase of target.tier1) claim(phrase, target.href, 1)
for (const target of targets) for (const phrase of target.tier2) claim(phrase, target.href, 2)

const labelByHref = new Map(targets.map((t) => [t.href, t.label]))
const entries = []
const droppedAmbiguous = []

for (const [phrase, { tier1, tier2 }] of claims) {
  if (tier1.size === 1) {
    const [href] = tier1
    entries.push({ phrase, href, tier: 1, label: labelByHref.get(href) || href })
    continue
  }
  if (tier1.size > 1) {
    droppedAmbiguous.push(phrase)
    continue
  }
  if (tier2.size === 1) {
    const [href] = tier2
    entries.push({ phrase, href, tier: 2, label: labelByHref.get(href) || href })
    continue
  }
  if (tier2.size > 1) droppedAmbiguous.push(phrase)
}

entries.sort((a, b) => b.phrase.length - a.phrase.length)

const outPath = path.resolve('src/lib/seo/internalLinkIndex.generated.json')
const payload = {
  entries,
  targetCount: targets.length,
  droppedAmbiguous: [...new Set(droppedAmbiguous)].sort(),
}
writeFileSync(outPath, JSON.stringify(payload), 'utf8')
console.log(`[link-index] wrote ${entries.length} entries (${(Buffer.byteLength(JSON.stringify(payload)) / 1024).toFixed(1)} KB) to src/lib/seo/internalLinkIndex.generated.json`)

// Lightweight client-safe service catalog (~12 KB vs 1.27 MB full servicePagesData.json)
// so client components like ServiceSubServices and RelatedAdsPlatforms never ship full service bodies.
const catalogEntries = servicePagesData.map((page) => ({
  index: page.index ?? 0,
  slug: page.slug,
  fullPath: page.fullPath,
  pageType: page.pageType,
  pillarSlug: page.pillarSlug ?? null,
  sheetTitle: page.sheetTitle,
  displayName: getServiceDisplayName(page),
}))

const catalogPath = path.resolve('src/data/serviceCatalog.generated.json')
writeFileSync(catalogPath, JSON.stringify(catalogEntries), 'utf8')
console.log(`[service-catalog] wrote ${catalogEntries.length} entries (${(Buffer.byteLength(JSON.stringify(catalogEntries)) / 1024).toFixed(1)} KB) to src/data/serviceCatalog.generated.json`)
