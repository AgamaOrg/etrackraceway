"use client";

import { useState } from "react";
import { BRANCHES, CONTACT } from "@/data/ekartData";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState("SM North EDSA");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-asphalt)] border-t border-[var(--line-dark)] text-[var(--ink-light)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-12">
        <div className="f1-frame-red pt-5 pr-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
              RACE CONTROL &amp; EVENT INQUIRIES
            </p>
            <h2
              id="contact-heading"
              className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-light)] tracking-tight"
            >
              Contact Us
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-light-muted)] max-w-sm">
            Questions about group heats, corporate rentals, or cadet classes? Reach our team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 cols: Direct Contact Details & Mall Access Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--bg-carbon)] f1-frame-dark p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-bold text-[var(--f1-red)]">DIRECT LINES</p>
                <p className="font-display font-black text-2xl text-[var(--ink-light)] tabular-nums mt-1">
                  {CONTACT.phone}
                </p>
                <p className="text-sm text-[var(--ink-light-muted)] tabular-nums mt-0.5">
                  Mobile / Viber: {CONTACT.mobile}
                </p>
                <p className="text-sm text-[var(--ink-light-muted)] mt-0.5">
                  Email:{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-[var(--ink-light)] hover:text-[var(--f1-red)] underline underline-offset-4 transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--line-dark)] space-y-3 text-sm">
                <div>
                  <p className="font-display font-bold text-base text-[var(--ink-light)]">
                    {BRANCHES["sm-north"].name}
                  </p>
                  <p className="text-[var(--ink-light-muted)]">
                    {BRANCHES["sm-north"].address}
                  </p>
                  <p className="text-xs text-[var(--ink-light-muted)] mt-0.5">
                    {BRANCHES["sm-north"].hoursSummary}
                  </p>
                </div>

                <div className="pt-2">
                  <p className="font-display font-bold text-base text-[var(--ink-light)]">
                    {BRANCHES.antipolo.name}
                  </p>
                  <p className="text-[var(--ink-light-muted)]">
                    {BRANCHES.antipolo.address}
                  </p>
                  <p className="text-xs text-[var(--ink-light-muted)] mt-0.5">
                    {BRANCHES.antipolo.hoursSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* Official SM North EDSA Mall & Parking Access Map */}
            <details className="bg-[var(--bg-carbon)] border border-[var(--line-dark)] rounded-tr-xl overflow-hidden">
              <summary className="px-5 py-3.5 text-xs font-bold text-[var(--ink-light)] hover:text-[var(--f1-red)] cursor-pointer list-none flex items-center justify-between transition-colors">
                <span>SM North EDSA Mall &amp; 3F Parking Access Map</span>
                <span className="text-[var(--f1-red)]">+</span>
              </summary>
              <div className="bg-[var(--bg-pure-white)] p-2 border-t border-[var(--line-dark)]">
                <img
                  src="/images/home/sm-north-map.jpg"
                  alt="SM City North EDSA mall and 3rd level parking garage access map to EKartRaceway"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </details>
          </div>

          {/* Right 7 cols: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-[var(--bg-carbon)] f1-frame-dark p-6 sm:p-8">
            {sent ? (
              <div className="py-8 space-y-4">
                <p className="text-xs font-bold text-[var(--signal-green)]">
                  INQUIRY RECEIVED
                </p>
                <h3 className="font-display font-black text-3xl text-[var(--ink-light)]">
                  Thanks, {name}. Our team will get back to you shortly.
                </h3>
                <p className="text-sm text-[var(--ink-light-muted)]">
                  Your message for <strong className="text-[var(--ink-light)]">{branch}</strong> has been logged. For urgent same-day track inquiries, call {CONTACT.phone} or Viber {CONTACT.mobile}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                  className="inline-flex items-center justify-center bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] text-[var(--ink-light)] border border-[var(--line-dark)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Juan Dela Cruz"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5"
                    >
                      Mobile / Viber *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="0917 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-branch"
                      className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5"
                    >
                      Branch
                    </label>
                    <select
                      id="contact-branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                    >
                      <option>SM North EDSA</option>
                      <option>EastGate Antipolo</option>
                      <option>Both Branches / Corporate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your preferred date, group size, or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm sm:text-base px-7 py-3 rounded-tr-xl transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
