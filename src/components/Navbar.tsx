"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT } from "@/data/ekartData";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Booking", href: "/book" },
  { label: "Karts", href: "/karts" },
  { label: "Circuits", href: "/#circuits" },
  { label: "Sim Center", href: "/#sim-center" },
  { label: "Pinoy Cup", href: "/#pinoy-cup" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Asphalt Telemetry Strip */}
      <div className="bg-[var(--bg-asphalt)] border-b border-[var(--line-dark)] text-[var(--ink-light-muted)] text-xs">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap">
            <span className="text-[var(--ink-light)] font-medium">
              SM North EDSA · 10AM–10PM Daily
            </span>
            <span className="hidden md:inline">
              EastGate Antipolo · Tue–Sun
            </span>
            <span className="hidden lg:inline">
              Pinoy Cup Series · Last Wed of Month, 6–9 PM
            </span>
          </div>
          <a
            href={CONTACT.racefacerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors shrink-0 font-semibold"
          >
            RaceFacer Check-In
          </a>
        </div>
      </div>

      {/* All-Black F1 Carbon Main Nav */}
      <nav
        aria-label="Primary navigation"
        className="bg-[var(--bg-carbon)] text-[var(--ink-light)] border-b-4 border-[var(--f1-red)] shadow-xl"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="EKartRaceway Home"
            className="inline-flex items-center gap-2.5 shrink-0 group"
          >
            <span className="inline-flex items-center justify-center bg-[var(--f1-red)] text-[var(--ink-light)] font-display font-black italic text-lg px-2.5 py-0.5 rounded-tr-lg tracking-tight">
              EK
            </span>
            <span className="font-display font-black italic text-xl sm:text-2xl tracking-tight text-[var(--ink-light)] group-hover:text-[var(--f1-red)] transition-colors">
              EKARTRACEWAY
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="px-3.5 py-2 rounded-md text-sm font-bold text-[var(--ink-light)] hover:text-[var(--f1-red)] hover:bg-[var(--bg-paddock)] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden sm:inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors"
            >
              Book a Race
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              className="lg:hidden inline-flex items-center justify-center px-3.5 py-2 rounded-md bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] text-xs font-bold text-[var(--ink-light)] transition-colors cursor-pointer"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden bg-[var(--bg-asphalt)] border-t border-[var(--line-dark)] px-4 py-4"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 rounded-md text-base font-bold text-[var(--ink-light)] hover:text-[var(--f1-red)] hover:bg-[var(--bg-paddock)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold py-3 rounded-tr-xl transition-colors"
                >
                  Book a Race Now
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
