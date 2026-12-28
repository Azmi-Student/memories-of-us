"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { FirstBouquetData } from "@/types/memory";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WashiTape } from "@/components/icons/ScrapbookDecorations";

interface FirstBouquetProps {
  data: FirstBouquetData;
}

export function FirstBouquet({ data }: FirstBouquetProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
      <ScrollReveal variant="paper-rise">
        <h2 className="-rotate-1 text-center font-handwriting text-[clamp(2.1rem,5vw,2.85rem)] leading-tight text-ink">
          {data.title}
        </h2>
      </ScrollReveal>

      <div className="mt-7 grid w-full grid-cols-1 items-center gap-10 md:mt-9 md:grid-cols-[minmax(0,19.5rem)_minmax(0,1fr)] md:gap-12">
        {/* Left column: Polaroid with flanking flowers */}
        <div className="relative mx-auto w-full max-w-[16.25rem] sm:max-w-[19.5rem]">
          <ScrapbookParallax
            speed={-0.025}
            className="pointer-events-none absolute -bottom-5 -left-6 z-0 sm:-bottom-8 sm:-left-12"
          >
            <Image
              src="/images/decor/blue-pipecleaner-v1.webp"
              alt=""
              width={444}
              height={560}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="animate-flower-sway-alt botanical-shadow h-auto w-20 -rotate-[18deg] opacity-90 select-none sm:w-28"
            />
          </ScrapbookParallax>

          <ScrapbookParallax
            speed={0.025}
            className="pointer-events-none absolute -top-4 -right-5 z-0 sm:-top-7 sm:-right-8"
          >
            <Image
              src="/images/decor/blush-rose-sprig-v1.webp"
              alt=""
              width={369}
              height={600}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="animate-flower-sway botanical-shadow h-auto w-18 rotate-[16deg] opacity-90 select-none sm:w-24"
            />
          </ScrapbookParallax>

          <ScrollReveal variant="polaroid-drop" delayMs={80}>
            <div className="relative">
              <span
                aria-hidden="true"
                className="paper-stack-shadow pointer-events-none absolute inset-0 -rotate-2 rounded-xs border border-caramel/20 bg-kraft-sheet"
              />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Perbesar foto ${data.title}`}
                className="paper-shadow group relative block w-full rotate-1 bg-paper p-2.5 pb-6 text-left ring-1 ring-caramel/15 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 hover:[box-shadow:0_2px_4px_rgba(59,47,40,0.18),0_10px_20px_rgba(59,47,40,0.14),0_26px_46px_rgba(59,47,40,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.99] sm:p-3 sm:pb-7"
              >
                <span className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <WashiTape
                    variant="kraft"
                    className="h-5 w-18 opacity-95 sm:h-6 sm:w-22"
                  />
                </span>

                <span className="relative block aspect-[3/4] w-full overflow-hidden bg-memo">
                  <Image
                    src={data.imageUrl}
                    alt={data.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 328px, 340px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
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
            </div>
          </ScrollReveal>
        </div>

        {/* Right column: Florist gift keepsake note card */}
        <ScrollReveal variant="paper-rise" delayMs={150}>
          <div className="relative mx-auto w-full max-w-lg md:max-w-none">
            <span
              aria-hidden="true"
              className="paper-stack-shadow pointer-events-none absolute inset-0 rotate-[1.2deg] rounded-xs border border-caramel/20 bg-kraft-sheet"
            />
            <span className="pointer-events-none absolute -top-3 right-6 z-20 rotate-[6deg]">
              <WashiTape
                variant="sage-plaid"
                className="h-5 w-16 opacity-90 sm:h-6 sm:w-20"
              />
            </span>
            <div className="paper-shadow relative -rotate-[0.6deg] rounded-xs bg-paper p-5 text-left ring-1 ring-caramel/15 sm:p-7">
              <div className="border border-dashed border-caramel/25 p-4 sm:p-6">
                <p className="font-handwriting text-2xl leading-snug text-caramel sm:text-[1.75rem]">
                  {data.replyLabel}
                </p>

                <div className="mt-3 space-y-3.5 text-[0.92rem] leading-[1.75] text-ink sm:text-[0.95rem]">
                  {data.replyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-rule/45 pt-3.5">
                  <p className="font-handwriting text-2xl leading-snug text-ink sm:text-[1.65rem]">
                    {data.replyClosing}
                  </p>
                  <svg
                    width="16"
                    height="15"
                    viewBox="0 0 20 19"
                    fill="none"
                    aria-hidden="true"
                    className="animate-heart-soft shrink-0 text-caramel"
                  >
                    <path
                      d="M10 16.5 C6.2 13.4, 2.5 10.6, 2.5 6.8 C2.5 4.4, 4.3 2.7, 6.6 2.7 C8.1 2.7, 9.3 3.5, 10 4.8 C10.7 3.5, 11.9 2.7, 13.4 2.7 C15.7 2.7, 17.5 4.4, 17.5 6.8 C17.5 10.6, 13.8 13.4, 10 16.5 Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Portal lightbox so full bouquet photo escapes any transform stacking context */}
      {typeof document !== "undefined" && lightboxOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Foto penuh: ${data.title}`}
              onClick={() => setLightboxOpen(false)}
              className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-[2px]"
            >
              <div
                onClick={(event) => event.stopPropagation()}
                className="animate-modal-card paper-shadow relative w-full max-w-md bg-paper p-3 pb-5 sm:p-4 sm:pb-6"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Tutup foto buket"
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
                    src={data.imageUrl}
                    alt={data.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 92vw, 420px"
                    className="object-cover"
                  />
                </div>

                <p className="mt-3 text-center font-handwriting text-2xl leading-none text-ink">
                  {data.title}
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
