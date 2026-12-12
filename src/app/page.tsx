import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  BRANCHES,
  SIM_RATES,
  CONTACT,
  formatPHP,
  type BranchId,
} from "@/data/ekartData";

export default function Home() {

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg-asphalt)] text-[var(--ink-light)]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO: Exact Full-Viewport Formula 1 Broadcast Stage */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-[var(--bg-asphalt)] h-[calc(100svh-104px)] min-h-[560px] flex items-end"
        >
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/images/home/circuit-wide.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-70"
              fetchPriority="high"
            />
            <iframe
              title="EKartRaceway indoor electric go-karting background video"
              src="https://www.youtube-nocookie.com/embed/sSz60uEKAao?autoplay=1&mute=1&loop=1&playlist=sSz60uEKAao&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3"
              allow="autoplay; encrypted-media; picture-in-picture"
              tabIndex={-1}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,177.78vh)] h-[max(100%,56.25vw)] pointer-events-none opacity-95 motion-reduce:hidden"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,15,20,0.16) 0%, rgba(15,15,20,0.32) 48%, rgba(15,15,20,0.92) 100%)",
              }}
            />
          </div>

          <div className="relative w-full mx-auto max-w-[1320px] px-4 sm:px-6 pb-16 sm:pb-20 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  id="hero-heading"
                  className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] text-[var(--ink-light)] tracking-tight leading-[1.05] drop-shadow-md"
                >
                  Indoor Electric Go-Karting Built for Real Pace.
                </h1>

                <p className="text-base sm:text-lg text-[var(--ink-light)]/90 max-w-lg leading-relaxed drop-shadow">
                  Multi-level air-conditioned circuits at SM North EDSA and EastGate Antipolo, full-motion simulators, and instant online slot booking.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/book?mode=race"
                    className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm sm:text-base px-6 py-3 rounded-tr-xl transition-colors shadow-lg"
                  >
                    Book a Track Slot
                  </Link>
                  <Link
                    href="/book?mode=event"
                    className="inline-flex items-center justify-center bg-[var(--bg-asphalt)]/85 hover:bg-[var(--bg-carbon)] text-[var(--ink-light)] border border-[var(--line-dark)] font-display font-bold text-sm sm:text-base px-5 py-3 rounded-tr-xl transition-colors backdrop-blur-xs"
                  >
                    Private Track &amp; Events
                  </Link>
                </div>
              </div>

              {/* Right 5 cols: Compact Circuit Jump Cards */}
              <div className="lg:col-span-5 bg-[var(--bg-carbon)]/88 backdrop-blur-sm f1-frame-red p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--line-dark)] pb-2.5">
                  <span className="font-display font-bold text-xs sm:text-sm text-[var(--f1-red)]">
                    BOOK BY CIRCUIT
                  </span>
                  <span className="text-xs text-[var(--ink-light-muted)] tabular-nums">
                    28-Day Calendar
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  <Link
                    href="/book?branch=sm-north&mode=race"
                    className="block p-3 bg-[var(--bg-paddock)]/90 hover:bg-[var(--bg-paddock-elevated)] border border-[var(--line-dark)] hover:border-[var(--f1-red)] rounded-tr-xl transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm sm:text-base text-[var(--ink-light)]">
                        SM North EDSA
                      </span>
                      <span className="font-display font-black text-sm text-[var(--f1-red)] tabular-nums">
                        315m
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-light-muted)] mt-0.5">
                      13 turns · Karts + Sim · From ₱800
                    </p>
                  </Link>

                  <Link
                    href="/book?branch=antipolo&mode=race"
                    className="block p-3 bg-[var(--bg-paddock)]/90 hover:bg-[var(--bg-paddock-elevated)] border border-[var(--line-dark)] hover:border-[var(--f1-red)] rounded-tr-xl transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm sm:text-base text-[var(--ink-light)]">
                        EastGate Antipolo
                      </span>
                      <span className="font-display font-black text-sm text-[var(--f1-red)] tabular-nums">
                        135m
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-light-muted)] mt-0.5">
                      LRT2 EastGate · Tue–Sun · From ₱500
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. F1 FEATURED SECTION: Lead Feature + 2x2 F1 Editorial Tile Grid + Membership Strip */}
        <section
          id="pinoy-cup"
          aria-labelledby="featured-heading"
          className="bg-[var(--bg-asphalt)] border-t border-[var(--line-dark)] text-[var(--ink-light)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-10">
            {/* F1 Signature Red Top-Right Framed Section Header */}
            <div className="f1-frame-red pt-5 pr-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
                  RACE SERIES &amp; PROGRAMS
                </p>
                <h2
                  id="featured-heading"
                  className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-light)] tracking-tight"
                >
                  Featured at EKartRaceway
                </h2>
              </div>
              <Link
                href="/book"
                className="text-sm font-bold text-[var(--f1-red)] hover:text-[var(--ink-light)] transition-colors"
              >
                View 28-Day Booking Calendar
              </Link>
            </div>

            {/* F1 12-Col Editorial Grid: 6-Col Visual Lead Story + 6-Col 2x2 Tile Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 6 cols: Lead Feature Story (Pinoy Cup Monthly Series) */}
              <article className="lg:col-span-6 group bg-[var(--bg-carbon)] border-b-2 border-[var(--line-dark)] hover:border-[var(--f1-red)] rounded-tr-2xl overflow-hidden flex flex-col justify-between transition-colors">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-paddock)]">
                    <img
                      src="/images/home/home-track.jpg"
                      alt="EKartRaceway driver in racing helmet lined up for the Pinoy Cup Monthly Series"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 bg-[var(--f1-red)] text-[var(--ink-light)] text-[11px] font-bold px-2.5 py-1 rounded-tr-md">
                      CHAMPIONSHIP SERIES
                    </span>
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <p className="text-xs font-bold text-[var(--f1-red)]">
                      SM North EDSA · Last Wednesday of Every Month (6:00 PM – 9:00 PM)
                    </p>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)] leading-tight group-hover:text-[var(--f1-red)] transition-colors">
                      Pinoy Cup Monthly Series: 12-Part Championship with Year-End Cash Prizes
                    </h3>
                    <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                      Closed-track racing across Beginners, Intermediate, and Advanced classes. Jr. Kart runs 3 side-by-side heats; Adult Kart features time trials and simulator races. Entry follows our regular 3-ride package rate.
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 pb-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/book?branch=sm-north&mode=race"
                    className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors"
                  >
                    Reserve Pinoy Cup Entry
                  </Link>
                  <a
                    href={CONTACT.racefacerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[var(--ink-light-muted)] hover:text-[var(--ink-light)] transition-colors"
                  >
                    RaceFacer Check-In
                  </a>
                </div>
              </article>

              {/* Right 6 cols: Clean 2x2 F1 Editorial Tiles */}
              <div id="academy" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Tile 1: Summer Beginner Program */}
                <Link
                  href="/book?mode=academy"
                  className="group bg-[var(--bg-carbon)] f1-frame-dark p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-bold text-[var(--f1-red)]">
                      SUMMER CAMP · MAR – SEP
                    </span>
                    <h3 className="font-display font-black text-xl text-[var(--ink-light)] leading-snug group-hover:text-[var(--f1-red)] transition-colors">
                      Summer Beginner Training Program
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                      Mon–Fri 10AM &amp; 1PM cadet classes plus 10 weekday practice sessions, free balaclava, and 20% off race gear.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line-dark)] flex items-baseline justify-between">
                    <span className="font-display font-black text-lg text-[var(--ink-light)] tabular-nums">
                      Jr ₱8,500 · Adult ₱10,500
                    </span>
                  </div>
                </Link>

                {/* Tile 2: Cadet Driving School */}
                <Link
                  href="/book?mode=academy"
                  className="group bg-[var(--bg-carbon)] f1-frame-dark p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-bold text-[var(--f1-red)]">
                      BEGINNERS · AGES 4+
                    </span>
                    <h3 className="font-display font-black text-xl text-[var(--ink-light)] leading-snug group-hover:text-[var(--f1-red)] transition-colors">
                      Cadet Driving School
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                      Classroom instruction + 3 guided sessions (Mon–Fri 10AM/1PM, Sat 10AM). Optional 1-on-1 coaching (+₱1,000).
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line-dark)] flex items-baseline justify-between">
                    <span className="font-display font-black text-lg text-[var(--ink-light)] tabular-nums">
                      From ₱3,500
                    </span>
                  </div>
                </Link>

                {/* Tile 3: Jr. Kart Racing Clinic */}
                <Link
                  href="/book?mode=academy"
                  className="group bg-[var(--bg-carbon)] f1-frame-dark p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-bold text-[var(--f1-red)]">
                      PRO COACHING
                    </span>
                    <h3 className="font-display font-black text-xl text-[var(--ink-light)] leading-snug group-hover:text-[var(--f1-red)] transition-colors">
                      Jr. Kart Racing Clinic
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                      3 practice sessions + sit-down racecraft coaching led by a certified instructor for experienced karters.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line-dark)] flex items-baseline justify-between">
                    <span className="font-display font-black text-lg text-[var(--ink-light)] tabular-nums">
                      ₱4,500 / driver
                    </span>
                  </div>
                </Link>

                {/* Tile 4: Private Track & Function Room */}
                <Link
                  href="/book?mode=event"
                  className="group bg-[var(--bg-carbon)] f1-frame-dark p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-bold text-[var(--f1-red)]">
                      CORPORATE &amp; PARTIES
                    </span>
                    <h3 className="font-display font-black text-xl text-[var(--ink-light)] leading-snug group-hover:text-[var(--f1-red)] transition-colors">
                      Private Track &amp; Function Room
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                      Closed-door Full Track Rentals (₱25k–₱60k/hr) or 100-pax Function Room (₱4k–₱5k/hr) with 5% group ride discount.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line-dark)] flex items-baseline justify-between">
                    <span className="font-display font-black text-lg text-[var(--ink-light)] tabular-nums">
                      Up to 100 Guests
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Bottom F1 Horizontal Banner Strip: Yearly Track Membership */}
            <div className="bg-[var(--bg-carbon)] border border-[var(--line-dark)] rounded-tr-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-xs font-bold text-[var(--f1-red)]">
                  BEST DEAL FOR REGULAR KARTERS
                </span>
                <h3 className="font-display font-black text-2xl text-[var(--ink-light)]">
                  Yearly Track Membership — Junior ₱9,500 · Adult ₱12,500
                </h3>
                <p className="text-sm text-[var(--ink-light-muted)]">
                  Includes 3 free ride sessions, 1 pair black racing gloves, 1 head sock, discounted monthly race sanctions, and private invites to special events.
                </p>
              </div>
              <Link
                href="/book?mode=race"
                className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-6 py-3 rounded-tr-xl transition-colors shrink-0 self-start md:self-center"
              >
                Inquire Membership
              </Link>
            </div>
          </div>
        </section>

        {/* 3. FULL-MOTION SIMULATOR CENTER */}
        <section
          id="sim-center"
          aria-labelledby="sim-heading"
          className="bg-[var(--bg-carbon)] border-y border-[var(--line-dark)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-sm font-bold text-[var(--f1-red)]">
                  SM North EDSA Exclusive
                </p>
                <h2
                  id="sim-heading"
                  className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-light)] tracking-tight"
                >
                  Full-Motion Driving Simulator Center
                </h2>
                <p className="text-[var(--ink-light-muted)] text-base leading-relaxed">
                  The multi-platform full-motion simulator center in the Philippines. Practice on local Clark, Batangas, and Tarlac tracks on Assetto Corsa, plus F1 23, Dirt Rally, Forza, Project Cars, and iRacing.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[var(--bg-paddock)] border border-[var(--line-dark)] p-4 rounded-tr-xl">
                    <p className="text-xs font-bold text-[var(--f1-red)]">Adult Rate (Base)</p>
                    <ul className="mt-2 space-y-1 text-sm tabular-nums text-[var(--ink-light)]">
                      {SIM_RATES.adult.map((r) => (
                        <li key={r.duration} className="flex justify-between">
                          <span className="text-[var(--ink-light-muted)]">{r.duration}</span>
                          <span className="font-bold">{formatPHP(r.basePrice)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[var(--bg-paddock)] border border-[var(--line-dark)] p-4 rounded-tr-xl">
                    <p className="text-xs font-bold text-[var(--f1-red)]">Junior Rate (Base)</p>
                    <ul className="mt-2 space-y-1 text-sm tabular-nums text-[var(--ink-light)]">
                      {SIM_RATES.junior.map((r) => (
                        <li key={r.duration} className="flex justify-between">
                          <span className="text-[var(--ink-light-muted)]">{r.duration}</span>
                          <span className="font-bold">{formatPHP(r.basePrice)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-light-muted)]">
                  Add <strong className="text-[var(--ink-light)]">+{formatPHP(SIM_RATES.motionAddOn)}</strong> for full hydraulic motion platform. Beginners start on spec Miatas.
                </p>

                <Link
                  href="/book?branch=sm-north&mode=sim"
                  className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold px-6 py-3.5 rounded-tr-xl transition-colors"
                >
                  Book a Simulator Slot
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden f1-frame-red bg-[var(--bg-asphalt)]">
                  <img
                    src="/images/home/sim-real-1.jpg"
                    alt="EKartRaceway SM North EDSA Full-Motion Fanatec Driving Simulator Center"
                    className="w-full aspect-[16/10] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CIRCUITS */}
        <section
          id="circuits"
          aria-labelledby="circuits-heading"
          className="bg-[var(--bg-asphalt)] text-[var(--ink-light)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-10">
            <div className="f1-frame-red pt-5 pr-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[var(--f1-red)] mb-1">
                  LOCATIONS &amp; DRIVE HOURS
                </p>
                <h2
                  id="circuits-heading"
                  className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-light)] tracking-tight"
                >
                  Our Circuits
                </h2>
              </div>
              <p className="text-sm text-[var(--ink-light-muted)] max-w-sm">
                Two indoor electric circuits in Quezon City and Antipolo.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {(["sm-north", "antipolo"] as BranchId[]).map((id) => {
                const b = BRANCHES[id];
                const imgSrc =
                  id === "sm-north"
                    ? "/images/home/circuit-wide.jpg"
                    : "/images/karts/kart-2.jpg";
                return (
                  <article
                    key={b.id}
                    className="bg-[var(--bg-carbon)] f1-frame-dark overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-paddock)]">
                        <img
                          src={imgSrc}
                          alt={`EKartRaceway ${b.name} indoor electric go-kart circuit`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <span className="absolute bottom-3 right-3 bg-[var(--bg-asphalt)]/90 text-[var(--ink-light)] font-display font-black text-xl px-3 py-1 rounded-tr-lg tabular-nums">
                          {b.trackLengthMeters}m
                        </span>
                      </div>

                      <div className="p-6 sm:p-7 space-y-4">
                        <div>
                          <p className="text-xs font-bold text-[var(--f1-red)]">
                            {b.city} · {b.turns}
                          </p>
                          <h3 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)] mt-0.5">
                            {b.name}
                          </h3>
                          <p className="text-sm text-[var(--ink-light-muted)] mt-1">
                            {b.address}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[var(--line-dark)] space-y-1 text-sm text-[var(--ink-light-muted)]">
                          {b.hoursDetail.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-4 flex items-center justify-between gap-4 border-t border-[var(--line-dark)]">
                      <Link
                        href={`/book?branch=${b.id}&mode=race`}
                        className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-sm px-5 py-2.5 rounded-tr-xl transition-colors"
                      >
                        Book {b.shortName}
                      </Link>
                      <a
                        href={b.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[var(--ink-light-muted)] hover:text-[var(--f1-red)] transition-colors"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. FULL-BLEED F1 CTA BANNER */}
        <section
          aria-labelledby="explore-heading"
          className="relative overflow-hidden bg-[var(--bg-carbon)] border-t border-[var(--line-dark)] py-20 sm:py-24"
        >
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/images/karts/kart-3.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-30"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, rgba(15,15,20,0.96) 0%, rgba(15,15,20,0.85) 55%, rgba(225,6,0,0.38) 100%)",
              }}
            />
          </div>

          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-bold text-[var(--f1-red)]">
                SM NORTH EDSA · EASTGATE ANTIPOLO
              </p>
              <h2
                id="explore-heading"
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[var(--ink-light)] tracking-tight leading-[1.03]"
              >
                Ready to Hit the Grid?
              </h2>
              <p className="text-base sm:text-lg text-[var(--ink-light-muted)] max-w-xl leading-relaxed">
                Reserve your race heat, full-motion simulator session, or private track rental up to 3 months in advance.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-base px-8 py-3.5 rounded-tr-xl transition-colors shadow-lg"
                >
                  Book a Track Slot
                </Link>
                <Link
                  href="/karts"
                  className="inline-flex items-center justify-center bg-[var(--bg-asphalt)]/90 hover:bg-[var(--bg-paddock)] text-[var(--ink-light)] border border-[var(--line-dark)] font-display font-bold text-sm sm:text-base px-6 py-3.5 rounded-tr-xl transition-colors"
                >
                  Karts &amp; Rates
                </Link>
                <Link
                  href="/faq"
                  className="inline-flex items-center justify-center bg-[var(--bg-asphalt)]/90 hover:bg-[var(--bg-paddock)] text-[var(--ink-light)] border border-[var(--line-dark)] font-display font-bold text-sm sm:text-base px-6 py-3.5 rounded-tr-xl transition-colors"
                >
                  Driver Briefing &amp; FAQ
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT US */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
