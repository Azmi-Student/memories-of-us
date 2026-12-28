"use client";

import { useEffect, useRef, useState } from "react";

interface RotatingSalutationProps {
  prefix?: string;
  names?: string[];
  fallback: string;
}

type TypingPhase = "holding" | "deleting" | "typing";

export function RotatingSalutation({
  prefix,
  names,
  fallback,
}: RotatingSalutationProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const firstHoldRef = useRef(true);
  const [isVisible, setIsVisible] = useState(false);

  const count = names?.length ?? 0;
  const firstWord = count > 0 ? `${names![0]},` : "";

  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(firstWord.length);
  const [phase, setPhase] = useState<TypingPhase>("holding");

  useEffect(() => {
    const node = containerRef.current;
    if (!node || count <= 1) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [count]);

  useEffect(() => {
    if (!names || count <= 1 || !isVisible) return;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) return;

    const targetWord = `${names[wordIndex % count]},`;
    let timeoutId: number;

    if (phase === "holding") {
      const waitMs = firstHoldRef.current ? 1100 : 1850;
      firstHoldRef.current = false;
      timeoutId = window.setTimeout(() => {
        setPhase("deleting");
      }, waitMs);
    } else if (phase === "deleting") {
      if (charCount > 0) {
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => Math.max(0, prev - 1));
        }, 42);
      } else {
        timeoutId = window.setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % count);
          setPhase("typing");
        }, 240);
      }
    } else {
      if (charCount < targetWord.length) {
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => Math.min(targetWord.length, prev + 1));
        }, 72);
      } else {
        timeoutId = window.setTimeout(() => {
          setPhase("holding");
        }, 0);
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [names, count, isVisible, wordIndex, charCount, phase]);

  if (!prefix || !names || count === 0) {
    return (
      <p className="font-handwriting text-[1.75rem] leading-[32px] text-ink sm:text-[1.85rem]">
        {fallback}
      </p>
    );
  }

  const activeWord = `${names[wordIndex % count]},`;
  const displayedText = activeWord.slice(0, charCount);

  return (
    <p
      ref={containerRef}
      className="min-h-[64px] font-handwriting text-[1.75rem] leading-[32px] text-ink sm:min-h-[32px] sm:text-[1.85rem]"
    >
      <span className="sr-only">{`${prefix} ${names[0]},`}</span>
      <span aria-hidden="true">
        <span>{prefix} </span>
        <span className="text-caramel underline decoration-caramel/35 decoration-[1.5px] underline-offset-[5px]">
          {displayedText}
        </span>
        {count > 1 ? (
          <span className="animate-typing-caret ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] rounded-full bg-caramel/80 align-baseline" />
        ) : null}
      </span>
    </p>
  );
}
