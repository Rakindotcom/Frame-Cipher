/**
 * imageSeo.js
 * Schema.org ImageObject and ImageGallery JSON-LD builders & validators
 * for Google Image Search SEO.
 */

import { siteUrl } from '../../data/agency.js'

function toAbsoluteUrl(src) {
  if (!src) return ''
  if (/^https?:\/\//i.test(src)) return src
  const base = String(siteUrl || 'https://framecipher.info').replace(/\/$/, '')
  const clean = src.startsWith('/') ? src : `/${src}`
  return `${base}${clean}`
}

export function buildImageObject(item, pageUrl) {
  if (!item?.src) return null
  const contentUrl = toAbsoluteUrl(item.src)
  return {
    '@type': 'ImageObject',
    contentUrl,
    url: pageUrl ? toAbsoluteUrl(pageUrl) : contentUrl,
    name: item.alt || item.caption || 'Frame Cipher Visual',
    caption: item.caption || item.alt || '',
    description: item.description || item.caption || item.alt || '',
    creditText: 'Frame Cipher',
    creator: {
      '@type': 'Organization',
      name: 'Frame Cipher',
      url: siteUrl,
    },
  }
}

export function buildImageGalleryJsonLd({ name, description, pageUrl, images = [] }) {
  const imageObjects = images
    .map((img) => buildImageObject(img, pageUrl))
    .filter(Boolean)

  if (imageObjects.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name,
    description,
    url: toAbsoluteUrl(pageUrl),
    associatedMedia: imageObjects,
  }
}

export function validateImageGalleryJsonLd(schema) {
  const errors = []
  if (!schema || typeof schema !== 'object') {
    return { valid: false, errors: ['Schema must be an object'] }
  }
  if (schema['@context'] !== 'https://schema.org') {
    errors.push('Invalid @context')
  }
  if (schema['@type'] !== 'ImageGallery') {
    errors.push('Invalid @type (expected ImageGallery)')
  }
  if (!Array.isArray(schema.associatedMedia) || schema.associatedMedia.length === 0) {
    errors.push('associatedMedia must be a non-empty array')
  } else {
    schema.associatedMedia.forEach((img, idx) => {
      if (img?.['@type'] !== 'ImageObject') {
        errors.push(`associatedMedia[${idx}].@type must be ImageObject`)
      }
      if (!img?.contentUrl || !/^https?:\/\//.test(img.contentUrl)) {
        errors.push(`associatedMedia[${idx}].contentUrl must be an absolute URL`)
      }
      if (!img?.caption || !img.caption.trim()) {
        errors.push(`associatedMedia[${idx}].caption must be non-empty`)
      }
      if (!img?.description || !img.description.trim()) {
        errors.push(`associatedMedia[${idx}].description must be non-empty`)
      }
    })
  }
  return { valid: errors.length === 0, errors }
}
