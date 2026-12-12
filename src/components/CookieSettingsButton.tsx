"use client";

import { openCookieSettings } from "@/components/CookieConsent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="inline-flex items-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors cursor-pointer"
    >
      Open Cookie Preference Center
    </button>
  );
}
