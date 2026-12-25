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
        <span className="pointer-events-none absolute -top-2 -left-6 z-20 -rotate-[22deg] sm:-left-8">
          <WashiTape variant="plaid" className="h-7 w-24" />
        </span>
        <span className="pointer-events-none absolute -top-4 right-8 z-20 rotate-6">
          <PaperClip className="h-12 w-6" />
        </span>
        <DoodleSparkle className="pointer-events-none absolute top-28 -left-14 z-10 hidden h-8 w-8 rotate-6 text-cocoa/80 md:block" />
        <DoodleHeart className="pointer-events-none absolute -right-12 bottom-24 z-10 hidden h-9 w-9 rotate-12 text-rose-muted md:block" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-10 z-20 hidden w-28 rotate-[14deg] select-none md:block"
        >
          <ScrapbookParallax speed={-0.05}>
            <Image
              src="/images/decor/dried-flower-bottom-rgba.png"
              alt=""
              width={580}
              height={507}
              sizes="112px"
              className="h-auto w-full opacity-90 drop-shadow-[0_4px_10px_rgba(62,53,47,0.16)]"
            />
          </ScrapbookParallax>
        </div>

        <TornPaperEdge className="text-paper" />
      <div className="relative bg-paper px-6 py-10 shadow-[0_12px_30px_rgba(62,53,47,0.09)] ring-1 ring-sand-border/60 sm:px-12 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
              {letter.title}
            </h2>
            <p className="mt-1.5 text-sm text-taupe">
              Diperbarui {formatIndonesianDate(letter.updatedAt)}
            </p>
          </div>
          <StampBadge
            dateLabel={formatPolaroidDate(anniversaryDate)}
            className="shrink-0 rotate-3 self-end sm:self-start"
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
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
