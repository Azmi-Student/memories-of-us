import Image from "next/image";
import type { LoveLetterData } from "@/types/memory";
import { formatIndonesianDate, formatPolaroidDate } from "@/lib/dateUtils";
import {
  DoodleHeart,
  DoodleSparkle,
  PaperClip,
  StampBadge,
  TornPaperEdge,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";

interface LoveLetterProps {
  letter: LoveLetterData;
  anniversaryDate: string;
}

export function LoveLetter({ letter, anniversaryDate }: LoveLetterProps) {
  return (
    <ScrollReveal variant="letter-unfold">
      <article className="relative mx-auto w-full max-w-2xl">
        {/* Physical stationery accents framing the letter without cluttering reading flow */}
        <span className="pointer-events-none absolute -top-2.5 -left-2 z-20 -rotate-[18deg] sm:-top-2 sm:-left-8 sm:-rotate-[22deg]">
          <WashiTape variant="plaid" className="h-6 w-20 sm:h-7 sm:w-24" />
        </span>
        <span className="pointer-events-none absolute -top-4 right-5 z-20 rotate-6 sm:right-8">
          <PaperClip className="h-10 w-5 sm:h-12 sm:w-6" />
        </span>
        <DoodleSparkle className="pointer-events-none absolute top-28 -left-14 z-10 hidden h-8 w-8 rotate-6 text-cocoa/80 md:block" />
        <DoodleHeart className="pointer-events-none absolute -right-12 bottom-24 z-10 hidden h-9 w-9 rotate-12 text-rose-muted md:block" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -bottom-7 z-20 w-20 rotate-[14deg] select-none md:-right-16 md:-bottom-10 md:w-28"
        >
          <ScrapbookParallax speed={-0.05}>
            <Image
              src="/images/decor/dried-flower-bottom-rgba.png"
              alt=""
              width={580}
              height={507}
              sizes="(max-width: 768px) 80px, 112px"
              className="h-auto w-full opacity-90 drop-shadow-[0_4px_10px_rgba(62,53,47,0.16)]"
            />
          </ScrapbookParallax>
        </div>

        <TornPaperEdge className="text-paper" />
      <div className="relative bg-paper px-5 py-7 shadow-[0_12px_30px_rgba(62,53,47,0.09)] ring-1 ring-sand-border/60 sm:px-12 sm:py-12">
        <div className="flex flex-row items-start justify-between gap-3 sm:gap-6">
          <div className="min-w-0">
            <h2 className="font-display text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
              {letter.title}
            </h2>
            <p className="mt-1.5 text-xs text-taupe sm:text-sm">
              Diperbarui {formatIndonesianDate(letter.updatedAt)}
            </p>
          </div>
          <StampBadge
            dateLabel={formatPolaroidDate(anniversaryDate)}
            className="shrink-0 origin-top-right scale-90 rotate-3 sm:scale-100"
          />
        </div>

        <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink sm:mt-8 sm:space-y-5 sm:text-base">
          <p className="font-handwriting text-3xl text-ink">
            {letter.salutation}
          </p>
          {letter.paragraphs.map((paragraph, index) => (
            <p key={index} className="max-w-[60ch]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-9 border-t border-dashed border-sand-border pt-6">
          <p className="text-sm text-taupe-deep">{letter.closing}</p>
          <p className="mt-1 font-handwriting text-3xl text-ink">
            {letter.signature}
          </p>
        </div>
      </div>
      <TornPaperEdge flip className="text-paper" />
      </article>
    </ScrollReveal>
  );
}
