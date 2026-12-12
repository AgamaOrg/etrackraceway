"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  CalendarBookingFlow,
  type BookingMode,
} from "@/components/CalendarBookingFlow";
import type { BranchId } from "@/data/ekartData";

function BookPortalInner() {
  const searchParams = useSearchParams();
  const branchParam = searchParams.get("branch");
  const modeParam = searchParams.get("mode");

  const initialBranch: BranchId =
    branchParam === "antipolo" ? "antipolo" : "sm-north";
  const initialMode: BookingMode =
    modeParam === "sim" || modeParam === "event" || modeParam === "academy"
      ? modeParam
      : "race";

  return (
    <CalendarBookingFlow
      initialBranch={initialBranch}
      initialMode={initialMode}
    />
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-asphalt)] text-[var(--ink-light)]">
      <Navbar />

      <main className="flex-1">

        <Suspense
          fallback={
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-16 text-sm text-[var(--ink-light-muted)]">
              Loading track calendar...
            </div>
          }
        >
          <BookPortalInner />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
