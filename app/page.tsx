import Image from "next/image";
import {
  ANNIVERSARY_DATE,
  FIRST_BOUQUET,
  HERO_NOTE,
  HERO_PHOTOS,
  JOURNAL_EXTRA_PHOTOS,
  LITTLE_THINGS,
  LOVE_LETTER,
  MEMORIES,
  SOUNDTRACK,
  TICKET_PHOTOS,
} from "@/data/memories";
import { BackgroundAudio } from "@/components/BackgroundAudio";
import { ClickPetalEffect } from "@/components/ClickPetalEffect";
import { DaysCounter } from "@/components/DaysCounter";
import { FirstBouquet } from "@/components/FirstBouquet";
import { HeroCollage } from "@/components/HeroCollage";
import { HeroPetals } from "@/components/HeroPetals";
import { IntroBumper } from "@/components/IntroBumper";
import { JournalSpread } from "@/components/JournalSpread";
import { LoveLetter } from "@/components/LoveLetter";
import { MemoryTimeline } from "@/components/MemoryTimeline";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { formatPolaroidDate } from "@/lib/dateUtils";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  SmallSpark,
  TornWaveDivider,
} from "@/components/icons/ScrapbookDecorations";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <ScrollProgressBar />
      <ClickPetalEffect />
      <IntroBumper anniversaryDate={ANNIVERSARY_DATE} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* Centered warm scrapbook hero with 9-piece puzzle collage */}
        <section
          aria-labelledby="hero-title"
          className="relative mx-auto max-w-5xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
        >
          <HeroPetals />

          <div className="relative z-10 flex flex-col items-center gap-3 text-center">
            <h1
              id="hero-title"
              style={{ animationDelay: "40ms" }}
              className="animate-paper-settle font-display text-[clamp(2.8rem,8.5vw,5rem)] font-semibold leading-[1.02] tracking-tight text-ink"
            >
              Memories of Us
            </h1>
            <div
              style={{ animationDelay: "140ms" }}
              className="animate-paper-settle"
            >
              <DaysCounter anniversaryDate={ANNIVERSARY_DATE} />
            </div>
          </div>

          <div className="relative z-10 mt-6 sm:mt-8">
            <HeroCollage photos={HERO_PHOTOS} note={HERO_NOTE} />
          </div>
        </section>

        {/* Open hardcover scrapbook journal spread framed by wavy torn paper */}
        <div className="relative w-full">
          <TornWaveDivider
            variant="a"
            sheetColor="#EFE8DA"
            className="-mb-px h-9 sm:h-12"
          />
          <section
            id="little-things"
            aria-label="5 kata dan 1 kalimat untuk kita"
            className="relative scroll-mt-8 bg-[#EFE8DA] px-4 py-10 sm:px-6 sm:py-16"
          >
            <div className="relative z-10 mx-auto max-w-4xl">
              <ScrollReveal variant="paper-rise">
                <JournalSpread
                  title="5 Kata, 1 Kalimat:"
                  items={LITTLE_THINGS}
                  anniversaryDate={ANNIVERSARY_DATE}
                  location={HERO_NOTE.location}
                  photos={TICKET_PHOTOS}
                  extraPhotos={JOURNAL_EXTRA_PHOTOS}
                />
              </ScrollReveal>
            </div>
          </section>
          <TornWaveDivider
            variant="b"
            flip
            sheetColor="#EFE8DA"
            className="-mt-px h-9 sm:h-12"
          />
        </div>

        {/* Asymmetric editorial memory collage */}
        <section
          id="timeline"
          aria-label="Linimasa kenangan bulanan"
          className="relative mx-auto max-w-5xl scroll-mt-8 px-4 py-12 sm:px-6 sm:py-20 lg:py-24"
        >
          <ScrapbookParallax
            speed={0.03}
            className="pointer-events-none absolute -top-2 right-2 z-0 sm:top-3 sm:right-6 xl:top-10 xl:right-2"
          >
            <Image
              src="/images/decor/sunflower-pipecleaner-v1.webp"
              alt=""
              width={520}
              height={518}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="animate-flower-sway pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-16 rotate-[6deg] select-none sm:w-20 xl:w-28"
            />
          </ScrapbookParallax>

          <MemoryTimeline memories={MEMORIES} />
        </section>

        {/* First bouquet keepsake section framed by wavy torn paper */}
        <div className="relative w-full">
          <TornWaveDivider
            variant="c"
            sheetColor="#EFE8DA"
            className="-mb-px h-9 sm:h-12"
          />
          <section
            id="first-bouquet"
            aria-label="Bunga pertama untukmu"
            className="relative scroll-mt-8 bg-[#EFE8DA] px-4 py-12 sm:px-6 sm:py-20"
          >
            <FirstBouquet data={FIRST_BOUQUET} />
          </section>
          <TornWaveDivider
            variant="d"
            flip
            sheetColor="#EFE8DA"
            className="-mt-px h-9 sm:h-12"
          />
        </div>

        {/* Lined torn-edge stationery letter framed by tucked flowers */}
        <section
          id="letter"
          aria-label="Surat kecil"
          className="relative scroll-mt-8 overflow-x-clip px-4 pt-12 pb-28 sm:px-6 sm:pt-16 sm:pb-24"
        >
          <HeroPetals variant="letter" />
          <div className="relative z-10">
            <LoveLetter
              letter={LOVE_LETTER}
              anniversaryDate={ANNIVERSARY_DATE}
            />
          </div>

          {/* Compact potted flower pair visible on mobile & tablet below the letter */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-10 flex items-end justify-center gap-6 lg:hidden"
          >
            <Image
              src="/images/decor/sunflower-pipecleaner-v1.webp"
              alt=""
              width={520}
              height={518}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="animate-flower-sway pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-18 -rotate-3 select-none"
            />
            <Image
              src="/images/decor/pink-pipecleaner-pot-v1.webp"
              alt=""
              width={431}
              height={520}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="animate-flower-sway-alt pointer-events-auto flower-bloom-hover botanical-shadow h-auto w-18 rotate-3 select-none"
            />
          </div>

          <ScrollReveal variant="paper-rise" delayMs={120}>
            <footer className="relative z-10 mt-14 flex flex-col items-center text-center sm:mt-16">
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3"
              >
                <span className="h-px w-10 bg-caramel/25 sm:w-14" />
                <SmallSpark className="animate-spark-twinkle h-3.5 w-3.5 text-caramel/65" />
                <span className="h-px w-10 bg-caramel/25 sm:w-14" />
              </div>
              <p className="mt-3 font-handwriting text-xl tracking-wide text-memo-muted sm:text-2xl">
                {formatPolaroidDate(ANNIVERSARY_DATE)} &middot; dan seterusnya
              </p>
            </footer>
          </ScrollReveal>
        </section>
      </main>

      <BackgroundAudio soundtrack={SOUNDTRACK} />
    </div>
  );
}
