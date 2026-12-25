import Image from "next/image";
import {
  ANNIVERSARY_DATE,
  HERO_NOTE,
  HERO_PHOTOS,
  LITTLE_THINGS,
  LOVE_LETTER,
  MEMORIES,
  SOUNDTRACK,
} from "@/data/memories";
import { BackgroundAudio } from "@/components/BackgroundAudio";
import { DaysCounter } from "@/components/DaysCounter";
import { HeroCollage } from "@/components/HeroCollage";
import { LoveLetter } from "@/components/LoveLetter";
import { MemoryTimeline } from "@/components/MemoryTimeline";
import { ScrapbookNavbar } from "@/components/ScrapbookNavbar";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import {
  DoodleHeart,
  DoodleSparkle,
  HeroBottomTornLayers,
  PaperClip,
  TornCornerPink,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <ScrapbookNavbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <section
          aria-labelledby="hero-title"
          className="relative overflow-x-clip pt-16 sm:pt-24 lg:pt-26"
        >
          {/* Corner torn pink scrap + paper clip (top-left) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-0 w-32 sm:w-64"
          >
            <ScrapbookParallax speed={-0.04}>
              <div className="relative">
                <TornCornerPink className="h-auto w-full" />
                <PaperClip className="absolute top-2 left-3.5 h-10 w-5 -rotate-12 sm:top-5 sm:left-8 sm:h-16 sm:w-8" />
              </div>
            </ScrapbookParallax>
          </div>

          {/* Hand-drawn sparkle and tiny heart accents framing MEMORIES */}
          <DoodleSparkle className="pointer-events-none absolute top-28 left-2 z-10 h-6 w-6 sm:top-36 sm:left-4 sm:h-9 sm:w-9 lg:left-[max(2rem,calc(50%-30rem))]" />
          <DoodleHeart className="pointer-events-none absolute top-16 right-[32%] z-10 hidden h-5 w-5 -rotate-6 text-espresso sm:block" />

          {/* Dried Gypsophila paniculata photo from Neuchatel Herbarium (Wikimedia Commons, CC BY-SA 3.0). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 -right-2 z-10 w-24 rotate-[-20deg] select-none sm:top-12 sm:right-1 sm:w-36 sm:rotate-[-22deg] lg:top-14 lg:right-[max(1rem,calc(50%-32rem))] lg:w-44"
          >
            <ScrapbookParallax speed={0.07}>
              <div className="relative">
                <Image
                  src="/images/decor/dried-flower-top-rgba.png"
                  alt=""
                  width={375}
                  height={640}
                  sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
                  className="h-auto w-full opacity-95 drop-shadow-[0_4px_10px_rgba(62,53,47,0.16)]"
                />
                <WashiTape
                  variant="plain"
                  className="absolute bottom-[18%] left-1/2 h-4 w-14 -translate-x-1/2 rotate-[26deg] sm:h-6 sm:w-20"
                />
              </div>
            </ScrapbookParallax>
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <h1
                id="hero-title"
                className="font-display text-[clamp(3.1rem,9vw,5.4rem)] font-medium uppercase leading-[0.98] tracking-[0.06em] text-espresso"
              >
                Memories
              </h1>
              <DaysCounter anniversaryDate={ANNIVERSARY_DATE} variant="hero" />
            </div>

            <div className="mt-8 sm:mt-10">
              <HeroCollage
                photos={HERO_PHOTOS}
                note={HERO_NOTE}
                littleThings={LITTLE_THINGS}
                anniversaryDate={ANNIVERSARY_DATE}
              />
            </div>
          </div>

          <HeroBottomTornLayers />
        </section>

        <section
          id="timeline"
          aria-label="Timeline kenangan bulanan"
          className="mx-auto max-w-5xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-20 lg:py-24"
        >
          <MemoryTimeline memories={MEMORIES} />
        </section>

        <section
          id="letter"
          aria-label="Surat kecil"
          className="scroll-mt-20 overflow-x-clip px-4 pt-4 pb-12 sm:px-6 sm:pt-8 sm:pb-24"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-8 flex max-w-3xl items-center gap-4 sm:mb-16"
          >
            <span className="h-px flex-1 border-t border-dashed border-cocoa/35" />
            <DoodleHeart className="h-5 w-5 text-rose-muted" />
            <span className="h-px flex-1 border-t border-dashed border-cocoa/35" />
          </div>
          <LoveLetter letter={LOVE_LETTER} anniversaryDate={ANNIVERSARY_DATE} />
        </section>
      </main>

      <footer className="border-t border-sand-border bg-paper-strip/65 px-4 pt-12 pb-24 text-center sm:px-6 sm:pb-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <DoodleHeart className="h-5 w-5 text-cocoa" />
          <p className="font-display text-xl font-medium text-espresso">
            Disimpan untuk dibaca ulang di bulan-bulan berikutnya.
          </p>
          <DaysCounter anniversaryDate={ANNIVERSARY_DATE} variant="footer" />
          <a
            href="#top"
            className="mt-2 inline-flex min-h-11 items-center rounded-xs border border-sand-border bg-paper px-4 text-sm font-medium text-ink shadow-[0_2px_6px_rgba(62,53,47,0.06)] transition-colors hover:bg-blush/60"
          >
            Kembali ke atas
          </a>
        </div>
      </footer>

      <BackgroundAudio soundtrack={SOUNDTRACK} />
    </div>
  );
}
