"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { HeroPhoto } from "@/types/memory";
import { HERO_PUZZLE, type DetachedOffset } from "@/lib/puzzleGrid";

interface HeroPuzzleBoardProps {
  photo: HeroPhoto;
}

const DETACHED_PIECES: Record<string, DetachedOffset> = {
  "0-2": { dx: 24, dy: -18, rot: 8 },
  "2-0": { dx: -22, dy: 18, rot: -9 },
};

const BURST_FLOWERS = [
  { src: "/images/decor/blush-rose-sprig-v1.webp", w: 369, h: 600, bx: -195, by: -145, drop: 44, rot: -38, delay: 0, dur: 2150 },
  { src: "/images/decor/blue-pipecleaner-v1.webp", w: 444, h: 560, bx: 190, by: -155, drop: 48, rot: 42, delay: 40, dur: 2200 },
  { src: "/images/decor/sunflower-pipecleaner-v1.webp", w: 520, h: 518, bx: -220, by: 25, drop: 52, rot: -26, delay: 80, dur: 2100 },
  { src: "/images/decor/pink-pipecleaner-pot-v1.webp", w: 431, h: 520, bx: 218, by: 18, drop: 54, rot: 30, delay: 110, dur: 2250 },
  { src: "/images/decor/blue-pipecleaner-v1.webp", w: 444, h: 560, bx: -105, by: -205, drop: 42, rot: 28, delay: 140, dur: 2300 },
  { src: "/images/decor/blush-rose-sprig-v1.webp", w: 369, h: 600, bx: 96, by: -208, drop: 40, rot: -34, delay: 170, dur: 2350 },
  { src: "/images/decor/pink-pipecleaner-pot-v1.webp", w: 431, h: 520, bx: -165, by: 158, drop: 62, rot: -48, delay: 190, dur: 2050 },
  { src: "/images/decor/sunflower-pipecleaner-v1.webp", w: 520, h: 518, bx: 162, by: 162, drop: 64, rot: 44, delay: 210, dur: 2150 },
  { src: "/images/decor/blush-rose-sprig-v1.webp", w: 369, h: 600, bx: -24, by: -210, drop: 38, rot: 18, delay: 240, dur: 2400 },
  { src: "/images/decor/blue-pipecleaner-v1.webp", w: 444, h: 560, bx: 22, by: 175, drop: 66, rot: -22, delay: 260, dur: 2450 },
] as const;

const BURST_PETALS = [
  { color: "#EAB7B8", size: 16, bx: -240, by: -92, drop: 54, rot: -145, delay: 20, dur: 1900 },
  { color: "#8CC5EA", size: 14, bx: 242, by: -88, drop: 58, rot: 155, delay: 40, dur: 1950 },
  { color: "#ECC85C", size: 15, bx: -158, by: -188, drop: 46, rot: 118, delay: 60, dur: 2100 },
  { color: "#C8D5BC", size: 13, bx: 154, by: -192, drop: 48, rot: -128, delay: 80, dur: 2050 },
  { color: "#F3CFC6", size: 18, bx: -248, by: 95, drop: 70, rot: -165, delay: 100, dur: 2200 },
  { color: "#8CC5EA", size: 15, bx: 246, by: 92, drop: 72, rot: 132, delay: 120, dur: 2250 },
  { color: "#EAB7B8", size: 14, bx: -76, by: -228, drop: 42, rot: 95, delay: 130, dur: 2150 },
  { color: "#ECC85C", size: 17, bx: 68, by: -226, drop: 44, rot: -108, delay: 150, dur: 2300 },
  { color: "#C8D5BC", size: 15, bx: -198, by: 178, drop: 78, rot: 142, delay: 170, dur: 2000 },
  { color: "#F3CFC6", size: 16, bx: 196, by: 182, drop: 80, rot: -152, delay: 190, dur: 2100 },
  { color: "#EAB7B8", size: 12, bx: -115, by: 190, drop: 82, rot: -92, delay: 210, dur: 2350 },
  { color: "#8CC5EA", size: 16, bx: 118, by: 192, drop: 84, rot: 112, delay: 230, dur: 2400 },
  { color: "#ECC85C", size: 13, bx: -232, by: -20, drop: 60, rot: -170, delay: 250, dur: 1850 },
  { color: "#C8D5BC", size: 17, bx: 234, by: -22, drop: 62, rot: 168, delay: 270, dur: 1950 },
  { color: "#F3CFC6", size: 14, bx: -42, by: 194, drop: 76, rot: 88, delay: 290, dur: 2450 },
  { color: "#EAB7B8", size: 19, bx: 48, by: 188, drop: 78, rot: -124, delay: 320, dur: 2500 },
] as const;

export function HeroPuzzleBoard({ photo }: HeroPuzzleBoardProps) {
  const uid = useId();
  const [snappedIds, setSnappedIds] = useState<Record<string, boolean>>({});
  const [burstKey, setBurstKey] = useState(0);

  const artworkId = `${uid}-puzzle-art`;
  const sheenId = `${uid}-puzzle-sheen`;

  const staticTiles = HERO_PUZZLE.tiles.filter(
    (tile) => !(tile.id in DETACHED_PIECES)
  );
  const detachedTiles = HERO_PUZZLE.tiles.filter(
    (tile) => tile.id in DETACHED_PIECES
  );

  const topRightSnapped = Boolean(snappedIds["0-2"]);
  const allSnapped = Object.keys(DETACHED_PIECES).every((id) =>
    Boolean(snappedIds[id])
  );

  function toggleTile(id: string) {
    const nextSnapped = { ...snappedIds, [id]: !snappedIds[id] };
    const nowAllSnapped = Object.keys(DETACHED_PIECES).every((key) =>
      Boolean(nextSnapped[key])
    );
    setSnappedIds(nextSnapped);
    if (!allSnapped && nowAllSnapped) {
      setBurstKey((prev) => prev + 1);
    }
  }

  function handleKeyDown(event: KeyboardEvent<SVGGElement>, id: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleTile(id);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[18.5rem] flex-col items-center pt-3 sm:max-w-[23.5rem] sm:pt-0">
      <div className="relative w-full">
        {/* Hand-drawn curved dashed arrow callout (desktop/tablet) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 -right-28 z-20 hidden w-28 flex-col items-center select-none transition-[opacity,transform] duration-500 ease-out sm:flex md:-right-32 md:w-32 ${
            topRightSnapped
              ? "-translate-y-1 opacity-0"
              : "translate-y-0 opacity-100"
          }`}
        >
          <svg
            width="74"
            height="36"
            viewBox="0 0 74 36"
            fill="none"
            className="-ml-6 text-ink/85"
          >
            <path
              d="M64 30 C52 14, 30 8, 10 12"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeDasharray="4.5 4"
            />
            <path
              d="M17 6 L8.5 12.2 L17.5 17.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="-mt-1 -rotate-2 pl-3 text-center font-handwriting text-[1.5rem] leading-[1.06] text-ink md:text-[1.65rem]">
            ketuk
            <br />
            aku!
          </span>
          <svg
            width="18"
            height="17"
            viewBox="0 0 20 19"
            fill="none"
            className="mt-1 ml-2 text-ink/85"
          >
            <path
              d="M10 16.5 C6.2 13.4, 2.5 10.6, 2.5 6.8 C2.5 4.4, 4.3 2.7, 6.6 2.7 C8.1 2.7, 9.3 3.5, 10 4.8 C10.7 3.5, 11.9 2.7, 13.4 2.7 C15.7 2.7, 17.5 4.4, 17.5 6.8 C17.5 10.6, 13.8 13.4, 10 16.5 Z"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Hand-drawn curved dashed arrow callout (mobile) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 right-2 z-20 flex items-end gap-1.5 select-none transition-[opacity,transform] duration-500 ease-out sm:hidden ${
            topRightSnapped
              ? "-translate-y-1 opacity-0"
              : "translate-y-0 opacity-100"
          }`}
        >
          <svg
            width="38"
            height="26"
            viewBox="0 0 38 26"
            fill="none"
            className="text-ink/85"
          >
            <path
              d="M35 6 C24 4, 13 9, 7 21"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="4 3.5"
            />
            <path
              d="M4 14.5 L6.8 22 L13.5 18.2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="-rotate-2 pb-1 font-handwriting text-[1.2rem] leading-none text-ink">
            ketuk aku!
          </span>
          <svg
            width="14"
            height="13"
            viewBox="0 0 20 19"
            fill="none"
            className="mb-1 text-ink/85"
          >
            <path
              d="M10 16.5 C6.2 13.4, 2.5 10.6, 2.5 6.8 C2.5 4.4, 4.3 2.7, 6.6 2.7 C8.1 2.7, 9.3 3.5, 10 4.8 C10.7 3.5, 11.9 2.7, 13.4 2.7 C15.7 2.7, 17.5 4.4, 17.5 6.8 C17.5 10.6, 13.8 13.4, 10 16.5 Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {burstKey > 0 ? (
          <div
            key={burstKey}
            aria-hidden="true"
            className="puzzle-burst-layer pointer-events-none absolute top-1/2 left-1/2 z-20"
          >
            {BURST_FLOWERS.map((flower, index) => (
              <span
                key={`bf-${index}`}
                style={
                  {
                    "--bx": `${flower.bx}px`,
                    "--by": `${flower.by}px`,
                    "--bdrop": `${flower.drop}px`,
                    "--brot": `${flower.rot}deg`,
                    "--bdelay": `${flower.delay}ms`,
                    "--bdur": `${flower.dur}ms`,
                  } as CSSProperties
                }
                className="animate-puzzle-burst absolute -translate-x-1/2 -translate-y-1/2"
              >
                <Image
                  src={flower.src}
                  alt=""
                  width={flower.w}
                  height={flower.h}
                  unoptimized
                  aria-hidden="true"
                  draggable={false}
                  className="botanical-shadow h-auto w-9 select-none sm:w-12"
                />
              </span>
            ))}

            {BURST_PETALS.map((petal, index) => (
              <span
                key={`bp-${index}`}
                style={
                  {
                    "--bx": `${petal.bx}px`,
                    "--by": `${petal.by}px`,
                    "--bdrop": `${petal.drop}px`,
                    "--brot": `${petal.rot}deg`,
                    "--bdelay": `${petal.delay}ms`,
                    "--bdur": `${petal.dur}ms`,
                  } as CSSProperties
                }
                className="animate-puzzle-burst absolute -translate-x-1/2 -translate-y-1/2"
              >
                <svg
                  width={petal.size}
                  height={Math.round(petal.size * 1.35)}
                  viewBox="0 0 20 27"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 1 C16 7, 19 16, 10 26 C1 16, 4 7, 10 1 Z"
                    fill={petal.color}
                    fillOpacity="0.92"
                  />
                </svg>
              </span>
            ))}
          </div>
        ) : null}

        <svg
          viewBox="-46 -40 452 530"
          aria-label={`Puzzle foto 9 keping: ${photo.alt}`}
          className="relative z-10 block h-auto w-full overflow-visible select-none"
        >
        <defs>
          <g id={artworkId}>
            <rect x="0" y="0" width="360" height="450" fill="#F7F1E3" />
            <image
              href={photo.imageUrl}
              x="0"
              y="0"
              width="360"
              height="450"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,252,245,0.22)" />
            <stop offset="48%" stopColor="rgba(255,252,245,0)" />
            <stop offset="100%" stopColor="rgba(59,47,40,0.09)" />
          </linearGradient>
        </defs>

        {/* Recessed empty cardboard sockets for detached pieces */}
        {detachedTiles.map((tile) => (
          <g key={`slot-${tile.id}`} aria-hidden="true">
            <path d={tile.d} fill="#DDD0BC" />
            <path
              d={tile.d}
              fill="none"
              stroke="#5C4435"
              strokeOpacity="0.3"
              strokeWidth="2.2"
            />
            <path
              d={tile.d}
              fill="none"
              stroke="#8C745A"
              strokeOpacity="0.42"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
          </g>
        ))}

        {/* Chipboard thickness rim under all seated pieces */}
        <g className="puzzle-piece-shadow" aria-hidden="true">
          {staticTiles.map((tile) => (
            <path
              key={`rim-${tile.id}`}
              d={tile.d}
              transform="translate(0, 4)"
              fill="#C5B39A"
              stroke="#8C745A"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />
          ))}
        </g>

        {/* 7 seated interlocking puzzle pieces */}
        {staticTiles.map((tile) => {
          const clipId = `${uid}-clip-${tile.id}`;
          return (
            <g key={tile.id}>
              <clipPath id={clipId}>
                <path d={tile.d} />
              </clipPath>
              <g className="transition-[filter] duration-200 hover:brightness-[1.03]">
                <g clipPath={`url(#${clipId})`}>
                  <use href={`#${artworkId}`} />
                  <path d={tile.d} fill={`url(#${sheenId})`} />
                  <path
                    d={tile.d}
                    transform="translate(0.7, 0.7)"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeOpacity="0.65"
                    strokeWidth="1.9"
                  />
                  <path
                    d={tile.d}
                    transform="translate(-0.7, -0.7)"
                    fill="none"
                    stroke="#3B2F28"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                  />
                </g>
                <path
                  d={tile.d}
                  fill="none"
                  stroke="#3B2F28"
                  strokeOpacity="0.34"
                  strokeWidth="0.95"
                  pointerEvents="none"
                />
              </g>
            </g>
          );
        })}

        {/* 2 interactive detached corner pieces */}
        {detachedTiles.map((tile) => {
          const offset = DETACHED_PIECES[tile.id];
          const isSnapped = Boolean(snappedIds[tile.id]);
          const clipId = `${uid}-clip-${tile.id}`;

          return (
            <g
              key={tile.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSnapped}
              aria-label={
                isSnapped
                  ? "Lepas kembali keping puzzle"
                  : "Pasang keping puzzle"
              }
              onClick={() => toggleTile(tile.id)}
              onKeyDown={(event) => handleKeyDown(event, tile.id)}
              style={{
                transform: isSnapped
                  ? "translate(0px, 0px) rotate(0deg)"
                  : `translate(${offset.dx}px, ${offset.dy}px) rotate(${offset.rot}deg)`,
                transformOrigin: `${tile.cx}px ${tile.cy}px`,
                filter: isSnapped
                  ? undefined
                  : "drop-shadow(0 4px 6px rgba(59, 47, 40, 0.26)) drop-shadow(0 16px 26px rgba(59, 47, 40, 0.20))",
              }}
              className={`cursor-pointer transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:brightness-105 ${
                isSnapped ? "puzzle-piece-shadow" : "hover:brightness-[1.03]"
              }`}
            >
              <clipPath id={clipId}>
                <path d={tile.d} />
              </clipPath>
              <path
                d={tile.d}
                transform="translate(0, 4)"
                fill="#C5B39A"
                stroke="#8C745A"
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
              <g clipPath={`url(#${clipId})`}>
                <use href={`#${artworkId}`} />
                <path d={tile.d} fill={`url(#${sheenId})`} />
                <path
                  d={tile.d}
                  transform="translate(0.7, 0.7)"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeOpacity="0.68"
                  strokeWidth="1.9"
                />
                <path
                  d={tile.d}
                  transform="translate(-0.7, -0.7)"
                  fill="none"
                  stroke="#3B2F28"
                  strokeOpacity="0.32"
                  strokeWidth="1.6"
                />
              </g>
              <path
                d={tile.d}
                fill="none"
                stroke="#3B2F28"
                strokeOpacity="0.38"
                strokeWidth="1"
                pointerEvents="none"
              />
            </g>
          );
        })}
      </svg>
      </div>

      <p
        aria-hidden={allSnapped}
        className={`mt-3 text-center text-xs text-memo-muted transition-opacity duration-500 ${
          allSnapped ? "opacity-0 select-none" : "opacity-100"
        }`}
      >
        Ketuk keping yang lepas untuk melengkapi puzzle
      </p>
    </div>
  );
}
