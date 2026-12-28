import type { CSSProperties } from "react";

interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  fill: string;
  alt: boolean;
  desktopOnly?: boolean;
}

const PETALS: PetalSpec[] = [
  {
    left: "8%",
    size: 16,
    duration: "14s",
    delay: "-3s",
    fill: "#E9C1C3",
    alt: false,
  },
  {
    left: "22%",
    size: 19,
    duration: "17s",
    delay: "-9s",
    fill: "#F2D4D2",
    alt: true,
    desktopOnly: true,
  },
  {
    left: "44%",
    size: 14,
    duration: "15s",
    delay: "-12s",
    fill: "#E5B6BA",
    alt: false,
  },
  {
    left: "67%",
    size: 20,
    duration: "18s",
    delay: "-5s",
    fill: "#F6E2DC",
    alt: true,
  },
  {
    left: "82%",
    size: 17,
    duration: "13s",
    delay: "-14s",
    fill: "#E9C1C3",
    alt: false,
    desktopOnly: true,
  },
  {
    left: "91%",
    size: 15,
    duration: "19s",
    delay: "-2s",
    fill: "#F2D4D2",
    alt: true,
  },
];

const LETTER_PETALS: PetalSpec[] = [
  {
    left: "10%",
    size: 15,
    duration: "19s",
    delay: "-4s",
    fill: "#E9C1C3",
    alt: false,
  },
  {
    left: "32%",
    size: 17,
    duration: "22s",
    delay: "-11s",
    fill: "#F2D4D2",
    alt: true,
    desktopOnly: true,
  },
  {
    left: "72%",
    size: 15,
    duration: "20s",
    delay: "-7s",
    fill: "#F6E2DC",
    alt: false,
  },
  {
    left: "88%",
    size: 16,
    duration: "23s",
    delay: "-15s",
    fill: "#E5B6BA",
    alt: true,
  },
];

export function HeroPetals({
  variant = "hero",
}: {
  variant?: "hero" | "letter";
}) {
  const list = variant === "letter" ? LETTER_PETALS : PETALS;

  return (
    <div
      aria-hidden="true"
      className={`hero-petals-layer pointer-events-none absolute inset-0 z-0 overflow-hidden ${
        variant === "letter" ? "opacity-75" : ""
      }`}
    >
      {list.map((petal, index) => (
        <span
          key={index}
          style={
            {
              left: petal.left,
              top: "-28px",
              width: `${petal.size}px`,
              "--petal-dur": petal.duration,
              "--petal-delay": petal.delay,
            } as CSSProperties
          }
          className={`absolute block ${
            petal.alt ? "animate-petal-drift-alt" : "animate-petal-drift"
          } ${petal.desktopOnly ? "hidden sm:block" : ""}`}
        >
          <svg viewBox="0 0 24 30" fill="none" className="block h-auto w-full">
            <path
              d="M12 2 C19 6, 23 15, 19 23 C16 28, 9 29, 5 24 C1 18, 4 7, 12 2 Z"
              fill={petal.fill}
            />
            <path
              d="M12 6 C15 10, 17 16, 15 21"
              stroke="#FFF8F4"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
