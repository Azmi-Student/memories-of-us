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
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-2 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-card relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-t-md bg-cream px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_24px_60px_rgba(62,53,47,0.28)] ring-1 ring-sand-border sm:max-h-[90dvh] sm:rounded-sm sm:p-6"
      >
        <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-4 flex items-center justify-between gap-3 border-b border-sand-border/70 bg-cream/95 px-4 py-3 sm:static sm:m-0 sm:mb-4 sm:border-0 sm:bg-transparent sm:p-0">
          <p className="text-sm font-medium text-taupe-deep">
            Bulan {memory.month} / {formatPolaroidDate(memory.date)}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup cerita kenangan"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand-border bg-paper px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-blush active:bg-tape/60"
          >
            Tutup
          </button>
        </div>

        <div
          key={memory.id}
          style={{ animationDuration: "240ms" }}
          className="animate-paper-settle grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-start md:gap-6"
        >
          <div className="mx-auto w-full max-w-[14rem] bg-paper p-2.5 pb-3.5 shadow-[0_8px_22px_rgba(62,53,47,0.10)] ring-1 ring-sand-border/80 sm:max-w-[17rem] sm:p-3 sm:pb-4 md:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush">
              <Image
                src={memory.imageUrl}
                alt={memory.alt}
                fill
                sizes="(max-width: 640px) 224px, (max-width: 768px) 272px, 340px"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 text-center font-handwriting text-xl text-ink sm:mt-3 sm:text-2xl">
              {memory.caption}
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div>
              <h3
                id="photo-modal-title"
                className="font-display text-2xl font-semibold text-ink sm:text-3xl"
              >
                {memory.title}
              </h3>
              <p className="mt-1 text-sm text-taupe sm:mt-1.5">
                {formatIndonesianDate(memory.date)} · {memory.location}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ink sm:text-base">
              {memory.story}
            </p>

            {totalCount > 1 ? (
              <div className="mt-2 flex flex-col gap-2.5 border-t border-sand-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-center text-sm text-taupe-deep sm:text-left">
                  Momen {currentIndex + 1} dari {totalCount}
                </span>
                <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-2">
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
