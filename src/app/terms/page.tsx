import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CONTACT } from "@/data/ekartData";

export const metadata: Metadata = {
  title: "Track Rules, Safety Waiver & Booking Terms | EKartRaceway",
  description:
    "Official EKartRaceway driver safety rules, height and weight guidelines, cancellation terms, and booking policies for SM North EDSA and EastGate Antipolo.",
};

export default function TermsPage() {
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
              Circuit Regulations &amp; Booking Terms
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-[var(--ink-light)] tracking-tight">
              Track Rules &amp; Booking Terms
            </h1>
            <p className="text-sm text-[var(--ink-light-muted)]">
              Applies to all sessions, classes, and private events at SM North EDSA and EastGate Antipolo.
            </p>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-[var(--ink-light-muted)] leading-relaxed">
            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                1. Attire &amp; Safety Requirements
              </h2>
              <p>
                Closed-toe shoes or sneakers are mandatory on track (closed-toe Crocs are available for rent on-site for guests arriving in heels or flip-flops). Long hair must be tied back securely. Helmets and balaclava head socks are included with every ride session.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                2. Non-Contact Racing &amp; Black Flag Policy
              </h2>
              <p>
                EKartRaceway enforces respectful, non-contact driving. Because indoor circuits have tight technical corners with no run-off area, bumping, reckless driving, or ignoring track stewards results in a black flag and immediate session termination without refund. Drivers are responsible for intentional damage to karts or track equipment.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                3. Kart Eligibility &amp; 2-Seater Driver License
              </h2>
              <p>
                Junior Karts accommodate drivers up to 5&apos;2&quot; and 40 kg (typically starting around ages 4–5 who can reach the pedals and follow instructions). Adult Karts accommodate up to 6&apos;4&quot; and 100 kg. For the SM North EDSA 2-Seater Kart (up to 150 kg combined), the controlling driver must present a valid driver&apos;s license or ride with an EKartRaceway instructor.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                4. Packages, Promos &amp; Cancellations
              </h2>
              <p>
                Discounted 1, 2, or 3-ride packages are individual, non-transferable, and must be used on the date of purchase. Promos cannot be combined. For prepaid Cadet classes and Racing Clinics, cancellations on the day of class forfeit a 30% deposit; rescheduling will be set to the earliest available date. All prices are subject to change without prior notice.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[var(--ink-light)]">
                5. Questions &amp; Event Coordination
              </h2>
              <p>
                Contact Race Control at {CONTACT.phone}, Viber/SMS {CONTACT.mobile}, or{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-semibold text-[var(--ink-light)] underline underline-offset-4 hover:text-[var(--f1-red)]"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
