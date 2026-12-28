"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { JournalPhoto, TicketPhoto } from "@/types/memory";
import { formatIndonesianDate, formatPolaroidDate } from "@/lib/dateUtils";
import {
  BrassPin,
  PaperClip,
  RoundPostmark,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

interface JournalSpreadProps {
  title: string;
  items: string[];
  anniversaryDate: string;
  location: string;
  photos: TicketPhoto[];
  extraPhotos?: JournalPhoto[];
}

interface LightboxState {
  items: TicketPhoto[];
  index: number;
  showTicketMeta: boolean;
}

const MINI_TILTS = [
  "-rotate-[2deg]",
  "rotate-[2deg]",
  "rotate-[1deg]",
  "-rotate-[1.5deg]",
] as const;

export function JournalSpread({
  title,
  items,
  anniversaryDate,
  location,
  photos,
  extraPhotos = [],
}: JournalSpreadProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hasAutoOpenedRef = useRef(false);
  const autoTimerRef = useRef<number | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState<0 | 1 | 2>(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const hasExtraSpreads = extraPhotos.length > 0;

  const dateStamp = formatPolaroidDate(anniversaryDate);
  const fullDate = formatIndonesianDate(anniversaryDate);
  const activePhoto =
    lightbox !== null ? (lightbox.items[lightbox.index] ?? null) : null;

  useEffect(() => {
    if (!lightbox) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightbox(null);
      } else if (event.key === "ArrowLeft" && lightbox && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      } else if (event.key === "ArrowRight" && lightbox && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.items.length,
              }
            : null
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  function clearTimers() {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }

  function openBook() {
    clearTimers();
    setIsOpen(true);
  }

  function goToSpread(next: 0 | 1 | 2) {
    if (!isOpen) setIsOpen(true);
    setSpreadIndex(next);
  }

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      autoTimerRef.current = window.setTimeout(() => {
        openBook();
      }, 0);
      return clearTimers;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (hasAutoOpenedRef.current) return;
        if (!entries.some((entry) => entry.isIntersecting)) return;

        hasAutoOpenedRef.current = true;
        observer.disconnect();

        const prefersReduced =
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
          false;

        if (prefersReduced) {
          openBook();
        } else {
          autoTimerRef.current = window.setTimeout(() => {
            openBook();
            autoTimerRef.current = null;
          }, 300);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderCoverContent = (orientation: "horizontal" | "vertical") => (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2px] border border-dashed border-manila/30 sm:inset-4"
      />
      <span
        aria-hidden="true"
        className={
          orientation === "horizontal"
            ? "pointer-events-none absolute inset-y-0 left-4 w-px bg-manila/20 sm:left-5"
            : "pointer-events-none absolute inset-x-0 top-4 h-px bg-manila/20 sm:top-5"
        }
      />

      <div className="relative z-10 flex flex-col items-center gap-3 px-2">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-manila">
          EST. {dateStamp}
        </p>
        <p className="font-display text-3xl font-semibold tracking-tight text-memo sm:text-[2.15rem]">
          Memories of Us
        </p>
        <span aria-hidden="true" className="h-px w-14 bg-manila/35" />
        <p className="font-handwriting text-xl leading-snug text-manila sm:text-2xl">
          5 Kata, 1 Kalimat &amp; Tiket
        </p>

        <span aria-hidden="true" className="mt-3 text-manila/70">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5 Z"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </>
  );

  const renderLeftPage = (animateClip: boolean) => (
    <div className="lined-memo-paper relative flex h-full flex-col justify-between px-5 pt-9 pb-7 sm:px-9 sm:pt-10 sm:pb-8 md:border-r md:border-caramel/15">
      <div>
        <span
          className={`pointer-events-none absolute -top-5 left-6 z-20 -rotate-6 transition-[opacity,transform] duration-700 ease-out sm:left-7 ${
            animateClip
              ? isOpen
                ? "translate-y-0 opacity-100 delay-[1120ms]"
                : "-translate-y-2 opacity-0"
              : "opacity-100"
          }`}
        >
          <PaperClip className="h-12 w-6 sm:h-14 sm:w-7" />
        </span>

        <h2 className="font-handwriting text-[2.15rem] leading-[1.05] text-ink">
          {title}
        </h2>

        <ol className="mt-4">
          {items.map((item, index) => {
            const isClosingLine = index === items.length - 1;
            return (
              <li
                key={item}
                className={
                  isClosingLine
                    ? "mt-2.5 flex min-h-[42px] items-center gap-3 border-t border-dashed border-caramel/30 pt-3 font-handwriting text-[1.95rem] font-semibold leading-[1.2] text-caramel transition-transform duration-200 ease-out hover:translate-x-1 sm:text-[2.15rem]"
                    : "flex min-h-[36px] items-baseline gap-3 py-1 font-handwriting text-[1.7rem] leading-[1.3] text-ink transition-transform duration-200 ease-out hover:translate-x-1 sm:text-[1.85rem]"
                }
              >
                <span className="shrink-0 font-sans text-xs font-semibold tabular-nums text-tape-sage">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <span className="inline-flex items-center gap-2">
                  <span>{item}</span>
                  {isClosingLine && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="animate-heart-soft shrink-0 -rotate-6 text-[#8D4B38]"
                    >
                      <path
                        d="M12 20.5 C12 20.5 4 14.8 4 8.8 C4 6.1 6.1 4 8.7 4 C10.3 4 11.4 4.8 12 6 C12.6 4.8 13.7 4 15.3 4 C17.9 4 20 6.1 20 8.8 C20 14.8 12 20.5 12 20.5 Z"
                        fill="currentColor"
                        fillOpacity="0.18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative z-10 mt-5 flex justify-end">
        <span className="shrink-0 font-mono text-[0.68rem] tracking-widest text-memo-muted/80">
          01
        </span>
      </div>

      {/* Subtle pressed blush rose sprig balancing Page 01's open right space */}
      <div
        aria-hidden="true"
        style={{ animationDelay: "300ms" }}
        className={`animate-flower-sway pointer-events-none absolute right-4 bottom-10 z-0 transition-[opacity,transform] duration-700 ease-out sm:right-6 sm:bottom-12 ${
          animateClip
            ? isOpen
              ? "translate-y-0 opacity-90 delay-[1020ms]"
              : "translate-y-2 opacity-0"
            : "opacity-90"
        }`}
      >
        <Image
          src="/images/decor/blush-rose-sprig-v1.webp"
          alt=""
          width={369}
          height={600}
          unoptimized
          aria-hidden="true"
          draggable={false}
          className="botanical-shadow h-auto w-16 -rotate-[14deg] select-none sm:w-20 md:w-22"
        />
        <span className="absolute bottom-5 left-2 rotate-[12deg] sm:bottom-7 sm:left-3">
          <WashiTape variant="sage-plaid" className="h-3 w-10 opacity-90" />
        </span>
      </div>
    </div>
  );

  const renderRightPage = (animateExtras: boolean) => (
    <div className="journal-page-plain relative flex h-full flex-col justify-between px-4 pt-5 pb-4 sm:px-8 sm:pt-10 sm:pb-7">
      <div className="relative my-auto py-2 sm:py-3">
        {/* Sky-blue pipe-cleaner flower tucked gently under upper-right corner of the ticket */}
        <div
          style={{ animationDelay: "600ms" }}
          className={`animate-flower-sway pointer-events-none absolute -top-5 -right-2 z-0 transition-[opacity,transform] duration-700 ease-out md:-top-11 md:-right-4 ${
            animateExtras
              ? isOpen
                ? "scale-100 opacity-100 delay-[860ms]"
                : "scale-95 opacity-0"
              : "opacity-100"
          }`}
        >
          <Image
            src="/images/decor/blue-pipecleaner-v1.webp"
            alt=""
            width={444}
            height={560}
            unoptimized
            aria-hidden="true"
            draggable={false}
            className="pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-20 rotate-[16deg] select-none md:w-28"
          />
          <span className="absolute top-9 left-3 -rotate-[16deg] md:top-12 md:left-4">
            <WashiTape
              variant="kraft"
              className="h-3.5 w-11 opacity-90 md:h-4 md:w-14"
            />
          </span>
        </div>

        <div className="paper-filter-shadow relative z-10 rotate-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0">
          <div className="ticket-stub ticket-notched relative grid grid-cols-1 border border-caramel/30 shadow-[inset_0_0_0_4px_rgba(92,68,53,0.06)] sm:grid-cols-[1fr_4.75rem]">
            <div className="flex flex-col gap-2.5 px-5 py-3.5 sm:px-5 sm:py-3.5">
              <div className="flex items-start justify-between gap-2 border-b border-dashed border-caramel/35 pb-2.5">
                <div className="min-w-0">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-memo-muted">
                    Tiket Kenangan
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-ink sm:text-[1.35rem]">
                    {fullDate}
                  </p>
                </div>
                <span
                  className={`inline-block shrink-0 transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    animateExtras
                      ? isOpen
                        ? "-rotate-6 scale-100 opacity-100 delay-[960ms]"
                        : "-rotate-12 scale-115 opacity-0"
                      : "-rotate-6 opacity-100"
                  }`}
                >
                  <RoundPostmark
                    dateLabel={dateStamp}
                    className="-mt-1 -mr-1 h-14 w-14 sm:h-15 sm:w-15"
                  />
                </span>
              </div>

              <div className="flex flex-col gap-1 text-sm text-memo-muted">
                <p>
                  <span className="font-semibold text-ink">Tempat:</span>{" "}
                  {location}
                </p>
                <p className="leading-snug">
                  Pertama bertemu &amp; hari jadian kita.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-dashed border-caramel/40 bg-caramel/[0.04] px-5 py-2 text-center sm:flex-col sm:border-t-0 sm:border-l sm:px-2 sm:py-3.5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink">
                ADMIT 2
              </p>
              <p className="font-mono text-[0.7rem] font-semibold tabular-nums text-memo-muted">
                NO. 2807
              </p>
              <p className="text-[0.62rem] uppercase tracking-[0.12em] text-memo-muted">
                EST. 2026
              </p>
            </div>
          </div>
        </div>

        {/* Two mini polaroids tucked neatly under the ticket */}
        {photos.length > 0 && (
          <div className="relative z-10 mt-4 flex items-center justify-center gap-3.5 sm:gap-4">
            {photos.map((photo, index) => {
              const isFirst = index === 0;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    setLightbox({ items: photos, index, showTicketMeta: true })
                  }
                  aria-label={`Lihat foto ${photo.caption}`}
                  className={`group paper-shadow relative w-[5.75rem] bg-paper p-1.5 pb-3 text-left transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-1.5 hover:rotate-0 focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:w-[7.25rem] ${
                    isFirst ? "-rotate-4" : "rotate-4"
                  } ${
                    animateExtras
                      ? isOpen
                        ? isFirst
                          ? "translate-y-0 opacity-100 delay-[920ms]"
                          : "translate-y-0 opacity-100 delay-[1020ms]"
                        : "translate-y-2 opacity-0"
                      : "opacity-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 ${
                      isFirst ? "-top-2 -rotate-2" : "-top-2.5"
                    }`}
                  >
                    {isFirst ? (
                      <WashiTape
                        variant="kraft"
                        className="h-3 w-10 opacity-90"
                      />
                    ) : (
                      <BrassPin className="h-4 w-4" />
                    )}
                  </span>

                  <div className="polaroid-photo-recess relative aspect-[4/5] w-full overflow-hidden bg-cream">
                    <Image
                      src={photo.imageUrl}
                      alt={photo.alt}
                      fill
                      sizes="120px"
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-1.5 text-center font-handwriting text-sm leading-none text-ink">
                    {photo.caption}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        {hasExtraSpreads ? (
          <button
            type="button"
            onClick={() => goToSpread(1)}
            className="-my-1 inline-flex min-h-9 items-center py-1 text-xs font-medium text-caramel transition-colors hover:text-ink"
          >
            Balik lembar &rarr;
          </button>
        ) : (
          <span />
        )}
        <span className="shrink-0 font-mono text-[0.68rem] tracking-widest text-memo-muted/80">
          02
        </span>
      </div>
    </div>
  );

  const renderPhotoCard = (
    photo: JournalPhoto,
    globalIndex: number,
    localIndex: number,
    extraClassName = ""
  ) => {
    const tilt = MINI_TILTS[(globalIndex + localIndex) % MINI_TILTS.length];
    const showPin = localIndex === 1;
    const showTape = localIndex === 0 || localIndex === 2;

    return (
      <button
        key={photo.id}
        type="button"
        onClick={() =>
          setLightbox({
            items: extraPhotos,
            index: globalIndex,
            showTicketMeta: false,
          })
        }
        aria-label={`Perbesar foto ${photo.caption}`}
        className={`group paper-shadow relative block w-full bg-paper p-1 pb-2.5 text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-1 hover:rotate-0 focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${tilt} ${extraClassName}`}
      >
        {showPin && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2"
          >
            <BrassPin className="h-3.5 w-3.5" />
          </span>
        )}
        {showTape && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-1.5 left-1/2 z-10 -translate-x-1/2 ${
              localIndex === 0 ? "-rotate-2" : "rotate-2"
            }`}
          >
            <WashiTape
              variant={localIndex === 0 ? "kraft" : "sage-plaid"}
              className="h-2.5 w-9 opacity-90"
            />
          </span>
        )}
        <span className="polaroid-photo-recess relative block aspect-[3/4] w-full overflow-hidden bg-cream">
          <Image
            src={photo.imageUrl}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 130px, 140px"
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </span>
      </button>
    );
  };

  const renderPhotoGridPage = ({
    pageNumber,
    heading,
    pagePhotos,
    startIndex,
    variant,
    paperStyle,
    leftAction,
    rightAction,
  }: {
    pageNumber: string;
    heading: string;
    pagePhotos: JournalPhoto[];
    startIndex: number;
    variant: "quad" | "trio";
    paperStyle: "lined" | "plain";
    leftAction?: { label: string; target: 0 | 1 | 2 };
    rightAction?: { label: string; target: 0 | 1 | 2 };
  }) => (
    <div
      className={`${
        paperStyle === "lined"
          ? "lined-memo-paper md:border-r md:border-caramel/15"
          : "journal-page-plain"
      } relative flex h-full flex-col justify-between px-5 pt-6 pb-5 sm:px-7 sm:pt-7 sm:pb-6`}
    >
      <p className="text-center font-handwriting text-xl leading-none text-ink/90 sm:text-2xl">
        {heading}
      </p>

      {variant === "quad" ? (
        <div className="mx-auto my-auto grid w-full max-w-[13rem] grid-cols-2 gap-2.5 py-3 sm:max-w-[15.25rem] sm:gap-4">
          {pagePhotos.map((photo, idx) =>
            renderPhotoCard(photo, startIndex + idx, idx)
          )}
        </div>
      ) : (
        <div className="relative mx-auto my-auto flex w-full max-w-[14.5rem] flex-col items-center gap-3.5 py-3 sm:max-w-[15.5rem]">
          <div className="grid w-full grid-cols-2 gap-3.5 sm:gap-4">
            {pagePhotos
              .slice(0, 2)
              .map((photo, idx) =>
                renderPhotoCard(photo, startIndex + idx, idx)
              )}
          </div>
          {pagePhotos[2] && (
            <div className="relative w-[56%]">
              {renderPhotoCard(pagePhotos[2], startIndex + 2, 2, "rotate-1")}
              <Image
                src="/images/decor/blush-rose-sprig-v1.webp"
                alt=""
                width={369}
                height={600}
                unoptimized
                aria-hidden="true"
                draggable={false}
                className="animate-flower-sway botanical-shadow pointer-events-none absolute -right-10 -bottom-2 z-0 h-auto w-12 rotate-[18deg] opacity-90 select-none sm:-right-14 sm:w-16"
              />
            </div>
          )}
        </div>
      )}

      <div className="relative z-10 flex items-center justify-between gap-2">
        {leftAction ? (
          <button
            type="button"
            onClick={() => goToSpread(leftAction.target)}
            className="-my-1 inline-flex min-h-9 items-center py-1 text-xs font-medium text-caramel transition-colors hover:text-ink"
          >
            {leftAction.label}
          </button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-3">
          {rightAction && (
            <button
              type="button"
              onClick={() => goToSpread(rightAction.target)}
              className="-my-1 inline-flex min-h-9 items-center py-1 text-xs font-medium text-caramel transition-colors hover:text-ink"
            >
              {rightAction.label}
            </button>
          )}
          <span className="shrink-0 font-mono text-[0.68rem] tracking-widest text-memo-muted/80">
            {pageNumber}
          </span>
        </div>
      </div>
    </div>
  );

  const page03Photos = extraPhotos.slice(0, 4);
  const page04Photos = extraPhotos.slice(4, 8);
  const page05Photos = extraPhotos.slice(8, 12);
  const page06Photos = extraPhotos.slice(12, 15);

  const leafStyle = (
    zPx: string,
    durMs: number,
    delayMs: number
  ): CSSProperties =>
    ({
      "--leaf-z": zPx,
      "--leaf-dur": `${durMs}ms`,
      "--leaf-delay": `${delayMs}ms`,
    }) as CSSProperties;

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-4xl">
      {/* Desktop multi-leaf 3D interactive hardcover book */}
      <div className="book-stage hidden md:block">
        <div
          data-open={isOpen ? "true" : "false"}
          className={`book-body relative min-h-[490px] w-full ${
            isOpen ? "translate-x-0" : "-translate-x-1/4"
          }`}
        >
          {/* Right Base Half (Page 06 if extra spreads exist, else Page 02) */}
          <div className="relative ml-auto min-h-[490px] w-1/2">
            <div className="journal-cover-linen relative h-full min-h-[490px] rounded-r-sm py-3.5 pr-3.5 pl-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-4 right-1.5 w-2 rounded-r-[1px] border-y border-r border-caramel/25 bg-[#e6dac6] shadow-[inset_-2px_0_3px_rgba(59,47,40,0.08)]"
              />
              <div
                className={`relative mr-1.5 h-full overflow-visible rounded-r-[2px] bg-memo ${
                  isOpen && (!hasExtraSpreads || spreadIndex === 2)
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {hasExtraSpreads
                  ? renderPhotoGridPage({
                      pageNumber: "06",
                      heading: "Simpanan manis",
                      pagePhotos: page06Photos,
                      startIndex: 12,
                      variant: "trio",
                      paperStyle: "plain",
                      leftAction: { label: "\u2190 Hal. 01", target: 0 },
                    })
                  : renderRightPage(true)}
              </div>
            </div>
          </div>

          {/* Leaf 0: Hardcover Front Cover (back = textured endpaper) */}
          <div
            style={leafStyle("6.5px", 1080, 0)}
            className={`book-leaf book-leaf-cover absolute inset-y-0 left-1/2 w-1/2 ${
              isOpen ? "book-leaf-open" : "book-leaf-closed"
            }`}
          >
            <button
              type="button"
              onClick={openBook}
              aria-expanded={isOpen}
              aria-label="Buka buku kenangan"
              tabIndex={isOpen ? -1 : 0}
              className={`group book-face journal-front-cover absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-l-[2px] rounded-r-md px-8 py-10 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel ${
                isOpen ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              {renderCoverContent("horizontal")}
            </button>

            <div
              aria-hidden="true"
              className="book-face book-face-back journal-cover-linen pointer-events-none absolute inset-0 rounded-l-sm py-3.5 pr-0 pl-3.5"
            >
              <span className="pointer-events-none absolute inset-y-4 left-1.5 w-2 rounded-l-[1px] border-y border-l border-caramel/25 bg-[#e6dac6] shadow-[inset_2px_0_3px_rgba(59,47,40,0.08)]" />
              <div className="relative ml-1.5 h-full rounded-l-[2px] bg-manila/70" />
            </div>
          </div>

          {/* Leaf 1: Filler sheet 1 */}
          <div
            aria-hidden="true"
            style={leafStyle("5.5px", 980, 130)}
            className={`book-leaf pointer-events-none absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-open" : "book-leaf-closed"
            }`}
          >
            <div className="book-face lined-memo-paper book-page-shade absolute inset-0 flex items-center justify-center rounded-r-[2px] border-y border-r border-caramel/15">
              <div className="h-32 w-40 rounded-xs border border-dashed border-caramel/25" />
            </div>
            <div className="book-face book-face-back lined-memo-paper book-page-shade absolute inset-0 rounded-l-[2px] border-y border-l border-caramel/15" />
          </div>

          {/* Leaf 2: Filler sheet 2 */}
          <div
            aria-hidden="true"
            style={leafStyle("4.5px", 980, 260)}
            className={`book-leaf pointer-events-none absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-open" : "book-leaf-closed"
            }`}
          >
            <div className="book-face journal-page-plain book-page-shade absolute inset-0 flex items-center justify-center rounded-r-[2px] border-y border-r border-caramel/15">
              <div className="relative h-36 w-32 border border-caramel/20 bg-cream/60">
                <span className="absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 rotate-2 bg-tape-kraft/40" />
              </div>
            </div>
            <div className="book-face book-face-back journal-page-plain book-page-shade absolute inset-0 rounded-l-[2px] border-y border-l border-caramel/15" />
          </div>

          {/* Leaf 3: Filler sheet 3 */}
          <div
            aria-hidden="true"
            style={leafStyle("3.5px", 980, 390)}
            className={`book-leaf pointer-events-none absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-open" : "book-leaf-closed"
            }`}
          >
            <div className="book-face lined-memo-paper book-page-shade absolute inset-0 flex flex-col justify-between rounded-r-[2px] border-y border-r border-caramel/15 p-8">
              <div className="mt-8 flex flex-col gap-5">
                <span className="h-px w-3/4 bg-caramel/18" />
                <span className="h-px w-1/2 bg-caramel/15" />
                <span className="h-px w-2/3 bg-caramel/18" />
              </div>
              <span className="self-end font-mono text-[0.66rem] tracking-widest text-memo-muted/45">
                ...
              </span>
            </div>
            <div className="book-face book-face-back lined-memo-paper book-page-shade absolute inset-0 rounded-l-[2px] border-y border-l border-caramel/15" />
          </div>

          {/* Leaf 4: Back = Left Inside Page 01 */}
          <div
            style={leafStyle("2.5px", 1040, 520)}
            className={`book-leaf absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-open" : "book-leaf-closed"
            }`}
          >
            <div
              aria-hidden="true"
              className="book-face lined-memo-paper book-page-shade pointer-events-none absolute inset-0 rounded-r-[2px] border-y border-r border-caramel/15"
            />
            <div
              className={`book-face book-face-back absolute inset-0 overflow-visible rounded-l-[2px] bg-memo ${
                isOpen && spreadIndex === 0
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              }`}
            >
              {renderLeftPage(true)}
            </div>
          </div>

          {/* Leaf 5: Front = Page 02, Back = Page 03 (manual turn) */}
          {hasExtraSpreads && (
            <div
              style={leafStyle("1.5px", 860, 0)}
              className={`book-leaf absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
                isOpen && spreadIndex >= 1
                  ? "book-leaf-open"
                  : "book-leaf-closed"
              }`}
            >
              <div
                className={`book-face absolute inset-0 overflow-visible rounded-r-[2px] bg-memo ${
                  isOpen && spreadIndex === 0
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderRightPage(true)}
              </div>
              <div
                className={`book-face book-face-back absolute inset-0 overflow-visible rounded-l-[2px] bg-memo ${
                  isOpen && spreadIndex === 1
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "03",
                  heading: "Potret sore",
                  pagePhotos: page03Photos,
                  startIndex: 0,
                  variant: "quad",
                  paperStyle: "lined",
                  leftAction: { label: "\u2190 Sebelumnya", target: 0 },
                })}
              </div>
            </div>
          )}

          {/* Leaf 6: Front = Page 04, Back = Page 05 (manual turn) */}
          {hasExtraSpreads && (
            <div
              style={leafStyle("0.5px", 860, 0)}
              className={`book-leaf absolute top-3.5 bottom-3.5 left-1/2 w-[calc(50%-1.25rem)] ${
                isOpen && spreadIndex >= 2
                  ? "book-leaf-open"
                  : "book-leaf-closed"
              }`}
            >
              <div
                className={`book-face absolute inset-0 overflow-visible rounded-r-[2px] bg-memo ${
                  isOpen && spreadIndex === 1
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "04",
                  heading: "Di balik bunga",
                  pagePhotos: page04Photos,
                  startIndex: 4,
                  variant: "quad",
                  paperStyle: "plain",
                  rightAction: { label: "Balik lembar \u2192", target: 2 },
                })}
              </div>
              <div
                className={`book-face book-face-back absolute inset-0 overflow-visible rounded-l-[2px] bg-memo ${
                  isOpen && spreadIndex === 2
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "05",
                  heading: "Senyum favorit",
                  pagePhotos: page05Photos,
                  startIndex: 8,
                  variant: "quad",
                  paperStyle: "lined",
                  leftAction: { label: "\u2190 Sebelumnya", target: 1 },
                })}
              </div>
            </div>
          )}

          {/* Center vertical spine crease */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(8px)" }}
            className={`journal-spine-crease pointer-events-none absolute inset-y-3.5 left-1/2 w-12 -translate-x-1/2 transition-opacity duration-700 ease-out ${
              isOpen ? "opacity-100 delay-[980ms]" : "opacity-0"
            }`}
          />

          {/* Hanging satin ribbon bookmark anchored on the spine */}
          <span
            aria-hidden="true"
            style={{
              bottom: "-24px",
              transform: isOpen
                ? "translateX(-50%) translateZ(8px)"
                : "translateX(12px) translateZ(8px)",
            }}
            className="pointer-events-none absolute top-0 left-1/2 transition-transform duration-[1350ms] ease-[cubic-bezier(0.22,0.88,0.32,1)]"
          >
            <svg
              viewBox="0 0 22 420"
              preserveAspectRatio="none"
              className="animate-ribbon-sway h-full w-4 drop-shadow-[0_3px_5px_rgba(59,47,40,0.28)]"
              fill="none"
            >
              <path d="M0 0 H22 V420 L11 404 L0 420 Z" fill="#8D4B38" />
              <rect
                x="3"
                y="0"
                width="2.5"
                height="404"
                fill="#B96C53"
                fillOpacity="0.45"
              />
              <rect
                x="16.5"
                y="0"
                width="1.5"
                height="404"
                fill="#5A2A1C"
                fillOpacity="0.4"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Mobile multi-leaf 3D bottom-to-top opening book */}
      <div className="book-stage-mobile mx-auto w-full max-w-[23rem] sm:max-w-[26rem] md:hidden">
        <div
          data-open={isOpen ? "true" : "false"}
          className={`book-body relative grid w-full grid-rows-2 ${
            isOpen ? "translate-y-0" : "-translate-y-1/4"
          }`}
        >
          {/* Bottom Base Half (Page 06 if extra spreads exist, else Page 02) */}
          <div className="relative row-start-2 min-h-[455px]">
            <div className="journal-cover-linen relative h-full min-h-[455px] rounded-b-sm px-2.5 pt-0 pb-3.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-1.5 h-1.5 rounded-b-[1px] border-x border-b border-caramel/25 bg-[#e6dac6] shadow-[inset_0_-2px_3px_rgba(59,47,40,0.08)]"
              />
              <div
                className={`relative mb-1.5 h-full overflow-visible rounded-b-[2px] bg-memo ${
                  isOpen && (!hasExtraSpreads || spreadIndex === 2)
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {hasExtraSpreads
                  ? renderPhotoGridPage({
                      pageNumber: "06",
                      heading: "Simpanan manis",
                      pagePhotos: page06Photos,
                      startIndex: 12,
                      variant: "trio",
                      paperStyle: "plain",
                      leftAction: { label: "\u2190 Hal. 01", target: 0 },
                    })
                  : renderRightPage(true)}
              </div>
            </div>
          </div>

          {/* Leaf 0: Hardcover Front Cover (flips bottom -> top) */}
          <div
            style={leafStyle("6.5px", 1080, 0)}
            className={`book-leaf-vertical absolute inset-x-0 top-1/2 h-1/2 ${
              isOpen ? "book-leaf-vertical-open" : "book-leaf-vertical-closed"
            }`}
          >
            <button
              type="button"
              onClick={openBook}
              aria-expanded={isOpen}
              aria-label="Buka buku kenangan"
              tabIndex={isOpen ? -1 : 0}
              className={`group book-face journal-front-cover-vertical absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-t-[2px] rounded-b-md px-6 py-9 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel ${
                isOpen ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              {renderCoverContent("vertical")}
            </button>

            <div
              aria-hidden="true"
              className="book-face book-face-vertical-back journal-cover-linen pointer-events-none absolute inset-0 rounded-t-sm px-2.5 pt-3.5 pb-0"
            >
              <span className="pointer-events-none absolute inset-x-4 top-1.5 h-1.5 rounded-t-[1px] border-x border-t border-caramel/25 bg-[#e6dac6] shadow-[inset_0_2px_3px_rgba(59,47,40,0.08)]" />
              <div className="relative mt-1.5 h-full rounded-t-[2px] bg-manila/70" />
            </div>
          </div>

          {/* Leaf 1: Filler sheet 1 */}
          <div
            aria-hidden="true"
            style={leafStyle("5.5px", 980, 130)}
            className={`book-leaf-vertical pointer-events-none absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-vertical-open" : "book-leaf-vertical-closed"
            }`}
          >
            <div className="book-face lined-memo-paper book-page-shade-vertical absolute inset-0 flex items-center justify-center rounded-b-[2px] border-x border-b border-caramel/15">
              <div className="h-28 w-40 rounded-xs border border-dashed border-caramel/25" />
            </div>
            <div className="book-face book-face-vertical-back lined-memo-paper book-page-shade-vertical absolute inset-0 rounded-t-[2px] border-x border-t border-caramel/15" />
          </div>

          {/* Leaf 2: Filler sheet 2 */}
          <div
            aria-hidden="true"
            style={leafStyle("4.5px", 980, 260)}
            className={`book-leaf-vertical pointer-events-none absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-vertical-open" : "book-leaf-vertical-closed"
            }`}
          >
            <div className="book-face journal-page-plain book-page-shade-vertical absolute inset-0 flex items-center justify-center rounded-b-[2px] border-x border-b border-caramel/15">
              <div className="relative h-32 w-28 border border-caramel/20 bg-cream/60">
                <span className="absolute -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 rotate-2 bg-tape-kraft/40" />
              </div>
            </div>
            <div className="book-face book-face-vertical-back journal-page-plain book-page-shade-vertical absolute inset-0 rounded-t-[2px] border-x border-t border-caramel/15" />
          </div>

          {/* Leaf 3: Filler sheet 3 */}
          <div
            aria-hidden="true"
            style={leafStyle("3.5px", 980, 390)}
            className={`book-leaf-vertical pointer-events-none absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-vertical-open" : "book-leaf-vertical-closed"
            }`}
          >
            <div className="book-face lined-memo-paper book-page-shade-vertical absolute inset-0 flex flex-col justify-between rounded-b-[2px] border-x border-b border-caramel/15 p-7">
              <div className="mt-6 flex flex-col gap-5">
                <span className="h-px w-3/4 bg-caramel/18" />
                <span className="h-px w-1/2 bg-caramel/15" />
                <span className="h-px w-2/3 bg-caramel/18" />
              </div>
              <span className="self-end font-mono text-[0.66rem] tracking-widest text-memo-muted/45">
                ...
              </span>
            </div>
            <div className="book-face book-face-vertical-back lined-memo-paper book-page-shade-vertical absolute inset-0 rounded-t-[2px] border-x border-t border-caramel/15" />
          </div>

          {/* Leaf 4: Back = Top Inside Page 01 */}
          <div
            style={leafStyle("2.5px", 1040, 520)}
            className={`book-leaf-vertical absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
              isOpen ? "book-leaf-vertical-open" : "book-leaf-vertical-closed"
            }`}
          >
            <div
              aria-hidden="true"
              className="book-face lined-memo-paper book-page-shade-vertical pointer-events-none absolute inset-0 rounded-b-[2px] border-x border-b border-caramel/15"
            />
            <div
              className={`book-face book-face-vertical-back absolute inset-0 overflow-visible rounded-t-[2px] bg-memo ${
                isOpen && spreadIndex === 0
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              }`}
            >
              {renderLeftPage(true)}
            </div>
          </div>

          {/* Leaf 5: Front = Page 02, Back = Page 03 (manual turn) */}
          {hasExtraSpreads && (
            <div
              style={leafStyle("1.5px", 860, 0)}
              className={`book-leaf-vertical absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
                isOpen && spreadIndex >= 1
                  ? "book-leaf-vertical-open"
                  : "book-leaf-vertical-closed"
              }`}
            >
              <div
                className={`book-face absolute inset-0 overflow-visible rounded-b-[2px] bg-memo ${
                  isOpen && spreadIndex === 0
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderRightPage(true)}
              </div>
              <div
                className={`book-face book-face-vertical-back absolute inset-0 overflow-visible rounded-t-[2px] bg-memo ${
                  isOpen && spreadIndex === 1
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "03",
                  heading: "Potret sore",
                  pagePhotos: page03Photos,
                  startIndex: 0,
                  variant: "quad",
                  paperStyle: "lined",
                  leftAction: { label: "\u2190 Sebelumnya", target: 0 },
                })}
              </div>
            </div>
          )}

          {/* Leaf 6: Front = Page 04, Back = Page 05 (manual turn) */}
          {hasExtraSpreads && (
            <div
              style={leafStyle("0.5px", 860, 0)}
              className={`book-leaf-vertical absolute inset-x-2.5 top-1/2 h-[calc(50%-1.25rem)] ${
                isOpen && spreadIndex >= 2
                  ? "book-leaf-vertical-open"
                  : "book-leaf-vertical-closed"
              }`}
            >
              <div
                className={`book-face absolute inset-0 overflow-visible rounded-b-[2px] bg-memo ${
                  isOpen && spreadIndex === 1
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "04",
                  heading: "Di balik bunga",
                  pagePhotos: page04Photos,
                  startIndex: 4,
                  variant: "quad",
                  paperStyle: "plain",
                  rightAction: { label: "Balik lembar \u2192", target: 2 },
                })}
              </div>
              <div
                className={`book-face book-face-vertical-back absolute inset-0 overflow-visible rounded-t-[2px] bg-memo ${
                  isOpen && spreadIndex === 2
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                {renderPhotoGridPage({
                  pageNumber: "05",
                  heading: "Senyum favorit",
                  pagePhotos: page05Photos,
                  startIndex: 8,
                  variant: "quad",
                  paperStyle: "lined",
                  leftAction: { label: "\u2190 Sebelumnya", target: 1 },
                })}
              </div>
            </div>
          )}

          {/* Center horizontal spine crease */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(8px)" }}
            className={`journal-spine-crease-horizontal pointer-events-none absolute inset-x-2.5 top-1/2 h-8 -translate-y-1/2 transition-opacity duration-700 ease-out ${
              isOpen ? "opacity-100 delay-[980ms]" : "opacity-0"
            }`}
          />

          {/* Horizontal terracotta satin ribbon bookmark on mobile spine */}
          <span
            aria-hidden="true"
            style={{
              right: "-12px",
              transform: isOpen
                ? "translateY(-50%) translateZ(8px)"
                : "translateY(8px) translateZ(8px)",
            }}
            className="pointer-events-none absolute top-1/2 transition-transform duration-[1350ms] ease-[cubic-bezier(0.22,0.88,0.32,1)]"
          >
            <svg
              viewBox="0 0 120 22"
              className="h-3.5 w-12 drop-shadow-[0_3px_5px_rgba(59,47,40,0.28)]"
              fill="none"
            >
              <path d="M0 0 H120 L104 11 L120 22 H0 Z" fill="#8D4B38" />
              <rect
                x="0"
                y="3"
                width="104"
                height="2.5"
                fill="#B96C53"
                fillOpacity="0.45"
              />
              <rect
                x="0"
                y="16.5"
                width="104"
                height="1.5"
                fill="#5A2A1C"
                fillOpacity="0.4"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Portal lightbox so modal escapes the 3D book transform stacking context */}
      {typeof document !== "undefined" && lightbox && activePhoto
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Foto kenangan: ${activePhoto.caption}`}
              onClick={() => setLightbox(null)}
              className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-[2px]"
            >
              <div
                onClick={(event) => event.stopPropagation()}
                className="animate-modal-card paper-shadow relative w-full max-w-md bg-paper p-3 pb-5 sm:p-4 sm:pb-6"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Tutup foto"
                  className="absolute top-2 right-2 z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-cream/95 text-ink shadow-xs transition-colors hover:bg-manila"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <div className="polaroid-photo-recess relative aspect-[3/4] w-full overflow-hidden bg-cream">
                  <Image
                    src={activePhoto.imageUrl}
                    alt={activePhoto.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 420px"
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-handwriting text-2xl leading-none text-ink">
                      {lightbox.showTicketMeta
                        ? activePhoto.caption
                        : `Foto ${lightbox.index + 1} / ${lightbox.items.length}`}
                    </p>
                    {lightbox.showTicketMeta && (
                      <p className="mt-1 text-xs text-memo-muted">
                        {fullDate} · {location}
                      </p>
                    )}
                  </div>

                  {lightbox.items.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  index:
                                    (prev.index - 1 + prev.items.length) %
                                    prev.items.length,
                                }
                              : null
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="inline-flex min-h-9 items-center rounded-xs border border-caramel/25 bg-memo px-2.5 text-xs font-medium text-ink transition-colors hover:bg-manila"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  index: (prev.index + 1) % prev.items.length,
                                }
                              : null
                          )
                        }
                        aria-label="Foto berikutnya"
                        className="inline-flex min-h-9 items-center rounded-xs border border-caramel/25 bg-memo px-2.5 text-xs font-medium text-ink transition-colors hover:bg-manila"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
