"use client";

import { useState } from "react";
import { Gauge, Zap, Percent, GraduationCap, ArrowRight } from "lucide-react";
import {
  KART_CLASSES,
  SIM_RATES,
  PROMOS,
  ACADEMY_PROGRAMS,
  formatPHP,
  type BranchId,
} from "@/data/ekartData";

interface PricingAndProgramsProps {
  onJumpToBooking: (mode: "race" | "sim" | "event", branch?: BranchId) => void;
}

export function PricingAndPrograms({ onJumpToBooking }: PricingAndProgramsProps) {
  const [rateBranch, setRateBranch] = useState<BranchId>("sm-north");

  return (
    <>
      {/* SECTION: Kart Rates & Promos (Light Pit Grey) */}
      <section
        id="rates"
        aria-labelledby="rates-heading"
        className="bg-[var(--bg-pit-white)] text-[var(--ink-dark)] border-y border-[var(--line-light)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-bold text-[var(--f1-red)] mb-1">
                Transparent Session Packages
              </p>
              <h2
                id="rates-heading"
                className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
              >
                Kart Fleet &amp; Track Rates
              </h2>
            </div>

            {/* Branch Switcher */}
            <div
              role="tablist"
              aria-label="Select branch for rates"
              className="inline-flex bg-[var(--bg-pure-white)] p-1 rounded-tr-xl border border-[var(--line-light)] self-start shadow-xs"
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
                      : "text-[var(--ink-dark-muted)] hover:text-[var(--ink-dark)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Kart Package Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KART_CLASSES.map((kart) => {
              const prices = kart.prices[rateBranch];
              return (
                <article
                  key={kart.id}
                  className="bg-[var(--bg-pure-white)] f1-frame-light p-6 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[var(--f1-red)]">{kart.tag}</span>
                      <Zap className="w-4 h-4 text-[var(--f1-red)]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-black text-2xl text-[var(--ink-dark)]">
                      {kart.name}
                    </h3>
                    <p className="text-xs text-[var(--ink-dark-muted)] mt-1">
                      {kart.heightLimit} · {kart.weightLimit}
                    </p>
                    <p className="text-sm text-[var(--ink-dark-muted)] mt-3 leading-relaxed">
                      {kart.notes}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--line-light)]">
                    {prices ? (
                      <>
                        <dl className="space-y-2.5 text-sm">
                          <div className="flex items-center justify-between">
                            <dt className="text-[var(--ink-dark-muted)]">1 Ride (7 mins)</dt>
                            <dd className="font-display font-bold text-lg text-[var(--ink-dark)] tabular-nums">
                              {formatPHP(prices[1])}
                            </dd>
                          </div>
                          <div className="flex items-center justify-between">
                            <dt className="text-[var(--ink-dark-muted)]">2 Ride Package</dt>
                            <dd className="font-display font-bold text-lg text-[var(--ink-dark)] tabular-nums">
                              {formatPHP(prices[2])}
                            </dd>
                          </div>
                          <div className="flex items-center justify-between">
                            <dt className="text-[var(--ink-dark)] font-semibold">
                              3 Ride Package (Popular)
                            </dt>
                            <dd className="font-display font-black text-xl text-[var(--f1-red)] tabular-nums">
                              {formatPHP(prices[3])}
                            </dd>
                          </div>
                        </dl>
                        <button
                          type="button"
                          onClick={() => onJumpToBooking("race", rateBranch)}
                          className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[var(--bg-carbon)] hover:bg-[var(--f1-red)] text-[var(--ink-light)] font-display font-bold text-sm py-2.5 rounded-tr-xl transition-colors cursor-pointer"
                        >
                          Reserve This Kart
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <div className="py-4 text-sm text-[var(--ink-dark-muted)]">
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

          {/* Active Promos Strip */}
          <div className="mt-12 pt-10 border-t border-[var(--line-light)]">
            <div className="flex items-center gap-2 mb-5">
              <Percent className="w-5 h-5 text-[var(--f1-red)]" aria-hidden="true" />
              <h3 className="font-display font-black text-2xl text-[var(--ink-dark)]">
                Active Track Promos &amp; Discounts
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PROMOS.map((promo) => (
                <div
                  key={promo.title}
                  className="bg-[var(--bg-pure-white)] border border-[var(--line-light)] p-4 rounded-tr-xl shadow-xs"
                >
                  <span className="inline-block text-xs font-bold bg-[var(--f1-red)] text-[var(--ink-light)] px-2 py-0.5 rounded mb-2">
                    {promo.badge}
                  </span>
                  <h4 className="font-display font-bold text-base text-[var(--ink-dark)]">
                    {promo.title}
                  </h4>
                  <p className="text-xs text-[var(--ink-dark-muted)] mt-1.5 leading-relaxed">
                    {promo.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Full-Motion Simulator Center (Pure White) */}
      <section
        id="sim-center"
        aria-labelledby="sim-heading"
        className="bg-[var(--bg-pure-white)] text-[var(--ink-dark)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--f1-red)]">
                <Gauge className="w-4 h-4" aria-hidden="true" />
                SM North EDSA Exclusive
              </div>
              <h2
                id="sim-heading"
                className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
              >
                Full-Motion Driving Simulator Center
              </h2>
              <p className="text-[var(--ink-dark-muted)] text-base leading-relaxed">
                The multi-platform full-motion simulator center in the Philippines — built for driving lessons, race craft practice, and local Philippine circuits including Clark, Batangas, and Tarlac on Assetto Corsa, plus F1 23, Dirt Rally, Forza, Project Cars, and iRacing.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[var(--bg-pit-white)] border border-[var(--line-light)] p-4 rounded-tr-xl">
                  <p className="text-xs font-bold text-[var(--f1-red)]">Adult Rate (Base)</p>
                  <ul className="mt-2 space-y-1 text-sm tabular-nums text-[var(--ink-dark)]">
                    {SIM_RATES.adult.map((r) => (
                      <li key={r.duration} className="flex justify-between">
                        <span className="text-[var(--ink-dark-muted)]">{r.duration}</span>
                        <span className="font-bold">{formatPHP(r.basePrice)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[var(--bg-pit-white)] border border-[var(--line-light)] p-4 rounded-tr-xl">
                  <p className="text-xs font-bold text-[var(--f1-red)]">Junior Rate (Base)</p>
                  <ul className="mt-2 space-y-1 text-sm tabular-nums text-[var(--ink-dark)]">
                    {SIM_RATES.junior.map((r) => (
                      <li key={r.duration} className="flex justify-between">
                        <span className="text-[var(--ink-dark-muted)]">{r.duration}</span>
                        <span className="font-bold">{formatPHP(r.basePrice)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[var(--ink-dark-muted)]">
                Add <strong className="text-[var(--ink-dark)]">+{formatPHP(SIM_RATES.motionAddOn)}</strong> to activate full hydraulic motion platform. Beginners start on spec Miatas.
              </p>

              <button
                type="button"
                onClick={() => onJumpToBooking("sim", "sm-north")}
                className="inline-flex items-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold px-6 py-3 rounded-tr-xl transition-colors cursor-pointer"
              >
                Book a Simulator Session
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden f1-frame-red bg-[var(--bg-carbon)] shadow-md">
                <img
                  src="/images/sim-center.jpg"
                  alt="Full-motion racing simulator cockpit with triple curved displays and direct-drive wheel"
                  className="w-full aspect-[16/10] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Cadet Driving School, Summer Program & Yearly Membership */}
      <section
        id="academy"
        aria-labelledby="academy-heading"
        className="bg-[var(--bg-pit-white)] text-[var(--ink-dark)] border-t border-[var(--line-light)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold text-[var(--f1-red)] flex items-center gap-1.5 mb-1">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                Driver Development &amp; Memberships
              </p>
              <h2
                id="academy-heading"
                className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
              >
                Cadet Academy &amp; Yearly Pass
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--ink-dark-muted)] max-w-md">
              Structured classroom and on-track coaching starting from age 4, plus annual memberships for regular karters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACADEMY_PROGRAMS.map((prog) => (
              <article
                key={prog.name}
                className="bg-[var(--bg-pure-white)] f1-frame-light p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-xs font-bold text-[var(--f1-red)]">{prog.schedule}</span>
                  <h3 className="font-display font-black text-2xl text-[var(--ink-dark)] mt-1">
                    {prog.name}
                  </h3>
                  <p className="text-sm text-[var(--ink-dark-muted)] mt-2 leading-relaxed">
                    {prog.includes}
                  </p>
                </div>

                <dl className="mt-5 pt-4 border-t border-[var(--line-light)] space-y-2 text-sm">
                  {prog.rates.map((r) => (
                    <div key={r.label} className="flex items-center justify-between gap-4">
                      <dt className="text-[var(--ink-dark-muted)]">{r.label}</dt>
                      <dd className="font-display font-bold text-base text-[var(--ink-dark)] tabular-nums">
                        {r.price}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
