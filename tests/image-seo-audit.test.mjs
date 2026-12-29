import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

import { IMAGE_SEO_CATALOG, getImagesByCategory } from '../src/data/imageSeoCatalog.js'
import { buildImageGalleryJsonLd, validateImageGalleryJsonLd } from '../src/lib/seo/imageSeo.js'

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) walk(full, acc)
    else acc.push(full)
  }
  return acc
}

test('zero broken static image references across app/ and src/', () => {
  const pubDir = path.resolve('public')
  const pubFiles = new Set(
    walk(pubDir).map((f) => '/' + path.relative(pubDir, f).replace(/\\/g, '/'))
  )
  const codeFiles = [...walk(path.resolve('app')), ...walk(path.resolve('src'))].filter((f) =>
    /\.(js|jsx|ts|tsx)$/.test(f)
  )

  const refRegex = /['"`](\/[A-Za-z0-9_\-/% .]+\.(?:webp|png|jpg|jpeg|avif|svg|ico))['"`]/g
  const broken = []

  for (const cf of codeFiles) {
    const txt = fs.readFileSync(cf, 'utf8')
    let m
    while ((m = refRegex.exec(txt)) !== null) {
      const raw = m[1]
      if (raw.includes('${')) continue
      let decoded = raw
      try {
        decoded = decodeURIComponent(raw)
      } catch {
        // keep raw
      }
      if (!pubFiles.has(decoded)) {
        broken.push(`${path.relative(process.cwd(), cf)} -> ${raw}`)
      }
    }
  }

  assert.deepEqual(broken, [], `Found broken image paths:\n${broken.join('\n')}`)
})

test('every <img> and <Image> tag has a valid alt attribute (or explicit aria-hidden for decorative backdrops)', () => {
  const codeFiles = [...walk(path.resolve('app')), ...walk(path.resolve('src'))].filter((f) =>
    /\.(js|jsx|ts|tsx)$/.test(f)
  )
  const imgTagRegex = /<(?:img|Image)\b[^>]*>/gs
  const issues = []

  for (const cf of codeFiles) {
    const txt = fs.readFileSync(cf, 'utf8')
    const rel = path.relative(process.cwd(), cf)
    let m
    while ((m = imgTagRegex.exec(txt)) !== null) {
      const tag = m[0]
      const altMatch = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/)
      if (!altMatch) {
        issues.push(`${rel}: missing alt`)
        continue
      }
      const val = (altMatch[1] ?? altMatch[2] ?? altMatch[3] ?? '').trim()
      if ((val === '' || val === '""' || val === "''") && !/aria-hidden\s*=\s*["']?true/.test(tag)) {
        issues.push(`${rel}: empty alt without aria-hidden`)
      } else if (/^(image|photo|picture|icon|logo|preview|thumbnail|avatar|banner)$/i.test(val)) {
        issues.push(`${rel}: weak generic alt="${val}"`)
      }
    }
  }

  assert.deepEqual(issues, [], `Found alt text issues:\n${issues.join('\n')}`)
})

test('IMAGE_SEO_CATALOG entries exist on disk and generate valid ImageGallery JSON-LD', () => {
  assert.ok(IMAGE_SEO_CATALOG.length >= 20)
  for (const item of IMAGE_SEO_CATALOG) {
    const diskPath = path.resolve('public', item.src.replace(/^\//, ''))
    assert.equal(fs.existsSync(diskPath), true, `Missing catalog image on disk: ${item.src}`)
    assert.ok(item.alt && item.alt.length >= 12, `Alt too short for ${item.src}`)
    assert.ok(item.caption && item.caption.length >= 10, `Caption too short for ${item.src}`)
    assert.ok(item.description && item.description.length >= 20, `Description too short for ${item.src}`)
  }

  const studioSchema = buildImageGalleryJsonLd({
    name: 'Frame Cipher Studio Gallery',
    description: 'Dhaka studio photos',
    pageUrl: '/studio',
    images: getImagesByCategory('studio'),
  })
  const validation = validateImageGalleryJsonLd(studioSchema)
  assert.equal(validation.valid, true, validation.errors.join('; '))
})
