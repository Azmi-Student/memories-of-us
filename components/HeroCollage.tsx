import Image from "next/image";
import type { HeroNoteData, HeroPhoto } from "@/types/memory";
import { HeroPuzzleBoard } from "@/components/HeroPuzzleBoard";
import { ScrapbookParallax } from "@/components/ScrapbookParallax";
import { WashiTape } from "@/components/icons/ScrapbookDecorations";

interface HeroCollageProps {
  photos: HeroPhoto[];
  note: HeroNoteData;
}

export function HeroCollage({ photos, note }: HeroCollageProps) {
  const primary = photos[0];
  if (!primary) return null;

  return (
    <div className="relative mx-auto w-full max-w-4xl px-2 pt-2 pb-4 sm:px-6 sm:pt-4">
      <ScrapbookParallax
        speed={0.04}
        className="pointer-events-none absolute top-6 -left-3 z-0 sm:top-10 sm:left-4 md:left-14 lg:left-24"
      >
        <div className="animate-flower-sway relative -rotate-[18deg]">
          <div className="pointer-events-auto flower-bloom-hover relative">
            <Image
              src="/images/decor/blush-rose-sprig-v1.webp"
              alt=""
              width={369}
              height={600}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="botanical-shadow h-auto w-20 select-none sm:w-28 md:w-36"
            />
            <span className="pointer-events-none absolute bottom-8 left-4 rotate-[12deg] sm:bottom-14 sm:left-10">
              <WashiTape
                variant="kraft"
                className="h-3.5 w-10 opacity-90 sm:h-5 sm:w-16"
              />
            </span>
          </div>
        </div>
      </ScrapbookParallax>

      <ScrapbookParallax
        speed={-0.035}
        className="pointer-events-none absolute top-28 -right-2 z-0 sm:top-36 sm:right-4 md:right-14 lg:right-24"
      >
        <div className="animate-flower-sway-alt relative rotate-[14deg]">
          <div className="pointer-events-auto flower-bloom-hover relative">
            <Image
              src="/images/decor/blue-pipecleaner-v1.webp"
              alt=""
              width={444}
              height={560}
              unoptimized
              aria-hidden="true"
              draggable={false}
              className="botanical-shadow h-auto w-16 select-none sm:w-24 md:w-32"
            />
            <span className="pointer-events-none absolute bottom-6 left-2 -rotate-[14deg] sm:bottom-10 sm:left-6">
              <WashiTape
                variant="sage-plaid"
                className="h-3.5 w-10 opacity-90 sm:h-5 sm:w-16"
              />
            </span>
          </div>
        </div>
      </ScrapbookParallax>

      <div className="animate-hero-land relative z-10 mx-auto max-w-[28rem]">
        <HeroPuzzleBoard photo={primary} />
      </div>

      <p
        style={{ animationDelay: "360ms" }}
        className="animate-paper-settle mx-auto mt-6 max-w-md text-center font-handwriting text-[clamp(1.5rem,3vw,1.95rem)] leading-snug text-ink sm:mt-8"
      >
        &ldquo;{note.quote}&rdquo;
      </p>
    </div>
  );
}
