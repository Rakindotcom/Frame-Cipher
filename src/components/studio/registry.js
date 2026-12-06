'use client'

import { createElement } from 'react'
import dynamic from 'next/dynamic'

// Client-boundary dynamic Studio Service Component Registry.
// Placing next/dynamic inside a 'use client' boundary ensures Turbopack emits
// only the single chunk for the active studio slug while preserving full SSR HTML.
export const studioServiceComponents = {
  // Cluster A: Business Video
  'video-production': dynamic(() => import('./business-video/video-production')),
  'corporate-video-production': dynamic(() => import('./business-video/corporate-video-production')),
  'commercial-video-production': dynamic(() => import('./business-video/commercial-video-production')),
  'promotional-video-production': dynamic(() => import('./business-video/promotional-video-production')),
  'video-marketing': dynamic(() => import('./business-video/video-marketing')),
  'social-media-video-production': dynamic(() => import('./business-video/social-media-video-production')),

  // Cluster B: Live & Event
  'live-streaming': dynamic(() => import('./live-and-event/live-streaming')),
  'event-video-production': dynamic(() => import('./live-and-event/event-video-production')),

  // Cluster C: Story-Led & Personal
  'documentary-production': dynamic(() => import('./story-and-personal/documentary-production')),
  'property-videography': dynamic(() => import('./story-and-personal/property-videography')),
  'wedding-videography': dynamic(() => import('./story-and-personal/wedding-videography')),
  'family-video-productions': dynamic(() => import('./story-and-personal/family-video-productions')),

  // Cluster D: Post-Production & Audio
  'post-production': dynamic(() => import('./post-production-audio/post-production')),
  'video-editing': dynamic(() => import('./post-production-audio/video-editing')),
  'voice-over': dynamic(() => import('./post-production-audio/voice-over')),
  'green-screen-video': dynamic(() => import('./post-production-audio/green-screen-video')),

  // Cluster E: Studio Access
  'podcast': dynamic(() => import('./studio-access/podcast')),
  'product-photography': dynamic(() => import('./studio-access/product-photography')),
  'rental': dynamic(() => import('./studio-access/rental')),

  // Trust & Local Layer
  'portfolio': dynamic(() => import('./trust-and-local/portfolio')),
  'process': dynamic(() => import('./trust-and-local/process')),
  'pricing': dynamic(() => import('./trust-and-local/pricing')),
  'equipment-and-facilities': dynamic(() => import('./trust-and-local/equipment-and-facilities')),
  'faq': dynamic(() => import('./trust-and-local/faq')),
  'contact': dynamic(() => import('./trust-and-local/contact')),
}

export default function StudioComponentRenderer({ slug, service, fallback = null }) {
  const SpecificService = slug ? studioServiceComponents[slug] : null
  if (!SpecificService) return fallback
  return createElement(SpecificService, { service })
}
