"use client";

import Link from "next/link";
import { CONTACT, BRANCHES } from "@/data/ekartData";
import { openCookieSettings } from "@/components/CookieConsent";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-asphalt)] text-[var(--ink-light-muted)] border-t-4 border-[var(--f1-red)] py-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[var(--line-dark)]">
          <div className="space-y-2.5">
            <Link
              href="/"
              aria-label="EKartRaceway Home"
              className="inline-flex items-center gap-2.5 group"
            >
              <span className="inline-flex items-center justify-center bg-[var(--f1-red)] text-[var(--ink-light)] font-display font-black italic text-base px-2.5 py-0.5 rounded-tr-lg tracking-tight">
                EK
              </span>
              <span className="font-display font-black italic text-xl tracking-tight text-[var(--ink-light)] group-hover:text-[var(--f1-red)] transition-colors">
                EKARTRACEWAY
              </span>
            </Link>
            <p className="text-xs text-[var(--ink-light-muted)]">
              Operated by {CONTACT.bdoAccountName}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
              {BRANCHES["sm-north"].name}
            </h3>
            <p>{BRANCHES["sm-north"].address}</p>
            <p>{BRANCHES["sm-north"].hoursSummary}</p>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
              {BRANCHES.antipolo.name}
            </h3>
            <p>{BRANCHES.antipolo.address}</p>
            <p>{BRANCHES.antipolo.hoursSummary}</p>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
              Race Control
            </h3>
            <p>{CONTACT.phone} / {CONTACT.mobile}</p>
            <p>{CONTACT.email}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2026 EKartRaceway. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/book"
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors"
            >
              Online Booking
            </Link>
            <Link
              href="/karts"
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors"
            >
              Karts &amp; Rates
            </Link>
            <Link
              href="/faq"
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/privacy-policy"
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors"
            >
              Track Rules &amp; Terms
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="font-semibold text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
