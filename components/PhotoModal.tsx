"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { MemoryItem } from "@/types/memory";
import { formatIndonesianDate, formatPolaroidDate } from "@/lib/dateUtils";

interface PhotoModalProps {
  memory: MemoryItem | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoModal({
  memory,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: PhotoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!memory) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowLeft" && totalCount > 1) {
        onPrev();
        return;
      }
      if (event.key === "ArrowRight" && totalCount > 1) {
        onNext();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [memory, onClose, onNext, onPrev, totalCount]);

  if (!memory) return null;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-card relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-sm bg-cream p-4 shadow-[0_24px_60px_rgba(62,53,47,0.28)] ring-1 ring-sand-border sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-taupe-deep">
            Bulan {memory.month} / {formatPolaroidDate(memory.date)}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup cerita kenangan"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand-border bg-paper px-3 text-sm font-semibold text-ink transition-colors hover:bg-blush active:bg-tape/60"
          >
            Tutup
          </button>
        </div>

        <div
          key={memory.id}
          style={{ animationDuration: "240ms" }}
          className="animate-paper-settle grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-start"
        >
          <div className="bg-paper p-3 pb-4 shadow-[0_8px_22px_rgba(62,53,47,0.10)] ring-1 ring-sand-border/80">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush">
              <Image
                src={memory.imageUrl}
                alt={memory.alt}
                fill
                sizes="(max-width: 768px) 88vw, 340px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-center font-handwriting text-2xl text-ink">
              {memory.caption}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3
                id="photo-modal-title"
                className="font-display text-2xl font-semibold text-ink sm:text-3xl"
              >
                {memory.title}
              </h3>
              <p className="mt-1.5 text-sm text-taupe">
                {formatIndonesianDate(memory.date)} · {memory.location}
              </p>
            </div>

            <p className="text-base leading-relaxed text-ink">{memory.story}</p>

            {totalCount > 1 ? (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-sand-border pt-4">
                <span className="text-sm text-taupe-deep">
                  Momen {currentIndex + 1} dari {totalCount}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand-border bg-paper px-4 text-sm font-semibold text-ink transition-colors hover:bg-blush active:bg-tape/60"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm bg-cocoa px-4 text-sm font-semibold text-paper transition-colors hover:bg-ink active:opacity-90"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
