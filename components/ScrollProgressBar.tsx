"use client";

import { useEffect, useRef } from "react";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    function update() {
      rafId = 0;
      if (!barRef.current) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-caramel/10"
    >
      <div
        ref={barRef}
        style={{
          transform: "scaleX(0)",
          backgroundImage:
            "linear-gradient(90deg, #8b9a82 0%, #c9a97e 55%, #8d4b38 100%)",
        }}
        className="h-full w-full origin-left will-change-transform"
      />
    </div>
  );
}
