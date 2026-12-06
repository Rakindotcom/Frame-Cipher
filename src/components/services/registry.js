'use client'

import { createElement } from 'react'
import dynamic from 'next/dynamic'

// Client-boundary dynamic registry for all 74 service page components.
// Placing next/dynamic inside a 'use client' boundary ensures Turbopack emits
// only the single chunk for the active slug instead of eagerly emitting all 74
// service chunks into every /services/[...slug] HTML document (~5.1 MB -> ~1 MB),
// while preserving full SSR HTML output (ssr: true by default).
export const serviceComponents = {
  'website-design-development': dynamic(() => import('./website-design-development')),
  'website-design-development/business-website': dynamic(() => import('./website-design-development/business-website')),
  'website-design-development/ecommerce-website': dynamic(() => import('./website-design-development/ecommerce-website')),
  'website-design-development/landing-pages': dynamic(() => import('./website-design-development/landing-pages')),
  'website-design-development/wordpress': dynamic(() => import('./website-design-development/wordpress')),
  'website-design-development/wix': dynamic(() => import('./website-design-development/wix')),
  'website-design-development/magento': dynamic(() => import('./website-design-development/magento')),
  'website-design-development/webflow': dynamic(() => import('./website-design-development/webflow')),
  'website-design-development/shopify': dynamic(() => import('./website-design-development/shopify')),
  'website-design-development/custom-development': dynamic(() => import('./website-design-development/custom-development')),
  'website-design-development/redesign': dynamic(() => import('./website-design-development/redesign')),
  'website-design-development/maintenance': dynamic(() => import('./website-design-development/maintenance')),
  'website-design-development/ui-ux-design': dynamic(() => import('./website-design-development/ui-ux-design')),
  'app-development': dynamic(() => import('./app-development')),
  'app-development/android': dynamic(() => import('./app-development/android')),
  'app-development/ios': dynamic(() => import('./app-development/ios')),
  'app-development/cross-platform': dynamic(() => import('./app-development/cross-platform')),
  'app-development/saas-apps': dynamic(() => import('./app-development/saas-apps')),
  'app-development/enterprise-apps': dynamic(() => import('./app-development/enterprise-apps')),
  'app-development/api-development': dynamic(() => import('./app-development/api-development')),
  'app-development/mvp-development': dynamic(() => import('./app-development/mvp-development')),
  'app-development/maintenance': dynamic(() => import('./app-development/maintenance')),
  'seo': dynamic(() => import('./seo')),
  'seo/technical-seo': dynamic(() => import('./seo/technical-seo')),
  'seo/on-page-seo': dynamic(() => import('./seo/on-page-seo')),
  'seo/link-building': dynamic(() => import('./seo/link-building')),
  'seo/local-seo': dynamic(() => import('./seo/local-seo')),
  'seo/ecommerce-seo': dynamic(() => import('./seo/ecommerce-seo')),
  'seo/international-seo': dynamic(() => import('./seo/international-seo')),
  'seo/seo-audit': dynamic(() => import('./seo/seo-audit')),
  'seo/seo-strategy': dynamic(() => import('./seo/seo-strategy')),
  'seo/keyword-research': dynamic(() => import('./seo/keyword-research')),
  'seo/ai-search-optimization': dynamic(() => import('./seo/ai-search-optimization')),
  'seo/adsense-approval': dynamic(() => import('./seo/adsense-approval')),
  'seo/penalty-recovery': dynamic(() => import('./seo/penalty-recovery')),
  'paid-advertising': dynamic(() => import('./paid-advertising')),
  'paid-advertising/google-ads': dynamic(() => import('./paid-advertising/google-ads')),
  'paid-advertising/meta-ads': dynamic(() => import('./paid-advertising/meta-ads')),
  'paid-advertising/linkedin-ads': dynamic(() => import('./paid-advertising/linkedin-ads')),
  'paid-advertising/chatgpt-ads': dynamic(() => import('./paid-advertising/chatgpt-ads')),
  'paid-advertising/pinterest-ads': dynamic(() => import('./paid-advertising/pinterest-ads')),
  'paid-advertising/tiktok-ads': dynamic(() => import('./paid-advertising/tiktok-ads')),
  'paid-advertising/microsoft-ads': dynamic(() => import('./paid-advertising/microsoft-ads')),
  'paid-advertising/amazon-ads': dynamic(() => import('./paid-advertising/amazon-ads')),
  'paid-advertising/remarketing': dynamic(() => import('./paid-advertising/remarketing')),
  'paid-advertising/lead-generation-ads': dynamic(() => import('./paid-advertising/lead-generation-ads')),
  'social-media-management': dynamic(() => import('./social-media-management')),
  'social-media-management/facebook': dynamic(() => import('./social-media-management/facebook')),
  'social-media-management/instagram': dynamic(() => import('./social-media-management/instagram')),
  'social-media-management/linkedin': dynamic(() => import('./social-media-management/linkedin')),
  'social-media-management/tiktok-management': dynamic(() => import('./social-media-management/tiktok-management')),
  'social-media-management/youtube-management': dynamic(() => import('./social-media-management/youtube-management')),
  'social-media-management/content-calendar-strategy': dynamic(() => import('./social-media-management/content-calendar-strategy')),
  'social-media-management/community-management': dynamic(() => import('./social-media-management/community-management')),
  'social-media-management/reporting': dynamic(() => import('./social-media-management/reporting')),
  'content-writing': dynamic(() => import('./content-writing')),
  'content-writing/seo-blog-writing': dynamic(() => import('./content-writing/seo-blog-writing')),
  'content-writing/website-content': dynamic(() => import('./content-writing/website-content')),
  'content-writing/landing-page-copy': dynamic(() => import('./content-writing/landing-page-copy')),
  'content-writing/product-descriptions': dynamic(() => import('./content-writing/product-descriptions')),
  'content-writing/sales-copywriting': dynamic(() => import('./content-writing/sales-copywriting')),
  'content-writing/email-copywriting': dynamic(() => import('./content-writing/email-copywriting')),
  'content-writing/case-study-writing': dynamic(() => import('./content-writing/case-study-writing')),
  'content-writing/content-strategy': dynamic(() => import('./content-writing/content-strategy')),
  'content-creation': dynamic(() => import('./content-creation')),
  'content-creation/video-production': dynamic(() => import('./content-creation/video-production')),
  'content-creation/short-form-video': dynamic(() => import('./content-creation/short-form-video')),
  'content-creation/youtube-videos': dynamic(() => import('./content-creation/youtube-videos')),
  'content-creation/motion-graphics-animation': dynamic(() => import('./content-creation/motion-graphics-animation')),
  'content-creation/graphic-design': dynamic(() => import('./content-creation/graphic-design')),
  'content-creation/logo-design': dynamic(() => import('./content-creation/logo-design')),
  'content-creation/branding': dynamic(() => import('./content-creation/branding')),
  'content-creation/product-photography': dynamic(() => import('./content-creation/product-photography')),
  'content-creation/social-media-graphics': dynamic(() => import('./content-creation/social-media-graphics')),
}

export default function ServiceComponentRenderer({ slug, service, fallback = null }) {
  const normalized = Array.isArray(slug) ? slug.join('/') : slug
  const SpecificService = normalized ? serviceComponents[normalized] : null
  if (!SpecificService) return fallback
  return createElement(SpecificService, { service })
}
