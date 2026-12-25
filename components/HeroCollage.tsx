import Image from "next/image";
import type { HeroNoteData, HeroPhoto } from "@/types/memory";
import { formatPolaroidDate } from "@/lib/dateUtils";
import { PolaroidCard } from "@/components/PolaroidCard";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import { StickyNote } from "@/components/StickyNote";
import {
  DoodleHeart,
  DottedArrow,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

interface HeroCollageProps {
  photos: HeroPhoto[];
  note: HeroNoteData;
  littleThings: string[];
  anniversaryDate: string;
}

export function HeroCollage({
  photos,
  note,
  littleThings,
  anniversaryDate,
}: HeroCollageProps) {
  const [primary, left, right] = photos;
  if (!primary || !left || !right) return null;

  return (
    <div className="relative z-10 mx-auto w-full max-w-5xl px-1 pt-2 pb-12 sm:px-6 sm:pb-24">
      <div className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-[14.5rem_minmax(0,1fr)_9.5rem] lg:gap-4">
        {/* Left column on desktop: torn pastel sticky note flanking the main polaroid collage */}
        <div
          style={{ animationDelay: "360ms" }}
          className="animate-paper-settle relative order-2 lg:order-1 lg:mt-6"
        >
          <StickyNote
            id="little-things"
            title="the little things:"
            items={littleThings}
          />
          <DoodleHeart className="mt-5 ml-8 hidden h-5 w-5 -rotate-12 text-espresso lg:block" />
        </div>

        {/* Center column: 3 overlapping polaroids */}
        <div className="relative order-1 mx-auto flex w-full max-w-[38rem] flex-col items-center lg:order-2">
          <div className="animate-hero-land relative z-10 w-full max-w-[17rem] sm:max-w-[20.5rem] lg:max-w-[22.5rem] hover:z-30">
            <PolaroidCard
              imageUrl={primary.imageUrl}
              alt={primary.alt}
              caption={primary.caption}
              showHeart
              hoverLift
              rotation={primary.rotation}
              decoration={primary.decoration}
              sizes="(max-width: 640px) 272px, (max-width: 1024px) 328px, 360px"
              preload
              fetchPriority="high"
            />
          </div>

          <div className="relative z-20 -mt-8 grid w-full max-w-[22.5rem] grid-cols-2 gap-3 px-1 sm:-mt-12 sm:max-w-[36rem] sm:gap-12 sm:px-0 lg:-mt-16 lg:max-w-[38rem] lg:gap-14">
            <div
              style={{ animationDelay: "160ms" }}
              className="animate-polaroid-left relative pt-2 hover:z-30 sm:pt-0"
            >
              <PolaroidCard
                imageUrl={left.imageUrl}
                alt={left.alt}
                caption={left.caption}
                hoverLift
                compact
                rotation={left.rotation}
                decoration={left.decoration}
                sizes="(max-width: 640px) 44vw, (max-width: 1024px) 250px, 260px"
              />
            </div>
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-polaroid-right relative pt-4 hover:z-30 sm:pt-8"
            >
              <PolaroidCard
                imageUrl={right.imageUrl}
                alt={right.alt}
                caption={right.caption}
                showHeart
                hoverLift
                compact
                rotation={right.rotation}
                decoration={right.decoration}
                sizes="(max-width: 640px) 44vw, (max-width: 1024px) 250px, 260px"
              />
            </div>
          </div>

          {/* Dried Gypsophila repens photo from Neuchatel Herbarium (Wikimedia Commons, CC BY-SA 3.0). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-2 z-30 hidden w-36 -rotate-12 select-none sm:block lg:-bottom-14 lg:left-6 lg:w-44"
          >
            <ScrapbookParallax speed={-0.06}>
              <div className="relative">
                <Image
                  src="/images/decor/dried-flower-bottom-rgba.png"
                  alt=""
                  width={580}
                  height={508}
                  sizes="176px"
                  className="h-auto w-full opacity-95 drop-shadow-[0_4px_10px_rgba(62,53,47,0.16)]"
                />
                <WashiTape
                  variant="plain"
                  className="absolute bottom-[12%] left-[52%] h-6 w-18 -translate-x-1/2 rotate-[18deg]"
                />
              </div>
            </ScrapbookParallax>
          </div>
        </div>

        {/* Right column on desktop: handwritten margin note with curved dotted arrow */}
        <div
          style={{ animationDelay: "400ms" }}
          className="animate-paper-settle pointer-events-none relative order-3 hidden flex-col items-start pt-10 lg:flex"
        >
          <DottedArrow
            style={{ animationDelay: "440ms" }}
            className="animate-arrow-sketch -ml-8 -rotate-6"
          />
          <p className="mt-1 max-w-[7.5rem] font-handwriting text-[1.85rem] leading-[1.08] text-espresso">
            {note.marginNote}
          </p>
          <DoodleHeart className="mt-1.5 ml-6 h-4 w-4 rotate-6 text-espresso" />
        </div>
      </div>

      {/* Bottom collage row: newsprint + dusty rose stamp (left), torn paper strips (center), big heart (right) */}
      <div
        style={{ animationDelay: "440ms" }}
        className="animate-paper-settle relative z-20 mx-auto mt-8 flex max-w-4xl flex-col items-center gap-5 sm:mt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-6"
      >
        <div className="order-1 flex w-full max-w-md flex-col items-center gap-2.5 text-center sm:order-2 sm:items-start sm:gap-3 sm:text-left">
          <div className="w-full drop-shadow-[0_4px_10px_rgba(62,53,47,0.10)]">
            <p className="torn-paper-strip px-5 py-3 font-display text-sm italic leading-relaxed text-ink sm:px-6 sm:py-3.5 sm:text-base">
              &ldquo;{note.quote}&rdquo;{" "}
              <DoodleHeart className="ml-1 inline-block h-3.5 w-3.5 -translate-y-0.5 text-ink/85 sm:h-4 sm:w-4" />
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:flex-col sm:items-start sm:gap-3">
            <div className="drop-shadow-[0_3px_8px_rgba(62,53,47,0.09)]">
              <span className="torn-paper-strip inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-ink sm:px-5 sm:text-sm">
                <DoodleHeart className="h-3.5 w-3.5 text-espresso sm:h-4 sm:w-4" />
                <span>{formatPolaroidDate(anniversaryDate)}</span>
              </span>
            </div>

            <div className="drop-shadow-[0_3px_8px_rgba(62,53,47,0.09)]">
              <span className="torn-paper-strip inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-ink sm:px-5 sm:text-sm">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                  className="h-3.5 w-3.5 text-espresso sm:h-4 sm:w-4"
                >
                  <path
                    d="M10 2.5 C6.8 2.5 4.2 5.1 4.2 8.2 C4.2 12.2 10 17.5 10 17.5 C10 17.5 15.8 12.2 15.8 8.2 C15.8 5.1 13.2 2.5 10 2.5 Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="8.2" r="2" fill="currentColor" />
                </svg>
                <span>{note.location}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="order-2 flex items-center justify-center gap-6 sm:contents">
          <div
            aria-hidden="true"
            className="relative h-24 w-24 shrink-0 select-none sm:order-1 sm:h-44 sm:w-44"
          >
            <ScrapbookParallax speed={0.05} className="h-full w-full">
              <Image
                src="/images/decor/vintage-stamp-rgba.png"
                alt=""
                width={450}
                height={450}
                sizes="(max-width: 640px) 96px, 176px"
                style={{ animationDelay: "520ms" }}
                className="animate-stamp-press h-full w-full object-contain"
              />
            </ScrapbookParallax>
          </div>

          <div className="flex shrink-0 items-center justify-center pb-1 sm:order-3 sm:pb-2 sm:pr-2">
            <DoodleHeart className="h-10 w-10 rotate-6 text-rose-muted sm:h-14 sm:w-14" />
          </div>
        </div>
      </div>
    </div>
  );
}
