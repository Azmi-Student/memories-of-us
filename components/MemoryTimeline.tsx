"use client";

import Image from "next/image";
import { useState } from "react";
import type { MemoryItem } from "@/types/memory";
import { formatPolaroidDate } from "@/lib/dateUtils";
import { PhotoModal } from "@/components/PhotoModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  BrassPin,
  SmallSpark,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

interface MemoryTimelineProps {
  memories: MemoryItem[];
}

type TileHardware = "washi-kraft" | "washi-sage" | "pin";

// Curated diverse June-December sets so the initial collapsed gallery shows varied outfits/moods
// and stays evenly balanced across columns.
const DESKTOP_PREVIEW_IDS = [
  "k01",
  "k02",
  "k10",
  "k16",
  "k17",
  "k18",
  "k25",
  "k27",
  "k30",
  "k35",
  "k38",
  "k41",
];

const MOBILE_PREVIEW_IDS = [
  "k03",
  "k02",
  "k12",
  "k10",
  "k20",
  "k18",
  "k23",
  "k27",
  "k30",
  "k32",
  "k38",
  "k40",
];

const TILT_CLASSES = [
  "-rotate-[0.9deg]",
  "rotate-[0.8deg]",
  "-rotate-[0.5deg]",
  "rotate-[0.9deg]",
] as const;

interface CollageTileProps {
  item: MemoryItem;
  aspectClass: string;
  sizes: string;
  hardware?: TileHardware;
  onSelect: () => void;
}

function TileHardwareAccent({ hardware }: { hardware?: TileHardware }) {
  if (hardware === "pin") {
    return (
      <span className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-105">
        <BrassPin className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
    );
  }
  if (hardware === "washi-sage") {
    return (
      <span className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 rotate-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
        <WashiTape variant="sage-plaid" className="h-4 w-14 sm:h-5 sm:w-18" />
      </span>
    );
  }
  if (hardware === "washi-kraft") {
    return (
      <span className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 -rotate-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
        <WashiTape variant="kraft" className="h-4 w-14 sm:h-5 sm:w-18" />
      </span>
    );
  }
  return null;
}

function CollageTile({
  item,
  aspectClass,
  sizes,
  hardware,
  onSelect,
}: CollageTileProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Lihat foto ${item.title} (${formatPolaroidDate(item.date)})`}
      className="paper-shadow group relative block w-full min-h-11 bg-paper p-1.5 text-left ring-1 ring-caramel/15 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-1 hover:[box-shadow:0_2px_4px_rgba(59,47,40,0.18),0_10px_18px_rgba(59,47,40,0.12),0_24px_44px_rgba(59,47,40,0.19),inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.985]"
    >
      <TileHardwareAccent hardware={hardware} />

      <span
        className={`relative block w-full overflow-hidden bg-memo ${aspectClass}`}
      >
        <Image
          src={item.imageUrl}
          alt={item.alt}
          fill
          unoptimized
          sizes={sizes}
          className="object-cover object-[center_22%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="polaroid-photo-recess pointer-events-none absolute inset-0 z-10"
        />
        <span
          aria-hidden="true"
          className="polaroid-sheen pointer-events-none absolute inset-0 z-20"
        />
      </span>
    </button>
  );
}

function MasonryTile({
  item,
  hardware,
  tiltClass = "",
  onSelect,
}: {
  item: MemoryItem;
  hardware?: TileHardware;
  tiltClass?: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Lihat foto ${item.title} (${formatPolaroidDate(item.date)})`}
      className={`paper-shadow group relative block w-full bg-paper p-1.5 pb-2 text-left ring-1 ring-caramel/15 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-1 hover:rotate-0 hover:[box-shadow:0_2px_4px_rgba(59,47,40,0.18),0_10px_18px_rgba(59,47,40,0.12),0_22px_38px_rgba(59,47,40,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.985] ${
        hardware ? "mt-3" : ""
      } ${tiltClass}`}
    >
      <TileHardwareAccent hardware={hardware} />

      <span className="relative block w-full overflow-hidden bg-memo">
        <Image
          src={item.imageUrl}
          alt={item.alt}
          width={item.width ?? 720}
          height={item.height ?? 900}
          unoptimized
          className="block h-auto w-full bg-memo transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
        <span
          aria-hidden="true"
          className="polaroid-photo-recess pointer-events-none absolute inset-0 z-10"
        />
        <span
          aria-hidden="true"
          className="polaroid-sheen pointer-events-none absolute inset-0 z-20"
        />
      </span>

      <span className="mt-1.5 block pr-0.5 text-right font-mono text-[0.68rem] leading-none text-memo-muted/85">
        {formatPolaroidDate(item.date)}
      </span>
    </button>
  );
}

function getSparseHardware(index: number): TileHardware | undefined {
  if (index % 11 === 2) return "washi-kraft";
  if (index % 11 === 6) return "pin";
  if (index % 11 === 9) return "washi-sage";
  return undefined;
}

function NextChapterSlot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`paper-shadow flex w-full flex-col items-center justify-center bg-memo/95 p-2.5 text-center ring-1 ring-caramel/15 ${className}`}
    >
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 border border-dashed border-caramel/35 px-4 py-4">
        <SmallSpark className="animate-spark-twinkle h-4 w-4 text-tape-sage" />
        <p className="font-handwriting text-2xl leading-tight text-ink sm:text-[1.7rem]">
          bersambung...
        </p>
        <p className="max-w-[24ch] text-xs leading-snug text-memo-muted">
          Untuk hari-hari berikutnya bareng kamu.
        </p>
      </div>
    </div>
  );
}

export function MemoryTimeline({ memories }: MemoryTimelineProps) {
  const [activeMemoryId, setActiveMemoryId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const orderedMemories = memories.toSorted((a, b) => {
    const byDate = a.date.localeCompare(b.date);
    return byDate !== 0 ? byDate : a.id.localeCompare(b.id);
  });

  const activeIndex = activeMemoryId
    ? orderedMemories.findIndex((item) => item.id === activeMemoryId)
    : -1;
  const activeMemory =
    activeIndex >= 0 ? (orderedMemories[activeIndex] ?? null) : null;

  function handlePrev() {
    if (orderedMemories.length === 0 || activeIndex < 0) return;
    const prevIndex =
      (activeIndex - 1 + orderedMemories.length) % orderedMemories.length;
    setActiveMemoryId(orderedMemories[prevIndex].id);
  }

  function handleNext() {
    if (orderedMemories.length === 0 || activeIndex < 0) return;
    const nextIndex = (activeIndex + 1) % orderedMemories.length;
    setActiveMemoryId(orderedMemories[nextIndex].id);
  }

  const slotMap = new Map<number, MemoryItem>();
  const byId = new Map<string, MemoryItem>();
  for (const item of orderedMemories) {
    byId.set(item.id, item);
    if (item.featuredSlot !== undefined) {
      slotMap.set(item.featuredSlot, item);
    }
  }

  const hasFullShowcase =
    orderedMemories.length >= 6 &&
    ([0, 1, 2, 3, 4, 5] as const).every((slot) => slotMap.has(slot));

  const m0 = hasFullShowcase ? slotMap.get(0)! : orderedMemories[0];
  const m1 = hasFullShowcase ? slotMap.get(1)! : orderedMemories[1];
  const m2 = hasFullShowcase ? slotMap.get(2)! : orderedMemories[2];
  const m3 = hasFullShowcase ? slotMap.get(3)! : orderedMemories[3];
  const m4 = hasFullShowcase ? slotMap.get(4)! : orderedMemories[4];
  const m5 = hasFullShowcase ? slotMap.get(5)! : orderedMemories[5];

  const featuredIds = new Set(
    orderedMemories.length >= 6
      ? [m0.id, m1.id, m2.id, m3.id, m4.id, m5.id]
      : []
  );
  const archiveMemories = orderedMemories.filter(
    (item) => !featuredIds.has(item.id)
  );

  const curatedDesktop = DESKTOP_PREVIEW_IDS.map((id) => byId.get(id)).filter(
    (item): item is MemoryItem => Boolean(item && !featuredIds.has(item.id))
  );
  const visibleDesktopArchive = showAll
    ? archiveMemories
    : curatedDesktop.length > 0
      ? curatedDesktop
      : archiveMemories.slice(0, 12);

  const curatedMobile = MOBILE_PREVIEW_IDS.map((id) => byId.get(id)).filter(
    (item): item is MemoryItem => Boolean(item)
  );
  const visibleMobileMemories = showAll
    ? orderedMemories
    : curatedMobile.length > 0
      ? curatedMobile
      : orderedMemories.slice(0, 12);

  const hiddenDesktopCount = Math.max(
    0,
    archiveMemories.length - visibleDesktopArchive.length
  );
  const hiddenMobileCount = Math.max(
    0,
    orderedMemories.length - visibleMobileMemories.length
  );

  return (
    <div className="w-full">
      <h2 className="sr-only">Linimasa Bulanan</h2>

      {orderedMemories.length === 0 ? (
        <div className="mt-10 rounded-xs border border-dashed border-caramel/40 bg-paper px-6 py-12 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            Belum ada kenangan di koleksi ini.
          </p>
        </div>
      ) : orderedMemories.length >= 6 ? (
        <div>
          {/* Desktop 4-track asymmetric editorial showcase (6 featured photos) */}
          <div className="hidden md:block">
            <div className="grid items-start gap-3.5 md:grid-cols-[1.05fr_1.05fr_1.45fr_0.92fr] lg:gap-4">
              {/* Track 1: tall vertical print */}
              <div className="flex flex-col gap-2 pt-16 lg:pt-20">
                <p className="pr-1 text-right font-mono text-[0.7rem] text-memo-muted">
                  {formatPolaroidDate(m1.date)}
                </p>
                <ScrollReveal variant="polaroid-drop" delayMs={60}>
                  <CollageTile
                    item={m1}
                    aspectClass="aspect-[3/4.2]"
                    sizes="22vw"
                    onSelect={() => setActiveMemoryId(m1.id)}
                  />
                </ScrollReveal>
              </div>

              {/* Track 2: stepped crown print + compact lower print */}
              <div className="flex flex-col gap-3.5 lg:gap-4">
                <div className="flex flex-col gap-2">
                  <p className="pl-0.5 font-mono text-[0.7rem] text-memo-muted">
                    {formatPolaroidDate(m0.date)}
                  </p>
                  <ScrollReveal variant="polaroid-drop">
                    <CollageTile
                      item={m0}
                      aspectClass="aspect-[4/4.6]"
                      sizes="22vw"
                      hardware="washi-kraft"
                      onSelect={() => setActiveMemoryId(m0.id)}
                    />
                  </ScrollReveal>
                </div>
                <ScrollReveal variant="polaroid-drop" delayMs={180}>
                  <CollageTile
                    item={m4}
                    aspectClass="aspect-[4/4.2]"
                    sizes="22vw"
                    onSelect={() => setActiveMemoryId(m4.id)}
                  />
                </ScrollReveal>
                <p className="pl-0.5 font-mono text-[0.7rem] text-memo-muted">
                  {formatPolaroidDate(m4.date)}
                </p>
              </div>

              {/* Track 3: negative-space script title + centerpiece photo + 6th highlight */}
              <div className="flex flex-col gap-3.5 pt-1 lg:gap-4">
                <ScrollReveal variant="paper-rise">
                  <div className="pb-1 pl-1">
                    <p className="-rotate-2 font-handwriting text-[2.45rem] leading-[0.95] text-ink lg:text-[2.95rem]">
                      kisah 2026
                    </p>
                    <p className="mt-1 text-xs text-memo-muted">
                      {orderedMemories.length} foto kenangan · ketuk untuk
                      perbesar
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal variant="paper-rise" delayMs={100}>
                  <CollageTile
                    item={m2}
                    aspectClass="aspect-[16/10]"
                    sizes="32vw"
                    hardware="washi-sage"
                    onSelect={() => setActiveMemoryId(m2.id)}
                  />
                </ScrollReveal>

                <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-3">
                  <ScrollReveal variant="polaroid-drop" delayMs={220}>
                    <CollageTile
                      item={m5}
                      aspectClass="aspect-[4/3.6]"
                      sizes="18vw"
                      onSelect={() => setActiveMemoryId(m5.id)}
                    />
                  </ScrollReveal>
                  <div className="flex flex-col gap-1 pt-1">
                    <p className="font-mono text-[0.7rem] text-memo-muted">
                      {formatPolaroidDate(m2.date)}
                    </p>
                    <p className="font-mono text-[0.7rem] text-memo-muted/80">
                      {formatPolaroidDate(m5.date)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Track 4: offset right print */}
              <div className="flex flex-col gap-2 pt-24 lg:pt-28">
                <ScrollReveal variant="polaroid-drop" delayMs={140}>
                  <CollageTile
                    item={m3}
                    aspectClass="aspect-[4/4.6]"
                    sizes="20vw"
                    hardware="pin"
                    onSelect={() => setActiveMemoryId(m3.id)}
                  />
                </ScrollReveal>
                <p className="pl-0.5 font-mono text-[0.7rem] text-memo-muted">
                  {formatPolaroidDate(m3.date)}
                </p>
              </div>
            </div>

            {/* Balanced 4-column natural-aspect scrapbook polaroid masonry wall */}
            {archiveMemories.length > 0 ? (
              <div className="mt-10">
                <div className="columns-3 gap-4 lg:columns-4">
                  {visibleDesktopArchive.map((item, index) => (
                    <div key={item.id} className="mb-4 break-inside-avoid">
                      <ScrollReveal
                        variant="polaroid-drop"
                        delayMs={(index % 4) * 45}
                      >
                        <MasonryTile
                          item={item}
                          hardware={getSparseHardware(index)}
                          tiltClass={TILT_CLASSES[index % TILT_CLASSES.length]}
                          onSelect={() => setActiveMemoryId(item.id)}
                        />
                      </ScrollReveal>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col items-center gap-4">
                  {archiveMemories.length > curatedDesktop.length ? (
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex min-h-11 items-center rounded-xs border border-caramel/35 bg-memo px-5 py-2.5 text-sm font-medium text-ink shadow-xs transition-colors hover:bg-manila"
                    >
                      {showAll
                        ? "Ringkas galeri"
                        : `Lihat semua ${orderedMemories.length} foto (+${hiddenDesktopCount} lainnya)`}
                    </button>
                  ) : null}

                  <ScrollReveal variant="stamp-press" delayMs={80}>
                    <NextChapterSlot className="w-64" />
                  </ScrollReveal>
                </div>
              </div>
            ) : null}
          </div>

          {/* Mobile & Tablet unified natural-aspect scrapbook masonry */}
          <div className="md:hidden">
            <ScrollReveal variant="paper-rise">
              <div className="mb-4 flex flex-col items-start gap-1">
                <p className="-rotate-1 font-handwriting text-[2.25rem] leading-none text-ink">
                  kisah 2026
                </p>
                <p className="text-xs text-memo-muted">
                  {orderedMemories.length} foto · ketuk untuk perbesar
                </p>
              </div>
            </ScrollReveal>

            <div className="columns-2 gap-3 sm:columns-3 sm:gap-3.5">
              {visibleMobileMemories.map((item, index) => (
                <div key={item.id} className="mb-3 break-inside-avoid sm:mb-3.5">
                  <ScrollReveal
                    variant="polaroid-drop"
                    delayMs={(index % 3) * 50}
                  >
                    <MasonryTile
                      item={item}
                      hardware={getSparseHardware(index)}
                      tiltClass={TILT_CLASSES[index % TILT_CLASSES.length]}
                      onSelect={() => setActiveMemoryId(item.id)}
                    />
                  </ScrollReveal>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-center gap-4">
              {orderedMemories.length > curatedMobile.length ? (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-11 items-center rounded-xs border border-caramel/35 bg-memo px-5 py-2.5 text-sm font-medium text-ink shadow-xs transition-colors hover:bg-manila"
                >
                  {showAll
                    ? "Ringkas galeri"
                    : `Lihat semua ${orderedMemories.length} foto (+${hiddenMobileCount} lainnya)`}
                </button>
              ) : null}

              <ScrollReveal variant="stamp-press" delayMs={80}>
                <NextChapterSlot className="w-60" />
              </ScrollReveal>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {orderedMemories.map((item) => (
            <div key={item.id}>
              <MasonryTile
                item={item}
                onSelect={() => setActiveMemoryId(item.id)}
              />
            </div>
          ))}
        </div>
      )}

      <PhotoModal
        memory={activeMemory}
        totalCount={orderedMemories.length}
        currentIndex={activeIndex}
        onClose={() => setActiveMemoryId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
