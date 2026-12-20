"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

type CookieConsent = {
  accepted: boolean
  analytics: boolean
  marketing: boolean
}

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [consent, setConsent] = useState<CookieConsent>({
    accepted: false,
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    const savedConsent = localStorage.getItem("cookieConsent")
    if (!savedConsent) {
      setIsVisible(true)
    } else {
      setConsent(JSON.parse(savedConsent))
    }
  }, [])

  const handleAcceptAll = () => {
    const newConsent: CookieConsent = {
      accepted: true,
      analytics: true,
      marketing: true,
    }
    setConsent(newConsent)
    localStorage.setItem("cookieConsent", JSON.stringify(newConsent))
    setIsVisible(false)
  }

  const handleReject = () => {
    const newConsent: CookieConsent = {
      accepted: true,
      analytics: false,
      marketing: false,
    }
    setConsent(newConsent)
    localStorage.setItem("cookieConsent", JSON.stringify(newConsent))
    setIsVisible(false)
  }

  const handleSaveSettings = () => {
    const newConsent: CookieConsent = {
      accepted: true,
      analytics: consent.analytics,
      marketing: consent.marketing,
    }
    setConsent(newConsent)
    localStorage.setItem("cookieConsent", JSON.stringify(newConsent))
    setIsVisible(false)
    setShowSettings(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#25232A] text-white shadow-2xl">
      <div className="mx-auto max-w-7xl px-6 py-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-semibold tracking-wider">
              PRIVACY & COOKIES
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-300">
              We use cookies to enhance your browsing experience and analyze site traffic. 
              By clicking "Accept All", you consent to our use of cookies in accordance with 
              Brazil's LGPD (General Personal Data Protection Law).
            </p>
            {!showSettings && (
              <button
                onClick={() => setShowSettings(true)}
                className="mt-3 text-xs font-semibold text-[#8875B2] hover:text-[#A894D4]"
              >
                Customize preferences →
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            {!showSettings ? (
              <>
                <button
                  onClick={handleReject}
                  className="px-4 py-2 text-xs font-semibold tracking-wider text-gray-300 transition hover:text-white"
                >
                  Reject
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-6 py-2 text-xs font-semibold tracking-wider bg-[#8875B2] text-white transition hover:bg-[#A894D4]"
                >
                  Accept All
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 text-xs font-semibold tracking-wider text-gray-300 transition hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveSettings}
                  className="px-6 py-2 text-xs font-semibold tracking-wider bg-[#8875B2] text-white transition hover:bg-[#A894D4]"
                >
                  Save Preferences
                </button>
              </>
            )}
          </div>
        </div>

        {showSettings && (
          <div className="mt-6 border-t border-gray-700 pt-4">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="essential"
                  checked={true}
                  disabled
                  className="mt-1 h-4 w-4 rounded border-gray-600 bg-gray-700 text-[#8875B2] focus:ring-[#8875B2]"
                />
                <div className="flex-1">
                  <label htmlFor="essential" className="text-xs font-semibold">
                    Essential Cookies
                  </label>
                  <p className="mt-1 text-[10px] text-gray-400">
                    Required for the site to function properly. These cannot be disabled.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="analytics"
                  checked={consent.analytics}
                  onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-gray-600 bg-gray-700 text-[#8875B2] focus:ring-[#8875B2]"
                />
                <div className="flex-1">
                  <label htmlFor="analytics" className="text-xs font-semibold">
                    Analytics Cookies
                  </label>
                  <p className="mt-1 text-[10px] text-gray-400">
                    Help us understand how visitors interact with our website by collecting anonymous data.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="marketing"
                  checked={consent.marketing}
                  onChange={(e) => setConsent({ ...consent, marketing: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-gray-600 bg-gray-700 text-[#8875B2] focus:ring-[#8875B2]"
                />
                <div className="flex-1">
                  <label htmlFor="marketing" className="text-xs font-semibold">
                    Marketing Cookies
                  </label>
                  <p className="mt-1 text-[10px] text-gray-400">
                    Used to track visitors across websites to display relevant advertisements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
