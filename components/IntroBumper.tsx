"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { formatPolaroidDate } from "@/lib/dateUtils";

interface IntroBumperProps {
  anniversaryDate: string;
}

type BumperPhase = "looping" | "splitting" | "done";

export function IntroBumper({ anniversaryDate }: IntroBumperProps) {
  const [phase, setPhase] = useState<BumperPhase>("looping");
  const loopTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  function startSplit() {
    if (loopTimerRef.current !== null) {
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    setPhase((prev) => (prev === "looping" ? "splitting" : prev));
  }

  useEffect(() => {
    delete document.documentElement.dataset.bumperDone;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (prefersReduced) {
      const id = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(id);
    }

    loopTimerRef.current = window.setTimeout(() => {
      setPhase("splitting");
      loopTimerRef.current = null;
    }, 1750);

    return () => {
      if (loopTimerRef.current !== null) {
        window.clearTimeout(loopTimerRef.current);
        loopTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      document.documentElement.dataset.bumperDone = "true";
      window.dispatchEvent(new CustomEvent("memories:bumper-done"));
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (phase === "splitting") {
      doneTimerRef.current = window.setTimeout(() => {
        setPhase("done");
        doneTimerRef.current = null;
      }, 1140);
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      if (doneTimerRef.current !== null) {
        window.clearTimeout(doneTimerRef.current);
        doneTimerRef.current = null;
      }
    };
  }, [phase]);

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";
  const dateLabel = formatPolaroidDate(anniversaryDate).replaceAll(".", " . ");

  return (
    <div
      aria-hidden="true"
      onClick={startSplit}
      className="intro-bumper-root fixed inset-0 z-50 overflow-hidden"
    >
      {/* Left parchment curtain panel */}
      <div
        style={{
          transform: isSplitting
            ? "translate3d(-105%, 0, 0)"
            : "translate3d(0, 0, 0)",
        }}
        className="bumper-panel-paper absolute inset-y-0 left-0 w-1/2 border-r border-caramel/15 shadow-[8px_0_28px_rgba(59,47,40,0.07)] transition-transform duration-[960ms] ease-[cubic-bezier(0.76,0,0.24,1)] delay-[120ms] will-change-transform"
      >
        <span className="pointer-events-none absolute inset-y-4 right-0 left-4 border-y border-l border-caramel/12 sm:inset-y-7 sm:left-7" />
      </div>

      {/* Right parchment curtain panel */}
      <div
        style={{
          transform: isSplitting
            ? "translate3d(105%, 0, 0)"
            : "translate3d(0, 0, 0)",
        }}
        className="bumper-panel-paper absolute inset-y-0 right-0 w-1/2 border-l border-caramel/15 shadow-[-8px_0_28px_rgba(59,47,40,0.07)] transition-transform duration-[960ms] ease-[cubic-bezier(0.76,0,0.24,1)] delay-[120ms] will-change-transform"
      >
        <span className="pointer-events-none absolute inset-y-4 right-4 left-0 border-y border-r border-caramel/12 sm:inset-y-7 sm:right-7" />
      </div>

      {/* Quiet center letterpress crest & embossed wax seal */}
      <div
        className={`pointer-events-none absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center px-6 text-center transition-[opacity,transform] duration-[320ms] ease-out ${
          isSplitting ? "scale-[0.96] opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <p className="animate-bumper-text-in font-mono text-[0.7rem] tracking-[0.28em] text-memo-muted">
          {dateLabel}
        </p>

        <p
          style={{ animationDelay: "90ms" }}
          className="animate-bumper-text-in mt-3 whitespace-nowrap font-display text-[clamp(2rem,6vw,3.1rem)] font-semibold tracking-tight text-ink"
        >
          Memories of Us
        </p>

        <span
          aria-hidden="true"
          style={{ animationDelay: "160ms" }}
          className="animate-bumper-text-in my-5 h-px w-14 bg-caramel/25"
        />

        <span className="animate-bumper-breathe inline-block">
          <Image
            src="/images/decor/blush-rose-sprig-v1.webp"
            alt=""
            width={369}
            height={600}
            unoptimized
            aria-hidden="true"
            draggable={false}
            className="botanical-shadow h-auto w-14 -rotate-6 select-none sm:w-16"
          />
        </span>
      </div>
    </div>
  );
}
