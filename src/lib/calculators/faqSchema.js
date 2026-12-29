/**
 * faqSchema.js
 * Builds and validates Schema.org FAQPage JSON-LD for all Frame Cipher calculator pages.
 */

export function normalizeFaqs(faqs = []) {
  if (!Array.isArray(faqs)) return []
  return faqs
    .map((item) => ({
      question: String(item?.question || item?.q || '').trim(),
      answer: String(item?.answer || item?.a || '').trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0)
}

export function buildCalculatorFaqJsonLd(faqs = []) {
  const normalized = normalizeFaqs(faqs)
  if (normalized.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: normalized.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function validateFaqJsonLd(schema, minCount = 5) {
  const errors = []
  if (!schema || typeof schema !== 'object') {
    return { valid: false, errors: ['Schema must be an object'] }
  }
  if (schema['@context'] !== 'https://schema.org') {
    errors.push('Missing or invalid @context (expected "https://schema.org")')
  }
  if (schema['@type'] !== 'FAQPage') {
    errors.push('Missing or invalid @type (expected "FAQPage")')
  }
  if (!Array.isArray(schema.mainEntity)) {
    errors.push('mainEntity must be an array')
  } else {
    if (schema.mainEntity.length < minCount) {
      errors.push(`Expected at least ${minCount} FAQs, found ${schema.mainEntity.length}`)
    }
    schema.mainEntity.forEach((entry, idx) => {
      if (entry?.['@type'] !== 'Question') {
        errors.push(`mainEntity[${idx}].@type must be "Question"`)
      }
      if (!entry?.name || typeof entry.name !== 'string' || !entry.name.trim()) {
        errors.push(`mainEntity[${idx}].name must be a non-empty string`)
      }
      if (entry?.acceptedAnswer?.['@type'] !== 'Answer') {
        errors.push(`mainEntity[${idx}].acceptedAnswer.@type must be "Answer"`)
      }
      if (
        !entry?.acceptedAnswer?.text ||
        typeof entry.acceptedAnswer.text !== 'string' ||
        !entry.acceptedAnswer.text.trim()
      ) {
        errors.push(`mainEntity[${idx}].acceptedAnswer.text must be a non-empty string`)
      }
    })
  }
  return { valid: errors.length === 0, errors }
}
