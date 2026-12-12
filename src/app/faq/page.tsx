import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FAQS, CONTACT } from "@/data/ekartData";

export const metadata: Metadata = {
  title: "Driver Briefing & FAQs | EKartRaceway",
  description:
    "Frequently asked questions about EKartRaceway attire, height and weight limits, 7-minute sessions, RaceFacer registration, safety rules, and payments.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-asphalt)] text-[var(--ink-light)]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[var(--bg-carbon)] border-b border-[var(--line-dark)] py-14 sm:py-16">
          <div className="mx-auto max-w-[1000px] px-4 sm:px-6 space-y-3">
            <p className="text-sm font-bold text-[var(--f1-red)]">
              Driver Briefing
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-[var(--ink-light)] tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-light-muted)] max-w-2xl">
              Everything you need to know before arriving at SM North EDSA or EastGate Antipolo — what to wear, height and weight limits, lap timing, and payment options.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-[var(--bg-asphalt)]">
          <div className="mx-auto max-w-[1000px] px-4 sm:px-6 space-y-10">
            <div className="space-y-3.5">
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="group bg-[var(--bg-carbon)] border border-[var(--line-dark)] rounded-tr-xl"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-display font-bold text-lg text-[var(--ink-light)] hover:text-[var(--f1-red)] transition-colors">
                    <span>{item.q}</span>
                    <span className="text-sm font-bold text-[var(--f1-red)] shrink-0">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-sm sm:text-base text-[var(--ink-light-muted)] leading-relaxed border-t border-[var(--line-dark)] pt-4">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>

            <div className="bg-[var(--bg-carbon)] f1-frame-red p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h2 className="font-display font-black text-2xl text-[var(--ink-light)]">
                  Ready to hit the track?
                </h2>
                <p className="text-sm text-[var(--ink-light-muted)]">
                  Reserve your slot on the 28-day calendar or contact Race Control at {CONTACT.phone} / {CONTACT.mobile}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-6 py-3 rounded-tr-xl transition-colors"
                >
                  Book a Track Slot
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center justify-center bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] text-[var(--ink-light)] border border-[var(--line-dark)] font-semibold text-sm px-5 py-3 rounded-tr-xl transition-colors"
                >
                  Track Rules &amp; Terms
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
