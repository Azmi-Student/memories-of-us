"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant =
  | "paper-rise"
  | "polaroid-drop"
  | "stamp-press"
  | "letter-unfold";

const VARIANT_HIDDEN_CLASSES: Record<RevealVariant, string> = {
  "paper-rise": "reveal-paper-rise",
  "polaroid-drop": "reveal-polaroid-drop",
  "stamp-press": "reveal-stamp-press",
  "letter-unfold": "reveal-letter-unfold",
};

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  variant = "paper-rise",
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = VARIANT_HIDDEN_CLASSES[variant];

  return (
    <div
      ref={containerRef}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${isVisible ? "reveal-visible" : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}
