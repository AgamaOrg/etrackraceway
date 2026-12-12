"use client";

import { useState, useMemo, useEffect } from "react";
import {
  BRANCHES,
  KART_CLASSES,
  SIM_RATES,
  CONTACT,
  formatPHP,
  type BranchId,
  type KartClassId,
} from "@/data/ekartData";

export type BookingMode = "race" | "sim" | "event" | "academy";
type EventType = "full-track" | "function-room";
type AcademyOption = "cadet-jr" | "cadet-adult" | "cadet-2seater" | "summer-jr" | "summer-adult" | "clinic";
type PaymentMethod = "gcash" | "bdo" | "onsite";

interface CalendarDay {
  iso: string;
  monthShort: string;
  year: number;
  dayNum: number;
  weekdayName: string;
  dow: number; // 0 Sun .. 6 Sat
  isLastWednesday: boolean;
}

interface CalendarMonth {
  key: string;
  label: string;
  year: number;
  monthIndex: number;
  leadingBlanks: number;
  days: (CalendarDay & { isPast: boolean; isBeyondLimit: boolean })[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function buildThreeMonths(baseDate: Date): CalendarMonth[] {
  const todayStart = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const maxDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + 3, baseDate.getDate());
  const months: CalendarMonth[] = [];

  for (let offset = 0; offset < 3; offset++) {
    const firstOfMonth = new Date(baseDate.getFullYear(), baseDate.getMonth() + offset, 1);
    const y = firstOfMonth.getFullYear();
    const mIdx = firstOfMonth.getMonth();
    const daysInMonth = new Date(y, mIdx + 1, 0).getDate();
    const leadingBlanks = firstOfMonth.getDay();
    const days: (CalendarDay & { isPast: boolean; isBeyondLimit: boolean })[] = [];

    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const d = new Date(y, mIdx, dayNum);
      const nextWeek = new Date(y, mIdx, dayNum + 7);
      const isLastWednesday = d.getDay() === 3 && nextWeek.getMonth() !== mIdx;
      const mStr = String(mIdx + 1).padStart(2, "0");
      const dStr = String(dayNum).padStart(2, "0");
      days.push({
        iso: `${y}-${mStr}-${dStr}`,
        monthShort: MONTHS[mIdx],
        year: y,
        dayNum,
        weekdayName: WEEKDAYS[d.getDay()],
        dow: d.getDay(),
        isLastWednesday,
        isPast: d < todayStart,
        isBeyondLimit: d > maxDate,
      });
    }

    months.push({
      key: `${y}-${mIdx}`,
      label: `${MONTHS[mIdx]} ${y}`,
      year: y,
      monthIndex: mIdx,
      leadingBlanks,
      days,
    });
  }

  return months;
}

// Static fallback for SSR/prerender; hydrated with real today on mount
const FALLBACK_MONTHS = buildThreeMonths(new Date(2026, 11, 12));

const ACADEMY_OPTIONS: { id: AcademyOption; label: string; sub: string; price: number }[] = [
  { id: "cadet-jr", label: "Cadet Driving School — Junior Kart", sub: "Classroom + 3 sessions · Mon–Fri 10AM/1PM, Sat 10AM", price: 3500 },
  { id: "cadet-adult", label: "Cadet Driving School — Adult Kart", sub: "Classroom + 3 sessions · Mon–Fri 10AM/1PM, Sat 10AM", price: 4500 },
  { id: "cadet-2seater", label: "Cadet Driving School — 2-Seater Kart", sub: "SM North EDSA · Classroom + 3 sessions", price: 4800 },
  { id: "summer-jr", label: "Summer Training Program — Junior (Promo)", sub: "Reg. ₱9,500 · Includes 10 practice sessions + free balaclava", price: 8500 },
  { id: "summer-adult", label: "Summer Training Program — Adult (Promo)", sub: "Reg. ₱13,500 · Includes 10 practice sessions + free balaclava", price: 10500 },
  { id: "clinic", label: "Jr. Kart Racing Clinic (All-Inclusive)", sub: "3 practice sessions + certified instructor coaching", price: 4500 },
];

function getTimeSlotsForBranch(branch: BranchId, dow: number, mode: BookingMode): string[] {
  if (mode === "academy") {
    return dow === 6 ? ["10:00 AM"] : ["10:00 AM", "01:00 PM"];
  }
  if (branch === "antipolo") {
    if (dow >= 2 && dow <= 5) {
      return [
        "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
        "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
      ];
    }
    return [
      "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
      "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
    ];
  }
  return [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM",
  ];
}

interface CalendarBookingFlowProps {
  initialBranch?: BranchId;
  initialMode?: BookingMode;
}

export function CalendarBookingFlow({
  initialBranch = "sm-north",
  initialMode = "race",
}: CalendarBookingFlowProps) {
  const [months, setMonths] = useState<CalendarMonth[]>(FALLBACK_MONTHS);
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(0);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [branch, setBranch] = useState<BranchId>(initialBranch);
  const [mode, setMode] = useState<BookingMode>(initialMode);
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  // Race options
  const [kartClass, setKartClass] = useState<KartClassId>("adult");
  const [rideCount, setRideCount] = useState<1 | 2 | 3>(3);
  const [drivers, setDrivers] = useState<number>(2);

  // Sim options
  const [simCategory, setSimCategory] = useState<"adult" | "junior">("adult");
  const [simDurationIdx, setSimDurationIdx] = useState<number>(1);
  const [withMotion, setWithMotion] = useState<boolean>(true);
  const [simTitle, setSimTitle] = useState<string>(SIM_RATES.titles[0]);

  // Event options
  const [eventType, setEventType] = useState<EventType>("full-track");
  const [eventDrivers, setEventDrivers] = useState<number>(20);
  const [eventOccasion, setEventOccasion] = useState<string>("Corporate Team Building");

  // Academy options
  const [academyOption, setAcademyOption] = useState<AcademyOption>("summer-jr");
  const [privateOneOnOne, setPrivateOneOnOne] = useState<boolean>(false);

  // Driver info & payment
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("gcash");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    setMonths(buildThreeMonths(new Date()));
  }, []);

  useEffect(() => {
    setMode(initialMode);
    setBranch(initialMode === "sim" ? "sm-north" : initialBranch);
  }, [initialBranch, initialMode]);

  const activeBranchInfo = BRANCHES[branch];
  const effectiveKartClass: KartClassId =
    branch === "antipolo" && kartClass === "two-seater" ? "adult" : kartClass;

  const availableSlots = useMemo(() => {
    if (!selectedDay) return [];
    return getTimeSlotsForBranch(branch, selectedDay.dow, mode);
  }, [branch, selectedDay, mode]);

  function goToStep(nextStep: 1 | 2 | 3) {
    setStep(nextStep);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSelectDate(day: CalendarDay) {
    setSelectedDay(day);
    const slots = getTimeSlotsForBranch(branch, day.dow, mode);
    setSelectedSlots(slots.length > 0 ? [slots[0]] : []);
    goToStep(2);
  }

  function toggleSlot(slot: string) {
    if (mode === "event") {
      // Allow multi-hour slot selection for private track / function room
      setSelectedSlots((prev) =>
        prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
      );
    } else {
      // Single start-time slot for race / sim / academy
      setSelectedSlots([slot]);
    }
  }

  const summary = useMemo(() => {
    const slotCount = Math.max(1, selectedSlots.length);

    if (mode === "race") {
      const kart = KART_CLASSES.find((k) => k.id === effectiveKartClass) ?? KART_CLASSES[0];
      const prices = kart.prices[branch] ?? kart.prices["sm-north"]!;
      const perDriver = prices[rideCount];
      const savings = (prices[1] * rideCount - perDriver) * drivers;
      return {
        title: `${kart.name} · ${rideCount} ${rideCount === 1 ? "Ride" : "Rides"} × ${drivers} ${drivers === 1 ? "Driver" : "Drivers"}`,
        detail: `${formatPHP(perDriver)} / driver (${rideCount * 7} mins total track time)`,
        total: perDriver * drivers,
        savings,
        note: "Includes helmet, balaclava head sock & RaceFacer electronic lap timing.",
      };
    }

    if (mode === "sim") {
      const tier = SIM_RATES[simCategory][simDurationIdx];
      const unit = tier.basePrice + (withMotion ? SIM_RATES.motionAddOn : 0);
      return {
        title: `${simCategory === "adult" ? "Adult" : "Junior"} Simulator · ${tier.duration}${withMotion ? " + Full Motion" : ""}`,
        detail: `${formatPHP(unit)} / driver × ${drivers} ${drivers === 1 ? "driver" : "drivers"}`,
        total: unit * drivers,
        savings: 0,
        note: `Software: ${simTitle}`,
      };
    }

    if (mode === "academy") {
      const opt = ACADEMY_OPTIONS.find((a) => a.id === academyOption) ?? ACADEMY_OPTIONS[0];
      const oneOnOneAdd = privateOneOnOne && academyOption.startsWith("cadet") ? 1000 : 0;
      const unit = opt.price + oneOnOneAdd;
      return {
        title: `${opt.label}${oneOnOneAdd ? " + 1-on-1 Coaching" : ""}`,
        detail: `${formatPHP(unit)} / student × ${drivers} ${drivers === 1 ? "student" : "students"}`,
        total: unit * drivers,
        savings: 0,
        note: "Prepaid reservation required. Day-of cancellations forfeit 30% deposit.",
      };
    }

    // Event mode
    const dow = selectedDay?.dow ?? 6;
    if (eventType === "full-track") {
      const isSatSun = dow === 0 || dow === 6;
      const rate = isSatSun ? activeBranchInfo.fullTrackWeekend : activeBranchInfo.fullTrackWeekday;
      return {
        title: `Closed-Door Full Track Rental · ${slotCount} ${slotCount === 1 ? "Hour" : "Hours"} (${eventOccasion})`,
        detail: `${formatPHP(rate)}/hr (${isSatSun ? "Sat–Sun & Holidays" : "Mon–Fri"} rate)`,
        total: rate * slotCount,
        savings: 0,
        note: `Plus 12% VAT. Exclusive use of karts, track, function room & staff (${activeBranchInfo.fullTrackSessionsPerHr}).`,
      };
    }

    const isFriSun = dow === 0 || dow === 5 || dow === 6;
    const firstHr = isFriSun ? 5000 : 4000;
    const extraHr = isFriSun ? 4000 : 3000;
    const roomTotal = firstHr + Math.max(0, slotCount - 1) * extraHr;
    const rideRate = branch === "sm-north" ? 1200 : 700;
    const ridesRaw = rideRate * eventDrivers;
    const discount = eventDrivers >= 10 ? Math.round(ridesRaw * 0.05) : 0;
    return {
      title: `Function Room (${slotCount}h) + ${eventDrivers} Ala Carte Rides (${eventOccasion})`,
      detail: `Room ${formatPHP(roomTotal)} + Rides ${formatPHP(ridesRaw - discount)}`,
      total: roomTotal + ridesRaw - discount,
      savings: discount,
      note:
        eventDrivers >= 10
          ? "Includes 5% ala carte ride discount for 10+ drivers. Holds up to 100 guests."
          : "Semi-private function room holds up to 100 guests (tables & chairs included).",
    };
  }, [
    mode,
    effectiveKartClass,
    branch,
    rideCount,
    drivers,
    simCategory,
    simDurationIdx,
    withMotion,
    simTitle,
    academyOption,
    privateOneOnOne,
    selectedDay,
    selectedSlots,
    eventType,
    eventOccasion,
    eventDrivers,
    activeBranchInfo,
  ]);

  function handleConfirmBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const num = Math.floor(1000 + Math.random() * 9000);
    const bTag = branch === "sm-north" ? "QC" : "ANT";
    const mTag = mode.toUpperCase();
    setBookingRef(`EKR-${bTag}-${mTag}-${num}`);
  }

  function resetBooking() {
    setBookingRef(null);
    setSelectedDay(null);
    setSelectedSlots([]);
    setStep(1);
  }

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Top Branch + Category Bar */}
      <div className="bg-[var(--bg-carbon)] border border-[var(--line-dark)] rounded-tr-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--line-dark)]">
          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[var(--ink-light)]">
              Select a Date &amp; Reserve Your Track Slot
            </h1>
          </div>

          {/* Branch Switcher */}
          <div className="inline-flex bg-[var(--bg-asphalt)] p-1 rounded-tr-xl border border-[var(--line-dark)] self-start">
            {(["sm-north", "antipolo"] as BranchId[]).map((bId) => {
              const b = BRANCHES[bId];
              const disabled = mode === "sim" && bId === "antipolo";
              const active = branch === bId;
              return (
                <button
                  key={bId}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setBranch(bId);
                    setSelectedDay(null);
                    setSelectedSlots([]);
                    setStep(1);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-display font-bold rounded-tr-lg transition-colors ${
                    disabled
                      ? "opacity-40 cursor-not-allowed text-[var(--ink-light-muted)]"
                      : active
                      ? "bg-[var(--f1-red)] text-[var(--ink-light)] cursor-pointer"
                      : "text-[var(--ink-light-muted)] hover:text-[var(--ink-light)] cursor-pointer"
                  }`}
                >
                  {b.shortName} ({b.trackLengthMeters}m)
                </button>
              );
            })}
          </div>
        </div>

        {/* Booking Category Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { id: "race" as const, label: "Kart Race Heats", sub: "7-min electric sessions" },
            { id: "sim" as const, label: "Full-Motion Sim", sub: "SM North EDSA only" },
            { id: "event" as const, label: "Private Track & Events", sub: "Full track & 100-pax room" },
            { id: "academy" as const, label: "Cadet & Summer School", sub: "Beginner classes & clinics" },
          ].map((item) => {
                        const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id);
                  if (item.id === "sim") setBranch("sm-north");
                  setSelectedSlots([]);
                  setBookingRef(null);
                  setStep(1);
                }}
                className={`flex items-start gap-2.5 p-3.5 text-left rounded-tr-xl border-2 transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--bg-paddock-elevated)] border-[var(--f1-red)] text-[var(--ink-light)]"
                    : "bg-[var(--bg-asphalt)] border-[var(--line-dark)] text-[var(--ink-light-muted)] hover:border-[var(--ink-light-muted)]"
                }`}
              >
                
                <div>
                  <span className="block font-display font-bold text-sm text-[var(--ink-light)]">
                    {item.label}
                  </span>
                  <span className="block text-[11px] text-[var(--ink-light-muted)]">
                    {item.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3-Step DragonSmash-inspired Interactive Stepper */}
        <ol className="grid grid-cols-3 gap-2 pt-2">
          {[
            { num: 1 as const, label: "Choose a date" },
            { num: 2 as const, label: "Select time slots & package" },
            { num: 3 as const, label: "Review & pay" },
          ].map((s) => {
            const isCurrent = step === s.num && !bookingRef;
            const isDone = step > s.num || Boolean(bookingRef);
            const canClick = !bookingRef && s.num < step;
            return (
              <li key={s.num}>
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && goToStep(s.num)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-tr-xl border text-left transition-colors ${
                    isCurrent
                      ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)] text-[var(--ink-light)]"
                      : isDone
                      ? "bg-[var(--bg-paddock)] border-[var(--signal-green)]/50 text-[var(--ink-light)] hover:border-[var(--f1-red)] cursor-pointer"
                      : "bg-[var(--bg-asphalt)] border-[var(--line-dark)] text-[var(--ink-light-muted)] cursor-default"
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 text-xs font-black rounded-tr-md shrink-0 ${
                      isCurrent
                        ? "bg-[var(--f1-red)] text-[var(--ink-light)]"
                        : isDone
                        ? "bg-[var(--signal-green)] text-[var(--bg-asphalt)]"
                        : "bg-[var(--bg-paddock)] text-[var(--ink-light-muted)]"
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="text-xs sm:text-sm font-display font-bold truncate">
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* CONFIRMATION RECEIPT */}
      {bookingRef ? (
        <div className="bg-[var(--bg-carbon)] f1-frame-red p-6 sm:p-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[var(--signal-green)] font-bold text-sm">
                
                Grid Reservation Logged (Live Demo Preview)
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-light)]">
                Reference: <span className="text-[var(--f1-red)] tabular-nums">{bookingRef}</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-light-muted)]">
                Thank you, <strong className="text-[var(--ink-light)]">{fullName}</strong>. Your reservation for{" "}
                <strong className="text-[var(--ink-light)]">{summary.title}</strong> at{" "}
                <strong className="text-[var(--ink-light)]">{activeBranchInfo.name}</strong> on{" "}
                <strong className="text-[var(--ink-light)]">
                  {selectedDay?.weekdayName}, {selectedDay?.monthShort} {selectedDay?.dayNum}, {selectedDay?.year}
                </strong>{" "}
                ({selectedSlots.join(", ")}) is ready for confirmation.
              </p>
            </div>

            <div className="bg-[var(--bg-asphalt)] border border-[var(--line-dark)] p-5 rounded-tr-xl min-w-[260px]">
              <p className="text-xs text-[var(--ink-light-muted)]">Total Due</p>
              <p className="font-display font-black text-3xl text-[var(--ink-light)] tabular-nums mt-1">
                {formatPHP(summary.total)}
              </p>
              <p className="text-xs text-[var(--ink-light-muted)] mt-2">
                Method:{" "}
                <span className="text-[var(--ink-light)] font-semibold">
                  {paymentMethod === "gcash"
                    ? `GCash (${CONTACT.mobile})`
                    : paymentMethod === "bdo"
                    ? `BDO ${CONTACT.bdoAccountName} (#${CONTACT.bdoAccountNumber})`
                    : "Cash / Card at Circuit"}
                </span>
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--line-dark)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT.racefacerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold px-6 py-3 rounded-tr-xl transition-colors"
              >
                Complete RaceFacer Timing Profile
                
              </a>
              <button
                type="button"
                onClick={resetBooking}
                className="inline-flex items-center gap-2 bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] text-[var(--ink-light)] border border-[var(--line-dark)] font-semibold px-5 py-3 rounded-tr-xl transition-colors cursor-pointer"
              >
                
                Book Another Date
              </button>
            </div>
            <p className="text-xs text-[var(--ink-light-muted)]">
              Race Control: {CONTACT.phone} · {CONTACT.mobile}
            </p>
          </div>
        </div>
      ) : null}

      {/* STEP 1: 3-MONTH VISUAL CALENDAR GRID */}
      {!bookingRef && step === 1 && (
        <section aria-labelledby="step1-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2
              id="step1-heading"
              className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)]"
            >
              Select an Available Date
            </h2>

            {/* 3-Month Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Select booking month (up to 3 months in advance)"
              className="inline-flex bg-[var(--bg-carbon)] p-1 rounded-tr-xl border border-[var(--line-dark)] self-start"
            >
              {months.map((m, idx) => (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  aria-selected={activeMonthIdx === idx}
                  onClick={() => setActiveMonthIdx(idx)}
                  className={`px-4 py-2 text-xs sm:text-sm font-display font-bold rounded-tr-lg transition-colors cursor-pointer ${
                    activeMonthIdx === idx
                      ? "bg-[var(--f1-red)] text-[var(--ink-light)]"
                      : "text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="hidden lg:grid grid-cols-7 gap-3 text-center text-xs font-bold text-[var(--ink-light-muted)] pb-1">
            {WEEKDAYS_SHORT.map((wd) => (
              <div key={wd}>{wd}</div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {Array.from({ length: months[activeMonthIdx]?.leadingBlanks ?? 0 }).map((_, idx) => (
              <div key={`blank-${idx}`} className="hidden lg:block" aria-hidden="true" />
            ))}

            {(months[activeMonthIdx]?.days ?? []).map((day) => {
              const isAntipoloClosed =
                branch === "antipolo" && day.dow === 1 && mode !== "event";
              const isAcademySunday = mode === "academy" && day.dow === 0;
              const disabled = day.isPast || day.isBeyondLimit || isAntipoloClosed || isAcademySunday;

              let promoBadge: string | null = null;
              if (!day.isPast && !day.isBeyondLimit) {
                if (day.isLastWednesday && branch === "sm-north" && mode === "race") {
                  promoBadge = "Pinoy Cup Night";
                } else if (day.dow === 3 && mode === "race") {
                  promoBadge = "20% Off · Wed";
                } else if (day.dow === 2 && mode === "race") {
                  promoBadge = "TikTok Tue · 20% Off";
                } else if (
                  mode === "race" &&
                  ((branch === "sm-north" && day.dow >= 1 && day.dow <= 4) ||
                    (branch === "antipolo" && day.dow >= 2 && day.dow <= 4))
                ) {
                  promoBadge = "+20% Ride Time";
                }
              }

              return (
                <button
                  key={day.iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelectDate(day)}
                  className={`group flex flex-col justify-between p-4 text-left rounded-tr-2xl border-2 transition-colors min-h-[146px] ${
                    disabled
                      ? "bg-[var(--bg-asphalt)] border-[var(--line-dark)]/50 opacity-40 cursor-not-allowed"
                      : "bg-[var(--bg-carbon)] border-[var(--line-dark)] hover:border-[var(--f1-red)] hover:bg-[var(--bg-paddock)] cursor-pointer"
                  }`}
                >
                  <div>
                    <div className="text-xs text-[var(--ink-light-muted)] font-semibold">
                      {day.monthShort} {day.year}
                    </div>
                    <p className="font-display font-black text-3xl sm:text-4xl text-[var(--ink-light)] tabular-nums mt-1.5 leading-none">
                      {day.dayNum}
                    </p>
                    <p className="text-xs font-semibold text-[var(--ink-light-muted)] mt-1">
                      {day.weekdayName}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[var(--line-dark)] space-y-1.5 min-h-[24px]">
                    {disabled ? (
                      !day.isPast && !day.isBeyondLimit ? (
                        <span className="block text-[11px] font-semibold text-[var(--ink-light-muted)]">
                          {isAntipoloClosed ? "Closed (Events Only)" : "No Cadet Class"}
                        </span>
                      ) : null
                    ) : (
                      <>
                        {promoBadge && (
                          <span className="inline-block text-[10px] font-bold bg-[var(--f1-red)] text-[var(--ink-light)] px-1.5 py-0.5 rounded">
                            {promoBadge}
                          </span>
                        )}
                        <span className="block text-xs font-bold text-[var(--ink-light)] group-hover:text-[var(--f1-red)] transition-colors">
                          View slots
                        </span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* STEP 2: VISUAL TIME SLOT GRID + PACKAGE CONFIG */}
      {!bookingRef && step === 2 && selectedDay && (
        <section aria-labelledby="step2-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[var(--bg-carbon)] f1-frame-dark p-6 sm:p-8 space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line-dark)]">
              <div>
                                <h2
                  id="step2-heading"
                  className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)]"
                >
                  {selectedDay.weekdayName}, {selectedDay.monthShort} {selectedDay.dayNum}, {selectedDay.year}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-light)] bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] border border-[var(--line-dark)] px-3.5 py-2 rounded-tr-lg transition-colors cursor-pointer"
              >
                
                Change Date
              </button>
            </div>

            {/* Visual Time-Slot Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[var(--ink-light)] flex items-center gap-2">
                  
                  {mode === "event"
                    ? "Select 1 or More Hourly Track Blocks"
                    : "Select Your Start Time Slot"}
                </h3>
                <span className="text-xs text-[var(--ink-light-muted)]">
                  {selectedSlots.length > 0 ? `${selectedSlots.length} selected` : "Tap a slot"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {availableSlots.map((slot) => {
                  const active = selectedSlots.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => toggleSlot(slot)}
                      className={`p-3 rounded-tr-xl border-2 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--f1-red)] border-[var(--f1-red)] text-[var(--ink-light)]"
                          : "bg-[var(--bg-asphalt)] border-[var(--line-dark)] text-[var(--ink-light)] hover:border-[var(--f1-red)]"
                      }`}
                    >
                      <span className="block font-display font-bold text-base tabular-nums">
                        {slot}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? "text-[var(--ink-light)]/90" : "text-[var(--signal-green)]"
                        }`}
                      >
                        {active ? "Selected" : "Available"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mode-Specific Package Selector */}
            {mode === "race" && (
              <div className="space-y-4 pt-4 border-t border-[var(--line-dark)]">
                <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                  Select Kart Class, Rides &amp; Drivers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {KART_CLASSES.map((kart) => {
                    const prices = kart.prices[branch];
                    const disabled = !prices;
                    const active = effectiveKartClass === kart.id;
                    return (
                      <button
                        key={kart.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setKartClass(kart.id)}
                        className={`p-4 text-left rounded-tr-xl border-2 transition-colors ${
                          disabled
                            ? "opacity-40 cursor-not-allowed bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                            : active
                            ? "bg-[var(--bg-paddock-elevated)] border-[var(--f1-red)] cursor-pointer"
                            : "bg-[var(--bg-asphalt)] border-[var(--line-dark)] hover:border-[var(--ink-light-muted)] cursor-pointer"
                        }`}
                      >
                        <span className="block font-display font-bold text-sm text-[var(--ink-light)]">
                          {kart.name}
                        </span>
                        <span className="block text-[11px] text-[var(--ink-light-muted)] mt-1">
                          {kart.heightLimit} · {kart.weightLimit}
                        </span>
                        <span className="block font-display font-black text-base text-[var(--f1-red)] tabular-nums mt-2">
                          {prices ? `From ${formatPHP(prices[1])}` : "SM North only"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {([1, 2, 3] as const).map((cnt) => {
                    const activeKart = KART_CLASSES.find((k) => k.id === effectiveKartClass) ?? KART_CLASSES[0];
                    const prices = activeKart.prices[branch] ?? activeKart.prices["sm-north"]!;
                    const active = rideCount === cnt;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setRideCount(cnt)}
                        className={`p-3.5 text-left rounded-tr-xl border-2 transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                            : "bg-[var(--bg-asphalt)] border-[var(--line-dark)] hover:border-[var(--ink-light-muted)]"
                        }`}
                      >
                        <span className="block font-display font-bold text-sm text-[var(--ink-light)]">
                          {cnt} {cnt === 1 ? "Ride" : "Rides"}
                        </span>
                        <span className="block font-display font-black text-xl text-[var(--ink-light)] tabular-nums mt-0.5">
                          {formatPHP(prices[cnt])}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label htmlFor="step2-drivers" className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5">
                    Number of Drivers
                  </label>
                  <select
                    id="step2-drivers"
                    value={drivers}
                    onChange={(e) => setDrivers(Number(e.target.value))}
                    className="w-full sm:w-56 bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)] tabular-nums"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Driver" : "Drivers"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {mode === "sim" && (
              <div className="space-y-4 pt-4 border-t border-[var(--line-dark)]">
                <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                  Configure Full-Motion Simulator (SM North EDSA)
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(["adult", "junior"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSimCategory(cat)}
                      className={`p-3.5 text-left rounded-tr-xl border-2 cursor-pointer ${
                        simCategory === cat
                          ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                          : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                      }`}
                    >
                      <span className="block font-display font-bold text-sm text-[var(--ink-light)]">
                        {cat === "adult" ? "Adult Rate" : "Junior Rate"}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {SIM_RATES[simCategory].map((tier, idx) => (
                    <button
                      key={tier.duration}
                      type="button"
                      onClick={() => setSimDurationIdx(idx)}
                      className={`p-3.5 text-left rounded-tr-xl border-2 cursor-pointer ${
                        simDurationIdx === idx
                          ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                          : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                      }`}
                    >
                      <span className="block text-xs text-[var(--ink-light-muted)]">{tier.duration}</span>
                      <span className="block font-display font-black text-xl text-[var(--ink-light)] tabular-nums mt-0.5">
                        {formatPHP(tier.basePrice + (withMotion ? SIM_RATES.motionAddOn : 0))}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-3.5 bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-tr-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={withMotion}
                      onChange={(e) => setWithMotion(e.target.checked)}
                      className="w-5 h-5 accent-[var(--f1-red)]"
                    />
                    <span className="text-xs font-semibold text-[var(--ink-light)]">
                      Full-Motion Hydraulic Platform (+{formatPHP(SIM_RATES.motionAddOn)})
                    </span>
                  </label>
                  <select
                    aria-label="Preferred racing simulator title"
                    value={simTitle}
                    onChange={(e) => setSimTitle(e.target.value)}
                    className="bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                  >
                    {SIM_RATES.titles.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {mode === "event" && (
              <div className="space-y-4 pt-4 border-t border-[var(--line-dark)]">
                <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                  Private Track &amp; Function Room Setup
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setEventType("full-track")}
                    className={`p-4 text-left rounded-tr-xl border-2 cursor-pointer ${
                      eventType === "full-track"
                        ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                        : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                    }`}
                  >
                    <span className="block font-display font-bold text-base text-[var(--ink-light)]">
                      Closed-Door Full Track Rental
                    </span>
                    <span className="block text-xs text-[var(--ink-light-muted)] mt-1">
                      {formatPHP(activeBranchInfo.fullTrackWeekday)}–{formatPHP(activeBranchInfo.fullTrackWeekend)}/hr
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventType("function-room")}
                    className={`p-4 text-left rounded-tr-xl border-2 cursor-pointer ${
                      eventType === "function-room"
                        ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                        : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                    }`}
                  >
                    <span className="block font-display font-bold text-base text-[var(--ink-light)]">
                      Function Room + Ala Carte Rides
                    </span>
                    <span className="block text-xs text-[var(--ink-light-muted)] mt-1">
                      ₱4,000–₱5,000/hr · Up to 100 guests
                    </span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="evt-occ" className="block text-xs text-[var(--ink-light-muted)] mb-1">
                      Occasion
                    </label>
                    <select
                      id="evt-occ"
                      value={eventOccasion}
                      onChange={(e) => setEventOccasion(e.target.value)}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                    >
                      <option>Corporate Team Building</option>
                      <option>Birthday Party</option>
                      <option>Company Outing / Year-End</option>
                      <option>Barkada Mini-GP</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="evt-drv" className="block text-xs text-[var(--ink-light-muted)] mb-1">
                      Estimated Drivers
                    </label>
                    <input
                      id="evt-drv"
                      type="text"
                      inputMode="numeric"
                      value={eventDrivers}
                      onChange={(e) => {
                        const v = parseInt(e.target.value.replace(/\D/g, ""), 10);
                        setEventDrivers(Number.isNaN(v) ? 1 : Math.min(100, Math.max(1, v)));
                      }}
                      className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            )}

            {mode === "academy" && (
              <div className="space-y-4 pt-4 border-t border-[var(--line-dark)]">
                <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                  Choose Cadet School, Summer Program or Clinic
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACADEMY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAcademyOption(opt.id)}
                      className={`p-4 text-left rounded-tr-xl border-2 cursor-pointer ${
                        academyOption === opt.id
                          ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                          : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
                      }`}
                    >
                      <span className="block font-display font-bold text-sm text-[var(--ink-light)]">
                        {opt.label}
                      </span>
                      <span className="block text-[11px] text-[var(--ink-light-muted)] mt-1">
                        {opt.sub}
                      </span>
                      <span className="block font-display font-black text-lg text-[var(--f1-red)] tabular-nums mt-2">
                        {formatPHP(opt.price)}
                      </span>
                    </button>
                  ))}
                </div>
                {academyOption.startsWith("cadet") && (
                  <label className="flex items-center gap-3 p-3.5 bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-tr-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privateOneOnOne}
                      onChange={(e) => setPrivateOneOnOne(e.target.checked)}
                      className="w-5 h-5 accent-[var(--f1-red)]"
                    />
                    <span className="text-xs font-semibold text-[var(--ink-light)]">
                      Upgrade to Private 1-on-1 Instruction (+₱1,000)
                    </span>
                  </label>
                )}
              </div>
            )}
          </div>

          {/* Right 4 cols: Live Telemetry Card + Continue to Step 3 */}
          <aside className="lg:col-span-4 bg-[var(--bg-carbon)] f1-frame-red p-6 space-y-5 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-[var(--line-dark)] pb-3">
              <span className="font-display font-bold text-sm text-[var(--f1-red)]">
                BOOKING SUMMARY
              </span>
              <span className="text-xs font-bold text-[var(--ink-light-muted)]">
                {activeBranchInfo.code}
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[var(--ink-light-muted)]">
                {selectedDay.weekdayName}, {selectedDay.monthShort} {selectedDay.dayNum} ·{" "}
                {selectedSlots.length > 0 ? selectedSlots.join(", ") : "No time selected yet"}
              </p>
              <p className="font-display font-bold text-xl text-[var(--ink-light)]">
                {summary.title}
              </p>
              <p className="text-xs text-[var(--ink-light-muted)]">{summary.detail}</p>
            </div>

            <div className="py-4 border-y border-[var(--line-dark)] space-y-2 text-sm">
              {summary.savings > 0 && (
                <div className="flex justify-between text-[var(--signal-green)]">
                  <span>Savings</span>
                  <span className="font-bold tabular-nums">−{formatPHP(summary.savings)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-[var(--ink-light)]">Estimated Total</span>
                <span className="font-display font-black text-3xl text-[var(--ink-light)] tabular-nums">
                  {formatPHP(summary.total)}
                </span>
              </div>
            </div>

            <p className="text-xs text-[var(--ink-light-muted)] leading-relaxed">{summary.note}</p>

            <button
              type="button"
              disabled={selectedSlots.length === 0}
              onClick={() => setStep(3)}
              className={`w-full inline-flex items-center justify-center gap-2 font-display font-bold text-base py-3.5 rounded-tr-xl transition-colors ${
                selectedSlots.length === 0
                  ? "bg-[var(--bg-paddock)] text-[var(--ink-light-muted)] cursor-not-allowed"
                  : "bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] cursor-pointer"
              }`}
            >
              Continue to Review &amp; Pay
              
            </button>
          </aside>
        </section>
      )}

      {/* STEP 3: REVIEW, DRIVER DETAILS & PAYMENT */}
      {!bookingRef && step === 3 && selectedDay && (
        <section aria-labelledby="step3-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleConfirmBooking}
            className="lg:col-span-8 bg-[var(--bg-carbon)] f1-frame-dark p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--line-dark)]">
              <div>
                                <h2
                  id="step3-heading"
                  className="font-display font-black text-2xl sm:text-3xl text-[var(--ink-light)]"
                >
                  Driver Details &amp; Settlement
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-light)] bg-[var(--bg-paddock)] hover:bg-[var(--bg-paddock-elevated)] border border-[var(--line-dark)] px-3.5 py-2 rounded-tr-lg transition-colors cursor-pointer"
              >
                
                Back to Slots
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="b-name" className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="b-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Juan Dela Cruz"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
                />
              </div>
              <div>
                <label htmlFor="b-email" className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="b-email"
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
              <div>
                <label htmlFor="b-phone" className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5">
                  Mobile / Viber *
                </label>
                <input
                  id="b-phone"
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
            </div>

            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-[var(--ink-light-muted)]">
                Select Payment Option
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "gcash" as const, label: "GCash Transfer", sub: CONTACT.mobile },
                  { id: "bdo" as const, label: "BDO Direct Deposit", sub: CONTACT.bdoAccountName },
                  { id: "onsite" as const, label: "Pay at Circuit", sub: "Cash or Credit Card" },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-center gap-2.5 p-3.5 rounded-tr-xl border-2 cursor-pointer transition-colors ${
                      paymentMethod === pm.id
                        ? "bg-[var(--f1-red-soft)] border-[var(--f1-red)]"
                        : "bg-[var(--bg-asphalt)] border-[var(--line-dark)]"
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
                      <span className="block text-xs font-bold text-[var(--ink-light)]">{pm.label}</span>
                      <span className="block text-[11px] text-[var(--ink-light-muted)]">{pm.sub}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="b-notes" className="block text-xs font-semibold text-[var(--ink-light-muted)] mb-1.5">
                Optional Notes (Birthday ID, Cadet child&apos;s age, group heat request)
              </label>
              <input
                id="b-notes"
                type="text"
                placeholder="e.g., Birthday celebrant or Cadet student age 8"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[var(--bg-asphalt)] border border-[var(--line-dark)] rounded-md px-3.5 py-2.5 text-sm text-[var(--ink-light)]"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--f1-red)] hover:bg-[var(--f1-red-hover)] text-[var(--ink-light)] font-display font-bold text-base px-8 py-3.5 rounded-tr-xl transition-colors cursor-pointer"
            >
              Confirm Grid Reservation
            </button>
          </form>

          <aside className="lg:col-span-4 bg-[var(--bg-carbon)] f1-frame-red p-6 space-y-5">
            <h3 className="font-display font-bold text-sm text-[var(--f1-red)] border-b border-[var(--line-dark)] pb-3">
              FINAL REVIEW
            </h3>
            <div className="space-y-1.5 text-sm">
              <p className="font-display font-bold text-lg text-[var(--ink-light)]">{summary.title}</p>
              <p className="text-xs text-[var(--ink-light-muted)]">{activeBranchInfo.name}</p>
              <p className="text-xs text-[var(--ink-light)] font-semibold">
                {selectedDay.weekdayName}, {selectedDay.monthShort} {selectedDay.dayNum}, {selectedDay.year} · {selectedSlots.join(", ")}
              </p>
            </div>
            <div className="py-4 border-y border-[var(--line-dark)] flex items-baseline justify-between">
              <span className="font-semibold text-[var(--ink-light)]">Total</span>
              <span className="font-display font-black text-3xl text-[var(--ink-light)] tabular-nums">
                {formatPHP(summary.total)}
              </span>
            </div>
            <div className="space-y-2 text-xs text-[var(--ink-light-muted)]">
              <p className="flex items-start gap-2">
                
                Closed-toe shoes required. Helmets &amp; balaclavas included.
              </p>
              <p className="flex items-start gap-2">
                
                BDO: {CONTACT.bdoAccountName} #{CONTACT.bdoAccountNumber} · GCash: {CONTACT.mobile}
              </p>
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}
