"use client";

import { useSyncExternalStore } from "react";
import {
  formatCelebrationMonth,
  formatPolaroidDate,
  getRelationshipStats,
  parseLocalDate,
} from "@/lib/dateUtils";
import { DoodleHeart } from "@/components/icons/ScrapbookDecorations";

interface DaysCounterProps {
  anniversaryDate: string;
  variant: "hero" | "footer";
}

function subscribeNoop() {
  return () => {};
}

function getClientDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getServerDateKey(): null {
  return null;
}

export function DaysCounter({ anniversaryDate, variant }: DaysCounterProps) {
  // Read local calendar date via useSyncExternalStore so cacheComponents prerenders deterministically.
  const todayKey = useSyncExternalStore(
    subscribeNoop,
    getClientDateKey,
    getServerDateKey
  );

  const todayDate = todayKey ? parseLocalDate(todayKey) : null;
  const stats = todayDate
    ? getRelationshipStats(anniversaryDate, todayDate)
    : null;
  const celebrationMonth = todayDate ? formatCelebrationMonth(todayDate) : null;

  if (variant === "footer") {
    return (
      <p className="min-h-6 text-sm text-taupe">
        {celebrationMonth ? (
          <>
            Edisi bulan{" "}
            <span className="font-semibold text-ink">{celebrationMonth}</span>
          </>
        ) : (
          <span>Menghitung bulan berjalan...</span>
        )}
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="inline-flex min-h-9 items-center justify-center gap-2 font-handwriting text-[clamp(1.6rem,3.6vw,2.35rem)] leading-tight text-espresso">
        <span>
          {stats ? stats.subtitle : "Every month of little moments"}
        </span>
        <DoodleHeart className="h-5 w-5 text-ink/85" />
      </p>

      <div className="drop-shadow-[0_3px_8px_rgba(62,53,47,0.08)]">
        <div className="torn-paper-strip inline-flex min-h-10 flex-wrap items-center justify-center gap-2 px-5 py-1.5 text-sm">
          <span className="font-semibold text-ink">
            {stats ? `${stats.totalDays} Days of Us` : "Menghitung hari..."}
          </span>
          <span aria-hidden="true" className="text-taupe">
            /
          </span>
          <span className="text-taupe-deep">
            Sejak {formatPolaroidDate(anniversaryDate)}
          </span>
        </div>
      </div>
    </div>
  );
}
