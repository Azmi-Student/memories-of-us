"use client";

import { useSyncExternalStore } from "react";
import {
  formatPolaroidDate,
  getRelationshipStats,
  parseLocalDate,
} from "@/lib/dateUtils";

interface DaysCounterProps {
  anniversaryDate: string;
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

export function DaysCounter({ anniversaryDate }: DaysCounterProps) {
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

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="min-h-9 font-handwriting text-[clamp(1.6rem,3.6vw,2.3rem)] leading-tight text-muted">
        {stats ? stats.subtitle : "Every month of little moments"}
      </p>

      <div className="ticket-stub inline-flex min-h-10 flex-wrap items-center justify-center gap-2.5 rounded-xs border border-dashed border-caramel/40 px-5 py-1.5 text-sm shadow-[0_1px_2px_rgba(59,47,40,0.14),0_6px_14px_rgba(59,47,40,0.10),inset_0_1px_0_rgba(255,255,255,0.65)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5">
        <span className="font-semibold tabular-nums text-ink">
          {stats ? `${stats.totalDays} Hari Bersama` : "Menghitung hari..."}
        </span>
        <span aria-hidden="true" className="text-caramel/55">
          /
        </span>
        <span className="text-memo-muted">
          Sejak {formatPolaroidDate(anniversaryDate)}
        </span>
      </div>
    </div>
  );
}
