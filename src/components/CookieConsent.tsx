"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface CookiePrefs {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

const STORAGE_KEY = "ekr_cookie_consent_v1";

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  }
}

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setShowBanner(true);
      } else {
        const parsed = JSON.parse(stored) as CookiePrefs;
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      }
    } catch {
      setShowBanner(true);
    }

    const handleOpen = () => {
      setShowModal(true);
    };
    window.addEventListener("open-cookie-settings", handleOpen);
    return () => window.removeEventListener("open-cookie-settings", handleOpen);
  }, []);

  function savePreferences(nextAnalytics: boolean, nextMarketing: boolean) {
    const prefs: CookiePrefs = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setShowBanner(false);
    setShowModal(false);
  }

  return (
    <>
      {showBanner && !showModal && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 inset-x-0 z-50 bg-[var(--bg-carbon)] text-[var(--ink-light)] border-t-4 border-[var(--f1-red)] shadow-2xl"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="max-w-3xl space-y-1">
              <p className="font-display font-bold text-base text-[var(--ink-light)]">
                Your Privacy &amp; Cookie Settings
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                We use essential cookies to keep your race booking and branch selection working smoothly, plus optional analytics and promo cookies to improve our SM North EDSA and Antipolo booking experience. Read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[var(--ink-light)] underline underline-offset-4 hover:text-[var(--f1-red)] transition-colors"
                >
                  Privacy &amp; Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--ink-light)] bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] border border-[var(--line-dark)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <button
                type="button"
                onClick={() => savePreferences(false, false)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--ink-light)] bg-transparent hover:bg-[var(--bg-paddock)] border border-[var(--line-dark)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePreferences(true, true)}
                className="px-5 py-2.5 text-xs sm:text-sm font-display font-bold text-[var(--ink-light)] bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--bg-asphalt)]/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl bg-[var(--bg-carbon)] text-[var(--ink-light)] f1-frame-red shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[var(--bg-asphalt)] border-b border-[var(--line-dark)]">
              <h2
                id="cookie-modal-title"
                className="font-display font-black text-xl text-[var(--ink-light)]"
              >
                Cookie Preference Center
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-3 py-1.5 rounded-md bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] text-xs font-bold text-[var(--ink-light)] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                Manage how EKartRaceway uses cookies on your device. You can update these settings anytime from the footer. View full details in our{" "}
                <Link
                  href="/privacy-policy"
                  onClick={() => setShowModal(false)}
                  className="font-semibold text-[var(--ink-light)] underline underline-offset-4 hover:text-[var(--f1-red)]"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="p-4 bg-[var(--bg-paddock)] border border-[var(--line-dark)] rounded-tr-xl flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
                    Strictly Necessary Cookies
                  </h3>
                  <p className="text-xs text-[var(--ink-light-muted)] mt-1 leading-relaxed">
                    Required for core site navigation, branch selection, and booking form security. Cannot be turned off.
                  </p>
                </div>
                <span className="text-xs font-bold text-[var(--signal-green)] shrink-0 mt-0.5">
                  Always Active
                </span>
              </div>

              <label className="p-4 bg-[var(--bg-paddock)] border border-[var(--line-dark)] rounded-tr-xl flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <span className="block font-display font-bold text-base text-[var(--ink-light)]">
                    Performance &amp; Telemetry Cookies
                  </span>
                  <span className="block text-xs text-[var(--ink-light-muted)] mt-1 leading-relaxed">
                    Helps us understand which branch, kart packages, and event pages visitors use most so we can improve booking speed.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="w-5 h-5 mt-1 accent-[var(--f1-red)] shrink-0"
                />
              </label>

              <label className="p-4 bg-[var(--bg-paddock)] border border-[var(--line-dark)] rounded-tr-xl flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <span className="block font-display font-bold text-base text-[var(--ink-light)]">
                    Promos &amp; Event Attribution Cookies
                  </span>
                  <span className="block text-xs text-[var(--ink-light-muted)] mt-1 leading-relaxed">
                    Used to measure Pinoy Cup series campaigns, weekday promo banners, and social link sharing performance.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="w-5 h-5 mt-1 accent-[var(--f1-red)] shrink-0"
                />
              </label>
            </div>

            <div className="px-6 py-4 bg-[var(--bg-asphalt)] border-t border-[var(--line-dark)] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => savePreferences(false, false)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--ink-light)] bg-transparent border border-[var(--line-dark)] hover:bg-[var(--bg-paddock)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analytics, marketing)}
                className="px-5 py-2.5 text-xs sm:text-sm font-display font-bold text-[var(--ink-light)] bg-[var(--bg-paddock-elevated)] hover:bg-[var(--line-dark)] border border-[var(--line-dark)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Confirm My Choices
              </button>
              <button
                type="button"
                onClick={() => savePreferences(true, true)}
                className="px-5 py-2.5 text-xs sm:text-sm font-display font-bold text-[var(--ink-light)] bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] rounded-tr-xl transition-colors cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
