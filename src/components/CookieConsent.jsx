'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Cookie, SlidersHorizontal, X, Check } from 'lucide-react'

const STORAGE_KEY = 'fc_cookie_consent_v1'
const COOKIE_NAME = 'fc_cookie_consent'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180 // 180 days

function pushGtagConsent(prefs) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
  })
}

function persistConsent(prefs) {
  const payload = {
    essential: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    updatedAt: new Date().toISOString(),
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota / private-mode restrictions
  }

  try {
    const encoded = encodeURIComponent(
      `${payload.analytics ? '1' : '0'}${payload.marketing ? '1' : '0'}`
    )
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${COOKIE_NAME}=${encoded}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`
  } catch {
    // Ignore cookie write errors
  }

  pushGtagConsent(payload)
}

function readStoredConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') {
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
      }
    }
  } catch {
    // Ignore parse errors
  }
  return null
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [analytics, setAnalytics] = useState(true)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const stored = readStoredConsent()
    if (stored) {
      setAnalytics(stored.analytics)
      setMarketing(stored.marketing)
      pushGtagConsent(stored)
    } else {
      setVisible(true)
    }

    const handleOpen = () => {
      const current = readStoredConsent()
      if (current) {
        setAnalytics(current.analytics)
        setMarketing(current.marketing)
      }
      setShowPreferences(true)
      setVisible(true)
    }

    window.addEventListener('open-cookie-settings', handleOpen)
    return () => window.removeEventListener('open-cookie-settings', handleOpen)
  }, [])

  const handleAcceptAll = useCallback(() => {
    const next = { analytics: true, marketing: true }
    setAnalytics(true)
    setMarketing(true)
    persistConsent(next)
    setShowPreferences(false)
    setVisible(false)
  }, [])

  const handleEssentialOnly = useCallback(() => {
    const next = { analytics: false, marketing: false }
    setAnalytics(false)
    setMarketing(false)
    persistConsent(next)
    setShowPreferences(false)
    setVisible(false)
  }, [])

  const handleSavePreferences = useCallback(() => {
    persistConsent({ analytics, marketing })
    setShowPreferences(false)
    setVisible(false)
  }, [analytics, marketing])

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121214]/95 backdrop-blur-xl shadow-2xl">
        {/* Top Purple Hairline */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-purple-600/60 to-transparent"
        />

        <div className="p-5 sm:p-6">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <Cookie
                className="h-6 w-6 text-purple-600 shrink-0 mt-0.5"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h2 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  We value your privacy
                </h2>
                <p className="text-xs sm:text-sm font-normal leading-relaxed text-zinc-300 max-w-2xl">
                  We use essential cookies to keep Frame Cipher running reliably, and optional analytics and marketing cookies to understand performance and improve your experience. Read our{' '}
                  <Link
                    href="/privacy"
                    className="text-purple-400 underline underline-offset-2 hover:text-purple-300 transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            {showPreferences && (
              <button
                type="button"
                onClick={() => setShowPreferences(false)}
                aria-label="Close cookie preferences"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/[0.16] hover:text-white transition-colors duration-200 shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Expandable Preferences Panel */}
          {showPreferences && (
            <div className="mt-5 grid gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
              {/* Essential */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-medium text-white">Essential</h3>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      Active
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Required for core navigation, security, and saving your consent choices.
                  </p>
                </div>
              </div>

              {/* Analytics */}
              <label className="rounded-xl border border-white/[0.08] bg-[#18181B] p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-white/[0.16] transition-colors duration-200">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-medium text-white">Analytics</span>
                    <input
                      type="checkbox"
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="h-4 w-4 accent-purple-600 rounded cursor-pointer"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Helps us measure page traffic and improve content through Google Analytics 4.
                  </p>
                </div>
              </label>

              {/* Marketing */}
              <label className="rounded-xl border border-white/[0.08] bg-[#18181B] p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-white/[0.16] transition-colors duration-200">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-medium text-white">Marketing</span>
                    <input
                      type="checkbox"
                      checked={marketing}
                      onChange={(e) => setMarketing(e.target.checked)}
                      className="h-4 w-4 accent-purple-600 rounded cursor-pointer"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Supports campaign attribution and ad measurement across marketing channels.
                  </p>
                </div>
              </label>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={handleEssentialOnly}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.24] hover:text-white cursor-pointer"
            >
              Essential Only
            </button>

            {showPreferences ? (
              <button
                type="button"
                onClick={handleSavePreferences}
                className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-purple-600/60 bg-purple-600/15 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-600/30 cursor-pointer"
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.24] hover:text-white cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>Customize</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAcceptAll}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-purple-600 px-6 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-500 cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
