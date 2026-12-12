"use client";

import { Trophy, ChevronDown, ExternalLink } from "lucide-react";
import { FAQS, CONTACT } from "@/data/ekartData";
import { Footer } from "@/components/Footer";

interface PinoyCupAndFaqProps {
  onBookEvent: () => void;
}

export function PinoyCupAndFaq({ onBookEvent }: PinoyCupAndFaqProps) {
  return (
    <>
      {/* SECTION: Pinoy Cup Monthly Series (Light Mode with F1 Red Frame) */}
      <section
        id="pinoy-cup"
        aria-labelledby="pinoy-cup-heading"
        className="bg-[var(--bg-pure-white)] text-[var(--ink-dark)] border-t border-[var(--line-light)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="relative overflow-hidden f1-frame-red bg-[var(--bg-pit-white)] shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--f1-red)]">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  12-Part Championship Series · SM North EDSA
                </div>
                <h2
                  id="pinoy-cup-heading"
                  className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
                >
                  Pinoy Cup Monthly Series
                </h2>
                <p className="text-[var(--ink-dark-muted)] text-base leading-relaxed">
                  Held every last Wednesday of the month from 6:00 PM to 9:00 PM at SM North EDSA. Points accumulate across all 12 rounds toward the Year-End Championship Race with cash prizes and sponsored rewards.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="bg-[var(--bg-pure-white)] border border-[var(--line-light)] p-4 rounded-tr-xl">
                    <span className="block text-xs font-bold text-[var(--f1-red)]">Junior Kart</span>
                    <span className="block text-sm font-bold text-[var(--ink-dark)] mt-1">
                      3 Side-by-Side Heats
                    </span>
                    <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                      Up to 40 kg · 5&apos;2&quot; limit
                    </span>
                  </div>
                  <div className="bg-[var(--bg-pure-white)] border border-[var(--line-light)] p-4 rounded-tr-xl">
                    <span className="block text-xs font-bold text-[var(--f1-red)]">Adult Kart</span>
                    <span className="block text-sm font-bold text-[var(--ink-dark)] mt-1">
                      Time Trials &amp; Sim Races
                    </span>
                    <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                      Practice, Qualifying &amp; Time Trial
                    </span>
                  </div>
                  <div className="bg-[var(--bg-pure-white)] border border-[var(--line-light)] p-4 rounded-tr-xl">
                    <span className="block text-xs font-bold text-[var(--f1-red)]">3 Skill Classes</span>
                    <span className="block text-sm font-bold text-[var(--ink-dark)] mt-1">
                      Beginner · Inter · Adv
                    </span>
                    <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                      Regular 3-ride package entry
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onBookEvent}
                    className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold px-6 py-3 rounded-tr-xl transition-colors cursor-pointer"
                  >
                    Book Corporate / Group Race
                  </button>
                  <a
                    href={CONTACT.racefacerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--bg-pure-white)] hover:bg-[var(--bg-surface-subtle)] text-[var(--ink-dark)] border border-[var(--line-light)] font-semibold px-5 py-3 rounded-tr-xl transition-colors"
                  >
                    Pre-Register on RaceFacer
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px]">
                <img
                  src="/images/grid-og.jpg"
                  alt="Electric go-karts lined up on the starting grid beneath glowing red race start lights"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Race Briefing / FAQs */}
      <section
        id="faqs"
        aria-labelledby="faqs-heading"
        className="bg-[var(--bg-pit-white)] border-t border-[var(--line-light)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-sm font-bold text-[var(--f1-red)] mb-1">
              Driver Briefing
            </p>
            <h2
              id="faqs-heading"
              className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-dark)] tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-tr-xl shadow-xs"
              >
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-display font-bold text-lg text-[var(--ink-dark)] hover:text-[var(--f1-red)] transition-colors">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="w-5 h-5 text-[var(--f1-red)] shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 text-sm sm:text-base text-[var(--ink-dark-muted)] leading-relaxed border-t border-[var(--line-light)] pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
