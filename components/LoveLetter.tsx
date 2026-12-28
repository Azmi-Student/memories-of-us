import Image from "next/image";
import type { LoveLetterData } from "@/types/memory";
import { formatIndonesianDate, formatPolaroidDate } from "@/lib/dateUtils";
import {
  PaperClip,
  RoundPostmark,
  TornPaperEdge,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";
import { RotatingSalutation } from "@/components/RotatingSalutation";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import { ScrollReveal } from "@/components/ScrollReveal";

interface LoveLetterProps {
  letter: LoveLetterData;
  anniversaryDate: string;
}

export function LoveLetter({ letter, anniversaryDate }: LoveLetterProps) {
  return (
    <ScrollReveal variant="letter-unfold">
      <div className="relative mx-auto w-full max-w-2xl">
        <ScrapbookParallax
          speed={0.025}
          className="pointer-events-none absolute -top-8 -right-2 z-0 sm:-top-10 sm:-right-8 md:-right-12"
        >
          <div className="animate-flower-sway-alt">
            <Image
              src="/images/decor/blue-pipecleaner-v1.webp"
              alt=""
              width={444}
              height={560}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-16 rotate-[16deg] opacity-95 select-none sm:w-24 md:w-28"
            />
          </div>
        </ScrapbookParallax>
        <ScrapbookParallax
          speed={-0.025}
          className="pointer-events-none absolute -bottom-6 -left-3 z-0 sm:-bottom-8 sm:-left-14"
        >
          <div
            style={{ animationDelay: "900ms" }}
            className="animate-flower-sway"
          >
            <Image
              src="/images/decor/blush-rose-sprig-v1.webp"
              alt=""
              width={369}
              height={600}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-20 -rotate-[22deg] opacity-95 select-none sm:w-28"
            />
          </div>
        </ScrapbookParallax>
        <ScrapbookParallax
          speed={0.03}
          className="pointer-events-none absolute -bottom-6 -right-12 z-0 hidden sm:block md:-right-20"
        >
          <div
            style={{ animationDelay: "450ms" }}
            className="animate-flower-sway-alt"
          >
            <Image
              src="/images/decor/pink-pipecleaner-pot-v1.webp"
              alt=""
              width={431}
              height={520}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-20 rotate-[5deg] opacity-95 select-none md:w-28"
            />
          </div>
        </ScrapbookParallax>

        <span
          aria-hidden="true"
          className="paper-stack-shadow pointer-events-none absolute inset-x-0 inset-y-2 z-0 translate-x-1.5 translate-y-2 -rotate-[1.6deg] rounded-xs border border-caramel/20 bg-kraft-sheet sm:translate-x-2.5 sm:translate-y-2.5"
        />

        <article className="paper-filter-shadow relative z-10 w-full">
          <span className="pointer-events-none absolute -top-2 -left-2 z-20 -rotate-[18deg] sm:-left-6 sm:-rotate-[22deg]">
            <WashiTape variant="kraft" className="h-6 w-20 sm:h-7 sm:w-24" />
          </span>
          <span className="pointer-events-none absolute -top-4 right-5 z-20 rotate-6 sm:right-8">
            <PaperClip className="h-10 w-5 sm:h-12 sm:w-6" />
          </span>

          <TornPaperEdge className="text-memo" />
          <div className="letter-stationery-paper relative border-x border-rule/70 py-7 pl-8 pr-5 sm:py-11 sm:pl-14 sm:pr-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-5 w-px bg-[#b8725c]/22 sm:left-9"
            />

            <div className="flex flex-row items-start justify-between gap-3 border-b border-rule/55 pb-5 sm:gap-6 sm:pb-6">
              <div className="min-w-0">
                <h2 className="font-display text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
                  {letter.title}
                </h2>
                <p className="mt-1.5 text-xs text-memo-muted sm:text-sm">
                  {formatIndonesianDate(letter.updatedAt)}
                </p>
              </div>
              <ScrollReveal variant="stamp-press" delayMs={180}>
                <RoundPostmark
                  dateLabel={formatPolaroidDate(anniversaryDate)}
                  className="h-16 w-16 shrink-0 rotate-6 sm:h-24 sm:w-24"
                />
              </ScrollReveal>
            </div>

            <div className="letter-ruled-body mt-5 space-y-8 text-[0.95rem] leading-[32px] text-ink sm:mt-6 sm:text-[1rem] sm:leading-[32px]">
              <ScrollReveal variant="paper-rise" delayMs={80}>
                <RotatingSalutation
                  prefix={letter.salutationPrefix}
                  names={letter.petNames}
                  fallback={letter.salutation}
                />
              </ScrollReveal>
              {letter.paragraphs.map((paragraph, index) => (
                <ScrollReveal
                  key={index}
                  variant="paper-rise"
                  delayMs={140 + index * 85}
                >
                  <p className="max-w-[60ch]">{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal variant="paper-rise" delayMs={380}>
              <div className="mt-8 border-t border-dashed border-caramel/30 pt-6 pr-20 sm:pr-28">
                <p className="text-sm text-memo-muted">{letter.closing}</p>
                <p className="mt-1 font-handwriting text-3xl text-ink">
                  {letter.signature}
                </p>
              </div>
            </ScrollReveal>

            <span className="pointer-events-none absolute right-4 bottom-5 z-20 sm:right-10 sm:bottom-8">
              <Image
                src="/images/decor/sunflower-pipecleaner-v1.webp"
                alt=""
                width={520}
                height={518}
                unoptimized
                aria-hidden="true"
                draggable={false}
                className="animate-flower-sway botanical-shadow h-auto w-14 -rotate-6 select-none sm:w-16"
              />
            </span>
          </div>
          <TornPaperEdge flip className="text-memo" />
        </article>
      </div>
    </ScrollReveal>
  );
}
