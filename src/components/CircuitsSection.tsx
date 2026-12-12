"use client";

import { MapPin, Clock, ArrowUpRight, Flag } from "lucide-react";
import { BRANCHES, type BranchId } from "@/data/ekartData";

interface CircuitsSectionProps {
  onSelectBranchToBook: (branch: BranchId) => void;
}

export function CircuitsSection({ onSelectBranchToBook }: CircuitsSectionProps) {
  return (
    <section
      id="circuits"
      aria-labelledby="circuits-heading"
      className="bg-[var(--bg-pure-white)] text-[var(--ink-dark)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-[var(--f1-red)] mb-1">
              Two Metro Manila & Rizal Circuits
            </p>
            <h2
              id="circuits-heading"
              className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
            >
              Circuit Telemetry & Hours
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-dark-muted)] max-w-md">
            100% electric indoor tracks with zero fumes, air-conditioned comfort, proprietary safety barriers, and RaceFacer lap timing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {(["sm-north", "antipolo"] as BranchId[]).map((id) => {
            const b = BRANCHES[id];
            return (
              <article
                key={b.id}
                className="bg-[var(--bg-pure-white)] f1-frame-light p-6 sm:p-8 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--line-light)]">
                    <div>
                      <span className="inline-block text-xs font-bold text-[var(--f1-red)] mb-1">
                        {b.code} · {b.city}
                      </span>
                      <h3 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-dark)]">
                        {b.name}
                      </h3>
                      <p className="text-sm text-[var(--ink-dark-muted)] mt-1 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[var(--f1-red)] shrink-0" aria-hidden="true" />
                        {b.address}
                      </p>
                    </div>
                    <span className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-dark)] tabular-nums shrink-0">
                      {b.trackLengthMeters}m
                    </span>
                  </div>

                  {/* F1 Circuit Telemetry Grid */}
                  <dl className="grid grid-cols-3 gap-4 py-5 border-b border-[var(--line-light)]">
                    <div>
                      <dt className="text-xs text-[var(--ink-dark-muted)]">Layout</dt>
                      <dd className="font-display font-bold text-base sm:text-lg text-[var(--ink-dark)] mt-0.5">
                        {b.turns}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--ink-dark-muted)]">Session Length</dt>
                      <dd className="font-display font-bold text-base sm:text-lg text-[var(--ink-dark)] tabular-nums mt-0.5">
                        {b.sessionMinutes} Minutes
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--ink-dark-muted)]">Pace Benchmark</dt>
                      <dd className="font-display font-bold text-base sm:text-lg text-[var(--ink-dark)] tabular-nums mt-0.5">
                        {b.lapBenchmark}
                      </dd>
                    </div>
                  </dl>

                  {/* Operating Hours & Highlights */}
                  <div className="py-5 space-y-2">
                    <p className="text-xs font-bold text-[var(--ink-dark-muted)] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[var(--f1-red)]" aria-hidden="true" />
                      Drive Hours
                    </p>
                    <ul className="space-y-1 text-sm text-[var(--ink-dark)]">
                      {b.hoursDetail.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="text-xs text-[var(--ink-dark-muted)] pt-2">
                      Weekday +20% Ride Time Promo: {b.weekdayPromoHours}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-light)]">
                  <button
                    type="button"
                    onClick={() => onSelectBranchToBook(b.id)}
                    className="inline-flex items-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors"
                  >
                    <Flag className="w-4 h-4" aria-hidden="true" />
                    Book {b.shortName}
                  </button>
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--ink-dark)] hover:text-[var(--f1-red)] transition-colors"
                  >
                    Directions
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
