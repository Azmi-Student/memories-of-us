"use client";

import { useState } from "react";
import type { MemoryItem } from "@/types/memory";
import { formatPolaroidDate } from "@/lib/dateUtils";
import { PolaroidCard } from "@/components/PolaroidCard";
import { PhotoModal } from "@/components/PhotoModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  DoodleHeart,
  DoodleSparkle,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

interface MemoryTimelineProps {
  memories: MemoryItem[];
}

type SortOrder = "newest" | "oldest";

export function MemoryTimeline({ memories }: MemoryTimelineProps) {
  const [selectedMonth, setSelectedMonth] = useState<number | "all">("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("oldest");
  const [activeMemoryId, setActiveMemoryId] = useState<string | null>(null);

  const monthOptions = Array.from(
    new Set(memories.map((item) => item.month))
  ).toSorted((a, b) => a - b);

  const visibleMemories = memories
    .filter((item) =>
      selectedMonth === "all" ? true : item.month === selectedMonth
    )
    .toSorted((a, b) =>
      sortOrder === "oldest"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date)
    );

  const activeIndex = activeMemoryId
    ? visibleMemories.findIndex((item) => item.id === activeMemoryId)
    : -1;
  const activeMemory =
    activeIndex >= 0 ? visibleMemories[activeIndex] ?? null : null;

  function handlePrev() {
    if (visibleMemories.length === 0 || activeIndex < 0) return;
    const prevIndex =
      (activeIndex - 1 + visibleMemories.length) % visibleMemories.length;
    setActiveMemoryId(visibleMemories[prevIndex].id);
  }

  function handleNext() {
    if (visibleMemories.length === 0 || activeIndex < 0) return;
    const nextIndex = (activeIndex + 1) % visibleMemories.length;
    setActiveMemoryId(visibleMemories[nextIndex].id);
  }

  return (
    <div className="w-full">
      <ScrollReveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[clamp(1.9rem,4vw,2.6rem)] font-semibold leading-tight text-ink">
                Monthly Highlights
              </h2>
              <DoodleSparkle className="h-7 w-7 -rotate-6 text-cocoa/80" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-taupe-deep sm:text-base">
              Pilih bulan untuk menyaring momen, atau ketuk foto polaroid untuk
              membaca cerita lengkapnya.
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <span className="text-sm font-medium text-taupe-deep">Urutan:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={sortOrder === "oldest"}
                onClick={() => setSortOrder("oldest")}
                className={`min-h-11 rounded-sm px-3.5 text-sm font-semibold transition-colors ${
                  sortOrder === "oldest"
                    ? "bg-cocoa text-paper"
                    : "border border-sand-border bg-paper text-ink hover:bg-blush"
                }`}
              >
                Terlama
              </button>
              <button
                type="button"
                aria-pressed={sortOrder === "newest"}
                onClick={() => setSortOrder("newest")}
                className={`min-h-11 rounded-sm px-3.5 text-sm font-semibold transition-colors ${
                  sortOrder === "newest"
                    ? "bg-cocoa text-paper"
                    : "border border-sand-border bg-paper text-ink hover:bg-blush"
                }`}
              >
                Terbaru
              </button>
            </div>
          </div>
        </div>

        {monthOptions.length > 0 ? (
          <div
            role="group"
            aria-label="Filter kenangan berdasarkan bulan"
            className="no-scrollbar -mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            <button
              type="button"
              aria-pressed={selectedMonth === "all"}
              onClick={() => setSelectedMonth("all")}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-sm px-4 text-sm font-semibold transition-colors ${
                selectedMonth === "all"
                  ? "bg-cocoa text-paper"
                  : "border border-sand-border bg-paper text-ink hover:bg-blush"
              }`}
            >
              Semua ({memories.length})
            </button>
            {monthOptions.map((month) => {
              const isActive = selectedMonth === month;
              return (
                <button
                  key={month}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedMonth(month)}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-sm px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-cocoa text-paper"
                      : "border border-sand-border bg-paper text-ink hover:bg-blush"
                  }`}
                >
                  Bulan {month}
                </button>
              );
            })}
          </div>
        ) : null}
      </ScrollReveal>

      {visibleMemories.length === 0 ? (
        <div className="mt-10 rounded-sm border border-dashed border-cocoa/40 bg-paper px-6 py-12 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            Belum ada kenangan di pilihan ini.
          </p>
          <p className="mt-2 text-sm text-taupe-deep">
            {selectedMonth !== "all"
              ? "Tampilkan semua bulan untuk melihat seluruh koleksi foto."
              : "Tambahkan foto ke public/images/ dan entri baru di data/memories.ts."}
          </p>
          {selectedMonth !== "all" ? (
            <button
              type="button"
              onClick={() => setSelectedMonth("all")}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-sm bg-cocoa px-5 text-sm font-semibold text-paper transition-colors hover:bg-ink"
            >
              Tampilkan Semua Bulan
            </button>
          ) : null}
        </div>
      ) : (
        <div
          key={`${selectedMonth}-${sortOrder}`}
          style={{ animationDuration: "320ms" }}
          className="animate-paper-settle mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10"
        >
          {visibleMemories.map((item, index) => (
            <ScrollReveal
              key={item.id}
              variant="polaroid-drop"
              delayMs={Math.min(index * 80, 320)}
              className="mx-auto w-full max-w-[20.5rem] sm:max-w-none"
            >
              <PolaroidCard
                imageUrl={item.imageUrl}
                alt={item.alt}
                caption={item.caption}
                dateLabel={formatPolaroidDate(item.date)}
                location={item.location}
                rotation={item.rotation}
                decoration={item.decoration}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 30vw"
                onSelect={() => setActiveMemoryId(item.id)}
                ariaLabel={`Buka cerita ${item.title}, Bulan ${item.month}`}
              />
            </ScrollReveal>
          ))}

          {selectedMonth === "all" &&
          visibleMemories.length > 0 &&
          visibleMemories.length % 3 !== 0 ? (
            <ScrollReveal
              variant="stamp-press"
              delayMs={Math.min(visibleMemories.length * 80, 320)}
              className="flex items-center"
            >
              <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[20rem] rotate-1 flex-col items-center justify-center bg-paper-strip/90 px-6 py-8 text-center shadow-[0_8px_22px_rgba(62,53,47,0.09)] ring-1 ring-sand-border/80">
                <span className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2">
                  <WashiTape variant="plain" className="h-6 w-20" />
                </span>
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xs border border-dashed border-cocoa/35 px-4 py-6">
                  <DoodleHeart className="h-7 w-7 text-rose-muted" />
                  <p className="font-handwriting text-3xl leading-tight text-espresso">
                    next chapter...
                  </p>
                  <p className="max-w-[18ch] text-sm leading-relaxed text-taupe-deep">
                    Ruang untuk momen bulan berikutnya.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ) : null}
        </div>
      )}

      <PhotoModal
        memory={activeMemory}
        totalCount={visibleMemories.length}
        currentIndex={activeIndex}
        onClose={() => setActiveMemoryId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
