"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  KART_CLASSES,
  PROMOS,
  formatPHP,
  type BranchId,
} from "@/data/ekartData";

const BSR_TECH_SPECS = [
  { label: "Chassis", value: "BSR 2.0 Leisure (Chromoly steel 32 × 2 mm)" },
  { label: "Bodywork", value: "ABS plastic (4–5 mm)" },
  { label: "Impact Protection", value: "10 mm PE plastic + 30 mm polyurethane shock absorbers" },
  { label: "Battery Pack", value: "35Ah / 48V Li-Ion (30+ min autonomy)" },
  { label: "QSB System", value: "Quick Swap Battery System (30-second swap)" },
  { label: "Top Speed Capability", value: "Up to 90 km/hr" },
  { label: "Safety Sensors", value: "Overheating & braking telemetry sensors" },
  { label: "Charger", value: "AC/DC 1.5 kW (110–240V)" },
  { label: "Braking System", value: "Righetti hydraulic, 20 mm rear disc" },
  { label: "Rear Axle", value: "30 × 1000 mm" },
  { label: "Transmission", value: "Timing belt (30 × 1000 × M8)" },
  { label: "Rims", value: "Alloy (standard)" },
  { label: "Total Kart Weight", value: "135 kg (including battery)" },
];

const FLEET_PROMOS = [
  ...PROMOS,
  {
    title: "TikTok Tuesday",
    badge: "20% Off",
    detail:
      "Show that you shared your EKartRaceway experience on TikTok within the past 30 days for 20% off 1 or 2-ride sessions.",
  },
];

const KART_PHOTOS: Record<string, { src: string; alt: string }> = {
  adult: {
    src: "/images/karts/kart-3.jpg",
    alt: "EKartRaceway Adult BSR 2.0 electric go-karts lined up inside the SM North EDSA circuit",
  },
  junior: {
    src: "/images/karts/kart-1.jpg",
    alt: "Young racer in helmet and racing suit driving an EKartRaceway Junior electric kart",
  },
  "two-seater": {
    src: "/images/karts/kart-4.jpg",
    alt: "EKartRaceway dual-control 2-seater electric karts number 88 and 89 with twin steering wheels",
  },
};

export default function KartsPage() {
  const [rateBranch, setRateBranch] = useState<BranchId>("sm-north");

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-asphalt)] text-[var(--ink-light)]">
      <Navbar />

      <main className="flex-1">
        {/* 1. F1 TEAM-STYLE HERO BANNER (Ferrari /en/teams/ferrari architecture with official BSR 2.0 livery render) */}
        <section
          aria-labelledby="karts-hero-heading"
          className="relative overflow-hidden bg-[var(--bg-carbon)] border-b-4 border-[var(--f1-red)]"
        >
          <div
            className="absolute inset-0 opacity-35"
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(125deg, #e10600 0%, rgba(225,6,0,0.45) 28%, rgba(21,21,30,0.95) 68%, #0f0f14 100%)",
            }}
          />

          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs sm:text-sm font-bold text-[var(--f1-red)]">
                  EKARTRACEWAY FACTORY FLEET · BSR 2.0 PLATFORM
                </p>
                <h1
                  id="karts-hero-heading"
                  className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[var(--ink-light)] tracking-tight leading-[1.02]"
                >
                  Electrifying Speed. Built on BSR 2.0.
                </h1>
                <p className="text-sm sm:text-base text-[var(--ink-light-muted)] max-w-xl leading-relaxed">
                  Chromoly steel chassis, Righetti hydraulic brakes, 48V Li-Ion power, and zero exhaust fumes — engineered for high-G indoor circuits at SM North EDSA and EastGate Antipolo.
                </p>

                {/* Headline Telemetry Strip */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[var(--line-dark)]">
                  <div>
                    <dt className="text-[11px] font-semibold text-[var(--ink-light-muted)]">
                      TOP SPEED
                    </dt>
                    <dd className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)] tabular-nums">
                      90 km/h
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[var(--ink-light-muted)]">
                      POWER UNIT
                    </dt>
                    <dd className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)] tabular-nums">
                      48V Li-Ion
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[var(--ink-light-muted)]">
                      BATTERY SWAP
                    </dt>
                    <dd className="font-display font-black text-2xl sm:text-3xl text-[var(--f1-red)] tabular-nums">
                      30 sec
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[var(--ink-light-muted)]">
                      KART WEIGHT
                    </dt>
                    <dd className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)] tabular-nums">
                      135 kg
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden f1-frame-red bg-[var(--bg-asphalt)] shadow-2xl">
                  <img
                    src="/images/karts/kart-5.jpg"
                    alt="Official EKartRaceway BSR 2.0 electric racing kart chassis with team livery"
                    className="w-full aspect-[16/10] object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FLEET LINEUP & RATES (F1 Team Drivers-style numbered cards) */}
        <section
          aria-labelledby="lineup-heading"
          className="bg-[var(--bg-asphalt)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line-dark)] pb-6">
              <div>
                <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
                  3 Electric Kart Classes · 7-Minute Timed Heats
                </p>
                <h2
                  id="lineup-heading"
                  className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-light)] tracking-tight"
                >
                  Fleet Lineup &amp; Session Rates
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select branch for kart rates"
                className="inline-flex bg-[var(--bg-carbon)] p-1 rounded-tr-xl border border-[var(--line-dark)] self-start"
              >
                {(
                  [
                    { id: "sm-north" as const, label: "SM North EDSA (315m)" },
                    { id: "antipolo" as const, label: "EastGate Antipolo (135m)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={rateBranch === tab.id}
                    onClick={() => setRateBranch(tab.id)}
                    className={`px-4 py-2 text-sm font-display font-bold rounded-tr-lg transition-colors cursor-pointer ${
                      rateBranch === tab.id
                        ? "bg-[var(--f1-red)] text-[var(--ink-light)]"
                        : "text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {KART_CLASSES.map((kart, idx) => {
                const prices = kart.prices[rateBranch];
                const numberCode = String(idx + 1).padStart(2, "0");
                const photo = KART_PHOTOS[kart.id];
                return (
                  <article
                    key={kart.id}
                    className="group bg-[var(--bg-carbon)] f1-frame-dark overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {photo && (
                        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-asphalt)]">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 bg-[var(--bg-asphalt)]/90 text-[var(--f1-red)] font-display font-black text-2xl px-2.5 py-0.5 rounded-tr-lg tabular-nums">
                            {numberCode}
                          </span>
                        </div>
                      )}

                      <div className="p-6 sm:p-7 space-y-3">
                        <span className="block text-xs font-bold text-[var(--f1-red)]">
                          {kart.tag}
                        </span>
                        <h3 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)]">
                          {kart.name}
                        </h3>
                        <p className="text-xs font-bold text-[var(--ink-light-muted)]">
                          {kart.heightLimit} · {kart.weightLimit}
                        </p>
                        <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                          {kart.notes}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-5 border-t border-[var(--line-dark)]">
                      {prices ? (
                        <>
                          <dl className="space-y-2.5 text-sm">
                            <div className="flex items-center justify-between">
                              <dt className="text-[var(--ink-light-muted)]">1 Ride (7 mins)</dt>
                              <dd className="font-display font-bold text-lg text-[var(--ink-light)] tabular-nums">
                                {formatPHP(prices[1])}
                              </dd>
                            </div>
                            <div className="flex items-center justify-between">
                              <dt className="text-[var(--ink-light-muted)]">2 Ride Package</dt>
                              <dd className="font-display font-bold text-lg text-[var(--ink-light)] tabular-nums">
                                {formatPHP(prices[2])}
                              </dd>
                            </div>
                            <div className="flex items-center justify-between">
                              <dt className="text-[var(--ink-light)] font-semibold">
                                3 Ride Package (Popular)
                              </dt>
                              <dd className="font-display font-black text-2xl text-[var(--f1-red)] tabular-nums">
                                {formatPHP(prices[3])}
                              </dd>
                            </div>
                          </dl>
                          <Link
                            href={`/book?branch=${rateBranch}&mode=race`}
                            className="mt-6 w-full inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm py-3 rounded-tr-xl transition-colors"
                          >
                            Book This Kart
                          </Link>
                        </>
                      ) : (
                        <div className="py-4 text-sm text-[var(--ink-light-muted)]">
                          Available exclusively at{" "}
                          <button
                            type="button"
                            onClick={() => setRateBranch("sm-north")}
                            className="text-[var(--f1-red)] font-semibold underline underline-offset-4 cursor-pointer"
                          >
                            SM North EDSA
                          </button>
                          .
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. F1 TEAM PROFILE, OFFICIAL BSR VIDEO & TECHNICAL SPECIFICATION TABLE */}
        <section
          aria-labelledby="specs-heading"
          className="bg-[var(--bg-carbon)] border-y border-[var(--line-dark)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-12">
            {/* Official EKartRaceway /karts/ Video + Paddock Photo Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-[var(--bg-asphalt)] f1-frame-red overflow-hidden">
                <div className="aspect-video w-full">
                  <iframe
                    title="EKartRaceway BSR Electric Karts Official Video"
                    src="https://www.youtube-nocookie.com/embed/_KcRyyHdFM0?rel=0&modestbranding=1"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
              <div className="lg:col-span-5 bg-[var(--bg-asphalt)] f1-frame-dark overflow-hidden flex flex-col justify-between">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/karts/kart-2.jpg"
                    alt="EKartRaceway indoor pit lane, helmet wall, and electric kart grid"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-xs font-bold text-[var(--f1-red)]">
                    SM NORTH EDSA PIT LANE
                  </span>
                  <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                    Full indoor paddock with sanitized helmets, balaclavas, RaceFacer timing displays, and quick-swap charging bays.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left 5 cols: Editorial "Why We Chose BSR" */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
                    Engineering Profile
                  </p>
                  <h2
                    id="specs-heading"
                    className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-light)] tracking-tight"
                  >
                    Why We Chose BSR 2.0
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-light-muted)] leading-relaxed">
                  Some still think electric karts or BSR platforms do not belong on the pathway to serious motorsport. Come test and compare your pace against passionate drivers on our multi-level circuit and join our monthly Pinoy Cup series.
                </p>

                <p className="text-sm sm:text-base text-[var(--ink-light-muted)] leading-relaxed">
                  Electric propulsion delivers instant torque out of tight hairpins with zero exhaust fumes, minimal noise, remote speed safety controls, and a 30-second Quick Swap Battery system that keeps track sessions running back-to-back.
                </p>

                <div className="bg-[var(--bg-paddock)] f1-frame-red p-6 space-y-3">
                  <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                    Driver Fit Guidelines
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-light-muted)]">
                    <li>
                      <strong className="text-[var(--ink-light)]">Junior Karts:</strong> Fits young drivers from 48&quot; (4 ft) up to 5&apos;2&quot;–5&apos;4&quot; and 40–50 kg.
                    </li>
                    <li>
                      <strong className="text-[var(--ink-light)]">Adult Karts:</strong> Minimum height 5&apos;0&quot; up to 6&apos;4&quot; and ~100 kg limit.
                    </li>
                    <li>
                      <strong className="text-[var(--ink-light)]">2-Seater Dual Control:</strong> Up to 150 kg combined. Controlling driver needs a valid driver&apos;s license or rides with our licensed staff.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right 7 cols: Clean F1 Technical Spec Table */}
              <div className="lg:col-span-7 bg-[var(--bg-asphalt)] f1-frame-dark p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[var(--line-dark)] pb-4 mb-2">
                  <h3 className="font-display font-black text-2xl text-[var(--ink-light)]">
                    BSR 2.0 Technical Specifications
                  </h3>
                  <span className="text-xs font-bold text-[var(--f1-red)]">
                    OFFICIAL SPEC SHEET
                  </span>
                </div>

                <dl className="divide-y divide-[var(--line-dark)]">
                  {BSR_TECH_SPECS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-4 text-xs sm:text-sm font-bold text-[var(--ink-light-muted)]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-sm sm:text-base font-semibold text-[var(--ink-light)] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ACTIVE TRACK PROMOS (Including TikTok Tuesday) */}
        <section
          aria-labelledby="karts-promos-heading"
          className="bg-[var(--bg-asphalt)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
                  Ways to Save on Track Time
                </p>
                <h2
                  id="karts-promos-heading"
                  className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-light)] tracking-tight"
                >
                  Active Track Promos &amp; Discounts
                </h2>
              </div>
              <Link
                href="/book"
                className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-6 py-3 rounded-tr-xl transition-colors self-start"
              >
                Open 28-Day Booking Calendar
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FLEET_PROMOS.map((promo) => (
                <div
                  key={promo.title}
                  className="bg-[var(--bg-carbon)] f1-frame-dark p-6 space-y-2"
                >
                  <span className="inline-block text-xs font-bold bg-[var(--f1-red)] text-[var(--ink-light)] px-2.5 py-0.5 rounded">
                    {promo.badge}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--ink-light)]">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                    {promo.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[var(--ink-light-muted)] mt-8">
              No combination of promos or discounts. Pick the best discount available on the day of your visit. Packages are individual, non-transferable, and must be consumed on the date of purchase.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
