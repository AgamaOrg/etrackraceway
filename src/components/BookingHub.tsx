"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Flag,
  Gauge,
  Trophy,
  CheckCircle2,
  ExternalLink,
  Calendar,
  Clock,
  Users,
  ShieldCheck,
  CreditCard,
  RotateCcw,
} from "lucide-react";
import {
  BRANCHES,
  KART_CLASSES,
  SIM_RATES,
  CONTACT,
  formatPHP,
  type BranchId,
  type KartClassId,
} from "@/data/ekartData";

type BookingMode = "race" | "sim" | "event";
type EventType = "full-track" | "function-room";
type PaymentMethod = "onsite" | "gcash" | "bdo";

interface BookingHubProps {
  selectedBranch: BranchId;
  onBranchChange: (branch: BranchId) => void;
  activeMode: BookingMode;
  onModeChange: (mode: BookingMode) => void;
}

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function isWeekendDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split("-").map(Number);
  const dow = new Date(y, m - 1, day).getDay();
  return dow === 0 || dow === 5 || dow === 6;
}

function isSatSunDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split("-").map(Number);
  const dow = new Date(y, m - 1, day).getDay();
  return dow === 0 || dow === 6;
}

function isWednesday(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, day).getDay() === 3;
}

function isMonday(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, day).getDay() === 1;
}

export function BookingHub({
  selectedBranch,
  onBranchChange,
  activeMode,
  onModeChange,
}: BookingHubProps) {
  const [kartClass, setKartClass] = useState<KartClassId>("adult");
  const [rideCount, setRideCount] = useState<1 | 2 | 3>(3);
  const [drivers, setDrivers] = useState<number>(2);
  const [raceDate, setRaceDate] = useState<string>("2026-12-13");
  const [raceTime, setRaceTime] = useState<string>("02:00 PM");

  useEffect(() => {
    setRaceDate(getDefaultDate());
  }, []);

  const [simCategory, setSimCategory] = useState<"adult" | "junior">("adult");
  const [simDurationIdx, setSimDurationIdx] = useState<number>(1);
  const [withMotion, setWithMotion] = useState<boolean>(true);
  const [simTitle, setSimTitle] = useState<string>(SIM_RATES.titles[0]);

  const [eventType, setEventType] = useState<EventType>("full-track");
  const [eventHours, setEventHours] = useState<number>(2);
  const [eventDrivers, setEventDrivers] = useState<number>(20);
  const [eventOccasion, setEventOccasion] = useState<string>("Corporate Team Building");

  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("gcash");
  const [notes, setNotes] = useState<string>("");

  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const effectiveKartClass: KartClassId =
    selectedBranch === "antipolo" && kartClass === "two-seater" ? "adult" : kartClass;

  const branchInfo = BRANCHES[selectedBranch];
  const mondayClosedWarning =
    selectedBranch === "antipolo" && activeMode === "race" && isMonday(raceDate);
  const wednesdayPromo = activeMode === "race" && isWednesday(raceDate);

  const summary = useMemo(() => {
    if (activeMode === "race") {
      const kart = KART_CLASSES.find((k) => k.id === effectiveKartClass) ?? KART_CLASSES[0];
      const branchPrices = kart.prices[selectedBranch] ?? kart.prices["sm-north"]!;
      const perDriver = branchPrices[rideCount];
      const singlePrice = branchPrices[1];
      const packageSavings = (singlePrice * rideCount - perDriver) * drivers;
      const subtotal = perDriver * drivers;
      return {
        headline: `${kart.name} · ${rideCount} ${rideCount === 1 ? "Ride" : "Rides"} × ${drivers} ${drivers === 1 ? "Driver" : "Drivers"}`,
        branchLabel: branchInfo.name,
        perUnitLabel: `${formatPHP(perDriver)} / driver (${rideCount * 7} mins total track time)`,
        subtotal,
        savings: packageSavings,
        vatNote: "Inclusive of helmet, balaclava head sock & RaceFacer lap timing.",
      };
    }

    if (activeMode === "sim") {
      const tier = SIM_RATES[simCategory][simDurationIdx];
      const unitPrice = tier.basePrice + (withMotion ? SIM_RATES.motionAddOn : 0);
      const subtotal = unitPrice * drivers;
      return {
        headline: `${simCategory === "adult" ? "Adult" : "Junior"} Simulator · ${tier.duration}${withMotion ? " + Full Motion" : " (No Motion)"}`,
        branchLabel: "SM North EDSA (QC Exclusive)",
        perUnitLabel: `${formatPHP(unitPrice)} / driver`,
        subtotal,
        savings: 0,
        vatNote: `Selected software: ${simTitle}`,
      };
    }

    if (eventType === "full-track") {
      const satSun = isSatSunDate(raceDate);
      const hourlyRate = satSun ? branchInfo.fullTrackWeekend : branchInfo.fullTrackWeekday;
      const subtotal = hourlyRate * eventHours;
      return {
        headline: `Closed-Door Full Track Rental · ${eventHours} ${eventHours === 1 ? "Hour" : "Hours"}`,
        branchLabel: branchInfo.name,
        perUnitLabel: `${formatPHP(hourlyRate)}/hr (${satSun ? "Sat–Sun & Holidays" : "Mon–Fri"} rate)`,
        subtotal,
        savings: 0,
        vatNote: `Plus 12% VAT. Full exclusive use of karts, track, function room & track staff (${branchInfo.fullTrackSessionsPerHr}).`,
      };
    }

    const friSun = isWeekendDate(raceDate);
    const firstHr = friSun ? 5000 : 4000;
    const extraHr = friSun ? 4000 : 3000;
    const roomCost = firstHr + Math.max(0, eventHours - 1) * extraHr;
    const rideRate = selectedBranch === "sm-north" ? 1200 : 700;
    const alaCarteRaw = rideRate * eventDrivers;
    const groupDiscount = eventDrivers >= 10 ? Math.round(alaCarteRaw * 0.05) : 0;
    const subtotal = roomCost + alaCarteRaw - groupDiscount;
    return {
      headline: `Semi-Private Function Room (${eventHours}h) + ${eventDrivers} Ala Carte Rides`,
      branchLabel: branchInfo.name,
      perUnitLabel: `Room ${formatPHP(roomCost)} + Rides ${formatPHP(alaCarteRaw - groupDiscount)}`,
      subtotal,
      savings: groupDiscount,
      vatNote:
        eventDrivers >= 10
          ? "Includes 5% ala carte ride discount for 10+ drivers. Function room holds up to 100 guests."
          : "Function room holds up to 100 guests (tables & chairs included; food optional).",
    };
  }, [
    activeMode,
    effectiveKartClass,
    selectedBranch,
    rideCount,
    drivers,
    branchInfo,
    simCategory,
    simDurationIdx,
    withMotion,
    simTitle,
    eventType,
    raceDate,
    eventHours,
    eventDrivers,
  ]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const prefix = selectedBranch === "sm-north" ? "QC" : "ANT";
    const modeTag = activeMode === "race" ? "RACE" : activeMode === "sim" ? "SIM" : "EVT";
    setBookingRef(`EKR-${prefix}-${modeTag}-${randomCode}`);
  }

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-[var(--bg-pit-white)] border-b border-[var(--line-light)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold text-[var(--f1-red)] mb-1">
              Instant Grid Reservation
            </p>
            <h2
              id="booking-heading"
              className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-dark)] tracking-tight"
            >
              Book Your Track Session
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-dark-muted)] max-w-md">
            Pick your branch, kart class, and time slot to see exact pricing and lock in your grid reservation in under a minute.
          </p>
        </div>

        {/* Accessible Mode Tablist */}
        <div
          role="tablist"
          aria-label="Booking type"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
        >
          {[
            {
              id: "race" as const,
              label: "Book a Kart Race",
              sub: "SM North & Antipolo · 7-min heats",
              icon: Flag,
            },
            {
              id: "sim" as const,
              label: "Full-Motion Simulator",
              sub: "SM North EDSA · Assetto Corsa, F1 & more",
              icon: Gauge,
            },
            {
              id: "event" as const,
              label: "Private Track & Corporate Events",
              sub: "Full track rental & 100-pax function room",
              icon: Trophy,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls="booking-panel"
                onClick={() => {
                  onModeChange(tab.id);
                  setBookingRef(null);
                  if (tab.id === "sim") {
                    onBranchChange("sm-north");
                  }
                }}
                className={`flex items-start gap-3 p-4 text-left rounded-tr-2xl border-2 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--bg-pure-white)] border-[var(--f1-red)] text-[var(--ink-dark)] shadow-sm"
                    : "bg-[var(--bg-pure-white)]/70 border-[var(--line-light)] text-[var(--ink-dark-muted)] hover:border-[var(--ink-dark)]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    isActive ? "text-[var(--f1-red)]" : "text-[var(--ink-dark-muted)]"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-display font-bold text-base text-[var(--ink-dark)]">
                    {tab.label}
                  </span>
                  <span className="block text-xs text-[var(--ink-dark-muted)] mt-0.5">
                    {tab.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Panel */}
        <div
          id="booking-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeMode}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {bookingRef ? (
            <div className="lg:col-span-12 bg-[var(--bg-pure-white)] f1-frame-red p-6 sm:p-10 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-[var(--signal-green)] font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    Reservation Request Logged (Live Demo Preview)
                  </div>
                  <h3 className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-dark)]">
                    Grid Reference: <span className="text-[var(--f1-red)] tabular-nums">{bookingRef}</span>
                  </h3>
                  <p className="text-[var(--ink-dark-muted)] text-base">
                    Thank you, <strong className="text-[var(--ink-dark)]">{fullName}</strong>. Your request for{" "}
                    <strong className="text-[var(--ink-dark)]">{summary.headline}</strong> at{" "}
                    <strong className="text-[var(--ink-dark)]">{summary.branchLabel}</strong> on{" "}
                    <strong className="text-[var(--ink-dark)]">{raceDate}</strong> ({raceTime}) has been formatted for instant confirmation.
                  </p>
                </div>

                <div className="bg-[var(--bg-carbon)] text-[var(--ink-light)] p-5 rounded-tr-xl min-w-[260px]">
                  <p className="text-xs text-[var(--ink-light-muted)]">Estimated Total</p>
                  <p className="font-display font-black text-3xl text-[var(--ink-light)] tabular-nums mt-1">
                    {formatPHP(summary.subtotal)}
                  </p>
                  <p className="text-xs text-[var(--ink-light-muted)] mt-2">
                    Payment Selected:{" "}
                    <span className="text-[var(--ink-light)] font-semibold">
                      {paymentMethod === "gcash"
                        ? `GCash (${CONTACT.mobile})`
                        : paymentMethod === "bdo"
                        ? `BDO ${CONTACT.bdoAccountName} (#${CONTACT.bdoAccountNumber})`
                        : "Cash / Credit Card On-Site"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--line-light)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT.racefacerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold px-6 py-3 rounded-tr-xl transition-colors"
                  >
                    Complete RaceFacer Lap Timing Profile
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookingRef(null)}
                    className="inline-flex items-center gap-2 bg-[var(--bg-pit-white)] hover:bg-[var(--bg-surface-subtle)] text-[var(--ink-dark)] border border-[var(--line-light)] font-semibold px-5 py-3 rounded-tr-xl transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Modify or Book Another
                  </button>
                </div>
                <p className="text-xs text-[var(--ink-dark-muted)]">
                  Questions? Call {CONTACT.phone} or SMS/Viber {CONTACT.mobile}
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Left 8 cols: Crisp White F1 Booking Form */}
              <form
                onSubmit={handleSubmit}
                aria-labelledby="booking-heading"
                className="lg:col-span-8 bg-[var(--bg-pure-white)] f1-frame-light p-6 sm:p-8 space-y-7 shadow-sm"
              >
                {/* Step 1: Circuit Selection */}
                <fieldset className="space-y-3">
                  <legend className="font-display font-bold text-lg text-[var(--ink-dark)] flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--f1-red)] text-[var(--ink-light)] text-xs font-black rounded-tr-md">
                      1
                    </span>
                    Select Circuit
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(["sm-north", "antipolo"] as BranchId[]).map((bId) => {
                      const b = BRANCHES[bId];
                      const disabled = activeMode === "sim" && bId === "antipolo";
                      const checked = selectedBranch === bId;
                      return (
                        <label
                          key={bId}
                          className={`relative flex flex-col p-4 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                            disabled
                              ? "opacity-45 cursor-not-allowed bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                              : checked
                              ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                              : "bg-[var(--bg-pit-white)] border-[var(--line-light)] hover:border-[var(--ink-dark)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="branch"
                            value={bId}
                            disabled={disabled}
                            checked={checked}
                            onChange={() => onBranchChange(bId)}
                            className="sr-only"
                          />
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-bold text-base text-[var(--ink-dark)]">
                              {b.name}
                            </span>
                            <span className="text-xs font-bold tabular-nums px-2 py-0.5 bg-[var(--bg-carbon)] text-[var(--ink-light)] rounded">
                              {b.trackLengthMeters}m
                            </span>
                          </div>
                          <span className="text-xs text-[var(--ink-dark-muted)] mt-1">
                            {b.address}
                          </span>
                          <span className="text-xs text-[var(--ink-dark)] mt-2 font-semibold">
                            {disabled ? "Simulators available at SM North EDSA only" : b.hoursSummary}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Step 2: Experience Configuration */}
                {activeMode === "race" && (
                  <fieldset className="space-y-3">
                    <legend className="font-display font-bold text-lg text-[var(--ink-dark)] flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--f1-red)] text-[var(--ink-light)] text-xs font-black rounded-tr-md">
                        2
                      </span>
                      Choose Kart Class &amp; Ride Package
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {KART_CLASSES.map((kart) => {
                        const prices = kart.prices[selectedBranch];
                        const disabled = !prices;
                        const checked = effectiveKartClass === kart.id;
                        return (
                          <label
                            key={kart.id}
                            className={`flex flex-col justify-between p-4 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                              disabled
                                ? "opacity-40 cursor-not-allowed bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                                : checked
                                ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                                : "bg-[var(--bg-pit-white)] border-[var(--line-light)] hover:border-[var(--ink-dark)]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="kartClass"
                              value={kart.id}
                              disabled={disabled}
                              checked={checked}
                              onChange={() => setKartClass(kart.id)}
                              className="sr-only"
                            />
                            <div>
                              <span className="block font-display font-bold text-base text-[var(--ink-dark)]">
                                {kart.name}
                              </span>
                              <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                                {kart.heightLimit} · {kart.weightLimit}
                              </span>
                            </div>
                            <div className="mt-3 pt-2 border-t border-[var(--line-light)] text-sm font-bold text-[var(--ink-dark)] tabular-nums">
                              {prices ? `From ${formatPHP(prices[1])}` : "SM North only"}
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {([1, 2, 3] as const).map((count) => {
                        const activeKart =
                          KART_CLASSES.find((k) => k.id === effectiveKartClass) ?? KART_CLASSES[0];
                        const prices =
                          activeKart.prices[selectedBranch] ?? activeKart.prices["sm-north"]!;
                        const price = prices[count];
                        const checked = rideCount === count;
                        return (
                          <label
                            key={count}
                            className={`relative flex flex-col p-3.5 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                              checked
                                ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                                : "bg-[var(--bg-pit-white)] border-[var(--line-light)] hover:border-[var(--ink-dark)]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="rideCount"
                              value={count}
                              checked={checked}
                              onChange={() => setRideCount(count)}
                              className="sr-only"
                            />
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-display font-bold text-sm sm:text-base text-[var(--ink-dark)]">
                                {count} {count === 1 ? "Ride" : "Rides"}
                              </span>
                              {count === 3 && (
                                <span className="text-[11px] font-bold bg-[var(--f1-red)] text-[var(--ink-light)] px-1.5 py-0.5 rounded">
                                  Best Value
                                </span>
                              )}
                            </div>
                            <span className="font-display font-black text-lg sm:text-xl text-[var(--ink-dark)] tabular-nums mt-1">
                              {formatPHP(price)}
                            </span>
                            <span className="text-xs text-[var(--ink-dark-muted)]">
                              {count * 7} mins track time
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {activeMode === "sim" && (
                  <fieldset className="space-y-4">
                    <legend className="font-display font-bold text-lg text-[var(--ink-dark)] flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--f1-red)] text-[var(--ink-light)] text-xs font-black rounded-tr-md">
                        2
                      </span>
                      Configure Simulator Session (SM North EDSA)
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      {(["adult", "junior"] as const).map((cat) => (
                        <label
                          key={cat}
                          className={`p-3.5 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                            simCategory === cat
                              ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                              : "bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="simCategory"
                            value={cat}
                            checked={simCategory === cat}
                            onChange={() => setSimCategory(cat)}
                            className="sr-only"
                          />
                          <span className="block font-display font-bold text-base text-[var(--ink-dark)]">
                            {cat === "adult" ? "Adult Sim Rate" : "Junior Sim Rate"}
                          </span>
                          <span className="text-xs text-[var(--ink-dark-muted)]">
                            {cat === "adult" ? "From ₱300 / 15 min" : "From ₱200 / 15 min"}
                          </span>
                        </label>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {SIM_RATES[simCategory].map((tier, idx) => (
                        <label
                          key={tier.duration}
                          className={`p-3.5 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                            simDurationIdx === idx
                              ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                              : "bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="simDuration"
                            value={idx}
                            checked={simDurationIdx === idx}
                            onChange={() => setSimDurationIdx(idx)}
                            className="sr-only"
                          />
                          <span className="block text-sm font-semibold text-[var(--ink-dark)]">
                            {tier.duration}
                          </span>
                          <span className="block font-display font-black text-xl text-[var(--ink-dark)] tabular-nums mt-1">
                            {formatPHP(tier.basePrice + (withMotion ? SIM_RATES.motionAddOn : 0))}
                          </span>
                        </label>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <label className="flex items-center gap-3 p-3.5 bg-[var(--bg-pit-white)] border border-[var(--line-light)] rounded-tr-xl cursor-pointer">
                        <input
                          type="checkbox"
                          checked={withMotion}
                          onChange={(e) => setWithMotion(e.target.checked)}
                          className="w-5 h-5 accent-[var(--f1-red)]"
                        />
                        <div>
                          <span className="block text-sm font-semibold text-[var(--ink-dark)]">
                            Enable Full-Motion Hydraulic Platform
                          </span>
                          <span className="block text-xs text-[var(--ink-dark-muted)]">
                            +{formatPHP(SIM_RATES.motionAddOn)} per session
                          </span>
                        </div>
                      </label>

                      <div>
                        <label
                          htmlFor="sim-title"
                          className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                        >
                          Preferred Racing Title
                        </label>
                        <select
                          id="sim-title"
                          name="simTitle"
                          value={simTitle}
                          onChange={(e) => setSimTitle(e.target.value)}
                          className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)]"
                        >
                          {SIM_RATES.titles.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>
                )}

                {activeMode === "event" && (
                  <fieldset className="space-y-4">
                    <legend className="font-display font-bold text-lg text-[var(--ink-dark)] flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--f1-red)] text-[var(--ink-light)] text-xs font-black rounded-tr-md">
                        2
                      </span>
                      Configure Private Event or Corporate Rental
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label
                        className={`p-4 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                          eventType === "full-track"
                            ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                            : "bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="eventType"
                          value="full-track"
                          checked={eventType === "full-track"}
                          onChange={() => setEventType("full-track")}
                          className="sr-only"
                        />
                        <span className="block font-display font-bold text-base text-[var(--ink-dark)]">
                          Closed-Door Full Track Rental
                        </span>
                        <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                          Exclusive karts, circuit, function room &amp; staff ({branchInfo.fullTrackDrivers})
                        </span>
                        <span className="block font-display font-black text-lg text-[var(--f1-red)] tabular-nums mt-2">
                          {formatPHP(branchInfo.fullTrackWeekday)}–{formatPHP(branchInfo.fullTrackWeekend)} / hr
                        </span>
                      </label>

                      <label
                        className={`p-4 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                          eventType === "function-room"
                            ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                            : "bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="eventType"
                          value="function-room"
                          checked={eventType === "function-room"}
                          onChange={() => setEventType("function-room")}
                          className="sr-only"
                        />
                        <span className="block font-display font-bold text-base text-[var(--ink-dark)]">
                          Semi-Private Function Room + Rides
                        </span>
                        <span className="block text-xs text-[var(--ink-dark-muted)] mt-1">
                          Up to 100 guests, tables &amp; chairs included. 5% off rides for 10+ drivers.
                        </span>
                        <span className="block font-display font-black text-lg text-[var(--f1-red)] tabular-nums mt-2">
                          ₱4,000–₱5,000 / hr + rides
                        </span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="event-occasion"
                          className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                        >
                          Event Occasion
                        </label>
                        <select
                          id="event-occasion"
                          name="eventOccasion"
                          value={eventOccasion}
                          onChange={(e) => setEventOccasion(e.target.value)}
                          className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)]"
                        >
                          <option>Corporate Team Building</option>
                          <option>Birthday Party</option>
                          <option>Company Outing / Year-End</option>
                          <option>Barkada / Club Mini-GP</option>
                          <option>Brand Launch / Private Event</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="event-hours"
                          className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                        >
                          Duration (Hours)
                        </label>
                        <select
                          id="event-hours"
                          name="eventHours"
                          value={eventHours}
                          onChange={(e) => setEventHours(Number(e.target.value))}
                          className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] tabular-nums"
                        >
                          {[1, 2, 3, 4, 5, 6].map((h) => (
                            <option key={h} value={h}>
                              {h} {h === 1 ? "Hour" : "Hours"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="event-drivers"
                          className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                        >
                          Estimated Drivers
                        </label>
                        <input
                          id="event-drivers"
                          name="eventDrivers"
                          type="text"
                          inputMode="numeric"
                          value={eventDrivers}
                          onChange={(e) => {
                            const val = parseInt(e.target.value.replace(/\D/g, ""), 10);
                            setEventDrivers(Number.isNaN(val) ? 1 : Math.min(100, Math.max(1, val)));
                          }}
                          className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] tabular-nums"
                        />
                      </div>
                    </div>
                  </fieldset>
                )}

                {/* Step 3: Schedule & Driver Details */}
                <fieldset className="space-y-4">
                  <legend className="font-display font-bold text-lg text-[var(--ink-dark)] flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--f1-red)] text-[var(--ink-light)] text-xs font-black rounded-tr-md">
                      3
                    </span>
                    Date, Time &amp; Lead Driver Info
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="race-date"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[var(--f1-red)]" aria-hidden="true" />
                        Preferred Date *
                      </label>
                      <input
                        id="race-date"
                        name="raceDate"
                        type="date"
                        required
                        value={raceDate}
                        onChange={(e) => setRaceDate(e.target.value)}
                        className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="race-time"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                      >
                        <Clock className="w-3.5 h-3.5 text-[var(--f1-red)]" aria-hidden="true" />
                        Preferred Time *
                      </label>
                      <select
                        id="race-time"
                        name="raceTime"
                        value={raceTime}
                        onChange={(e) => setRaceTime(e.target.value)}
                        className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] tabular-nums"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    {activeMode !== "event" && (
                      <div>
                        <label
                          htmlFor="driver-count"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                        >
                          <Users className="w-3.5 h-3.5 text-[var(--f1-red)]" aria-hidden="true" />
                          Number of Drivers
                        </label>
                        <select
                          id="driver-count"
                          name="drivers"
                          value={drivers}
                          onChange={(e) => setDrivers(Number(e.target.value))}
                          className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] tabular-nums"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Driver" : "Drivers"}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {mondayClosedWarning && (
                    <div
                      role="status"
                      className="p-3 bg-[var(--bg-pit-white)] border-l-4 border-[var(--signal-amber)] rounded-r-md text-xs text-[var(--ink-dark)]"
                    >
                      Note: EastGate Antipolo is closed on regular Mondays (open for Holidays &amp; Private Parties). Choose Tuesday–Sunday or switch to SM North EDSA.
                    </div>
                  )}

                  {wednesdayPromo && (
                    <div
                      role="status"
                      className="p-3 bg-[var(--bg-pit-white)] border-l-4 border-[var(--signal-green)] rounded-r-md text-xs text-[var(--ink-dark)]"
                    >
                      Wednesday Promo Eligible: Mention this at check-in for 20% off regular Adult &amp; Junior Kart pricing (cannot be combined with multi-ride packages).
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lead-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Juan Dela Cruz"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                      >
                        Mobile / Viber *
                      </label>
                      <input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="0917 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/60"
                      />
                    </div>
                  </div>

                  {/* Payment Preference */}
                  <div className="pt-2">
                    <span className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-2">
                      Preferred Settlement Method
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: "gcash" as const, label: "GCash Transfer", sub: CONTACT.mobile },
                        { id: "bdo" as const, label: "BDO Direct Deposit", sub: "SHW Entertainment Inc." },
                        { id: "onsite" as const, label: "Pay at Circuit", sub: "Cash or Credit Card" },
                      ].map((pm) => (
                        <label
                          key={pm.id}
                          className={`flex items-center gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                            paymentMethod === pm.id
                              ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                              : "bg-[var(--bg-pit-white)] border-[var(--line-light)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={pm.id}
                            checked={paymentMethod === pm.id}
                            onChange={() => setPaymentMethod(pm.id)}
                            className="accent-[var(--f1-red)]"
                          />
                          <div>
                            <span className="block text-xs font-bold text-[var(--ink-dark)]">
                              {pm.label}
                            </span>
                            <span className="block text-[11px] text-[var(--ink-dark-muted)]">
                              {pm.sub}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-[var(--ink-dark-muted)] mb-1.5"
                    >
                      Optional Notes (Birthday promo, Cadet class, group heat request)
                    </label>
                    <input
                      id="booking-notes"
                      name="notes"
                      type="text"
                      placeholder="e.g., Birthday celebrant with ID, or request dedicated 8-driver heat"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[var(--bg-pure-white)] border border-[var(--line-light)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-base px-8 py-3.5 rounded-tr-xl transition-colors cursor-pointer"
                  >
                    {activeMode === "event"
                      ? "Generate Event Quote & Request Slot"
                      : "Lock In Grid Reservation"}
                  </button>
                </fieldset>
              </form>

              {/* Right 4 cols: Signature F1 Carbon Live Summary Card */}
              <aside
                aria-label="Live booking summary"
                aria-live="polite"
                className="lg:col-span-4 bg-[var(--bg-carbon)] text-[var(--ink-light)] f1-frame-red p-6 space-y-5 lg:sticky lg:top-28 shadow-md"
              >
                <div className="flex items-center justify-between border-b border-[var(--line-dark)] pb-3">
                  <span className="font-display font-bold text-sm text-[var(--f1-red)]">
                    LIVE GRID TELEMETRY
                  </span>
                  <span className="text-xs font-bold tabular-nums text-[var(--ink-light-muted)]">
                    {branchInfo.code}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-[var(--ink-light-muted)]">{summary.branchLabel}</p>
                  <p className="font-display font-bold text-xl text-[var(--ink-light)] mt-1">
                    {summary.headline}
                  </p>
                  <p className="text-xs text-[var(--ink-light-muted)] mt-1 tabular-nums">
                    {summary.perUnitLabel}
                  </p>
                </div>

                <div className="space-y-2 py-4 border-y border-[var(--line-dark)] text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ink-light-muted)]">Schedule</span>
                    <span className="font-semibold text-[var(--ink-light)] tabular-nums">
                      {raceDate} · {raceTime}
                    </span>
                  </div>
                  {summary.savings > 0 && (
                    <div className="flex items-center justify-between text-[#4ade80]">
                      <span>Package / Group Savings</span>
                      <span className="font-bold tabular-nums">−{formatPHP(summary.savings)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between pt-2">
                    <span className="font-semibold text-[var(--ink-light)]">Estimated Total</span>
                    <span className="font-display font-black text-3xl text-[var(--ink-light)] tabular-nums">
                      {formatPHP(summary.subtotal)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-light-muted)] leading-relaxed">
                  {summary.vatNote}
                </p>

                <div className="space-y-2.5 pt-2 text-xs text-[var(--ink-light-muted)]">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[var(--f1-red)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Closed-toe shoes required (Crocs rental available on-site). Helmet &amp; balaclava included.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CreditCard className="w-4 h-4 text-[var(--f1-red)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Cash, Card, GCash ({CONTACT.mobile}), or BDO ({CONTACT.bdoAccountName}).</span>
                  </div>
                </div>
              </aside>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
