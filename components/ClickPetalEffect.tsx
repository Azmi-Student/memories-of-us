"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

interface Burst {
  id: number;
  x: number;
  y: number;
}

const PETAL_COLORS = [
  "#EAB7B8",
  "#8CC5EA",
  "#ECC85C",
  "#C8D5BC",
  "#D6A684",
] as const;

const PETAL_VECTORS = [
  { angle: -70, dist: 34, rot: -115, size: 10 },
  { angle: -10, dist: 42, rot: 95, size: 9 },
  { angle: 55, dist: 32, rot: 140, size: 11 },
  { angle: 135, dist: 38, rot: -130, size: 9 },
  { angle: 215, dist: 35, rot: 120, size: 10 },
] as const;

const MAX_BURSTS = 10;

export function ClickPetalEffect() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;

    function handlePointerDown(event: PointerEvent) {
      if (
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
        false
      ) {
        return;
      }

      const id = nextIdRef.current++;
      const burst: Burst = { id, x: event.clientX, y: event.clientY };

      setBursts((prev) => [...prev.slice(-(MAX_BURSTS - 1)), burst]);

      const timer = window.setTimeout(() => {
        timers.delete(timer);
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 750);
      timers.add(timer);
    }

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="click-petal-layer pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {bursts.map((burst) => {
        const angleShift = (burst.id * 37) % 360;
        return (
          <div
            key={burst.id}
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
            className="absolute"
          >
            {PETAL_VECTORS.map((vec, index) => {
              const rad = ((vec.angle + angleShift) * Math.PI) / 180;
              const distJitter = 0.88 + (((burst.id + index) % 4) * 0.1);
              const cx = Math.round(Math.cos(rad) * vec.dist * distJitter);
              const cy = Math.round(
                Math.sin(rad) * vec.dist * distJitter + 10
              );
              const color = PETAL_COLORS[(burst.id + index) % PETAL_COLORS.length];

              return (
                <span
                  key={index}
                  style={
                    {
                      "--cx": `${cx}px`,
                      "--cy": `${cy}px`,
                      "--crot": `${vec.rot}deg`,
                    } as CSSProperties
                  }
                  className="animate-click-petal absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <svg
                    width={vec.size}
                    height={Math.round(vec.size * 1.35)}
                    viewBox="0 0 20 27"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 1 C16 7, 19 16, 10 26 C1 16, 4 7, 10 1 Z"
                      fill={color}
                      fillOpacity="0.92"
                    />
                  </svg>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
