import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { CONTACT } from "@/data/ekartData";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy | EKartRaceway",
  description:
    "How EKartRaceway (SHW Entertainment Inc.) collects, uses, and protects your booking, lap-timing, and cookie data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-asphalt)] text-[var(--ink-light)]">
      <Navbar />

      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 space-y-10">
          <div className="space-y-4 pb-8 border-b border-[var(--line-dark)]">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--ink-light-muted)] hover:text-[var(--f1-red)] transition-colors"
            >
              Back to EKartRaceway
            </Link>
            <p className="text-sm font-bold text-[var(--f1-red)]">
              Data Privacy &amp; Cookie Notice
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-[var(--ink-light)] tracking-tight">
              Privacy &amp; Cookie Policy
            </h1>
            <p className="text-sm text-[var(--ink-light-muted)]">
              Effective Date: December 2026 · Operated by {CONTACT.bdoAccountName} (EKartRaceway SM North EDSA &amp; EastGate Antipolo)
            </p>
            <div className="pt-2">
              <CookieSettingsButton />
            </div>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-[var(--ink-light-muted)] leading-relaxed">
            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                1. Information We Collect
              </h2>
              <p>
                When you book a kart session, full-motion simulator slot, cadet driving class, or private track event, we collect your name, email address, mobile/Viber number, chosen branch, schedule, and event preferences. For Birthday, Senior Citizen, or 2-Seater driver verification, our circuit stewards may visually inspect a valid government ID or driver&apos;s license on-site.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                2. How We Use Your Data
              </h2>
              <p>
                We use your contact and booking details strictly to confirm track availability, coordinate private events and instructors, verify GCash or BDO deposit references, and communicate schedule updates. If you choose to register on RaceFacer for electronic lap timing, your lap telemetry and driver profile are governed by RaceFacer&apos;s privacy terms.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                3. Cookies We Use
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[var(--bg-paddock)] border border-[var(--line-dark)] p-4 rounded-tr-xl">
                  <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
                    Strictly Necessary
                  </h3>
                  <p className="text-xs mt-1.5">
                    Always active. Stores your cookie consent choice and keeps the booking calculator and branch selection functional.
                  </p>
                </div>
                <div className="bg-[var(--bg-paddock)] border border-[var(--line-dark)] p-4 rounded-tr-xl">
                  <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
                    Performance &amp; Telemetry
                  </h3>
                  <p className="text-xs mt-1.5">
                    Optional. Measures page load performance and which kart or event packages visitors explore most.
                  </p>
                </div>
                <div className="bg-[var(--bg-paddock)] border border-[var(--line-dark)] p-4 rounded-tr-xl">
                  <h3 className="font-display font-bold text-base text-[var(--ink-light)]">
                    Promos &amp; Attribution
                  </h3>
                  <p className="text-xs mt-1.5">
                    Optional. Tracks Pinoy Cup announcements, weekday promo effectiveness, and social sharing referrals.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                4. Your Rights Under the Philippine Data Privacy Act
              </h2>
              <p>
                Under Republic Act No. 10173 (Data Privacy Act of 2012), you have the right to access, correct, or request deletion of your personal booking records held by EKartRaceway. To exercise these rights or ask privacy questions, contact us at{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-semibold text-[var(--ink-light)] underline underline-offset-4 hover:text-[var(--f1-red)]"
                >
                  {CONTACT.email}
                </a>{" "}
                or call {CONTACT.phone}.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
