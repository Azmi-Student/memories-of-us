"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrapbookParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ScrapbookParallax({
  children,
  speed = 0.06,
  className = "",
}: ScrapbookParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotion.matches) {
      node.style.transform = "";
      return;
    }

    let rafId = 0;

    function updateTransform() {
      rafId = 0;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const distanceFromCenter = rect.top + rect.height * 0.5 - viewportCenter;
      const rawOffset = distanceFromCenter * speed;
      const clamped = Math.max(-28, Math.min(28, rawOffset));
      ref.current.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    }

    function onScroll() {
      if (reducedMotion.matches) {
        if (ref.current) ref.current.style.transform = "";
        return;
      }
      if (!rafId) {
        rafId = requestAnimationFrame(updateTransform);
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={`transition-transform duration-150 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
