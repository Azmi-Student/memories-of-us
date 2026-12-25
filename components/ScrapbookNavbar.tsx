"use client";

import { useEffect, useRef, useState } from "react";
import { DoodleHeart } from "@/components/icons/ScrapbookDecorations";

type SectionId = "little-things" | "timeline" | "letter";

const NAV_ITEMS: { id: SectionId; href: string; label: string }[] = [
  { id: "little-things", href: "#little-things", label: "Little Things" },
  { id: "timeline", href: "#timeline", label: "Timeline" },
  { id: "letter", href: "#letter", label: "Surat" },
];

export function ScrapbookNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      const scrolled = window.scrollY > 24;
      setIsScrolled(scrolled);
      if (window.scrollY < 100) {
        setActiveSection(null);
      }
      if (progressRef.current) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollable > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollable))
            : 0;
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    }

    const initFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      cancelAnimationFrame(initFrame);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color,box-shadow] duration-250 ease-out ${
        isScrolled
          ? "border-b border-dashed border-cocoa/35 bg-cream/95 shadow-[0_6px_18px_rgba(62,53,47,0.08)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl flex-nowrap items-center justify-between gap-2 px-3 py-1 sm:px-6 sm:py-1.5">
        <a
          href="#top"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap font-display text-base font-semibold tracking-tight text-espresso transition-opacity hover:opacity-80 sm:gap-2 sm:text-xl"
        >
          <DoodleHeart className="h-3.5 w-3.5 text-cocoa sm:h-4 sm:w-4" />
          <span>Memories</span>
        </a>

        <nav aria-label="Navigasi bagian halaman" className="min-w-0">
          <ul className="flex flex-nowrap items-center gap-0.5 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-xs px-2 text-xs transition-colors sm:px-3.5 sm:text-sm ${
                      isActive
                        ? "border-b-2 border-cocoa bg-blush/85 font-semibold text-espresso"
                        : "border-b-2 border-transparent font-medium text-ink hover:bg-paper-strip/80"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className={`h-[2px] w-full origin-left bg-rose-muted transition-opacity duration-200 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}
