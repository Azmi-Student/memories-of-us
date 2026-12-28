import { useId, type SVGProps } from "react";

interface WashiTapeProps {
  variant?: "kraft" | "sage-plaid";
  className?: string;
}

export function WashiTape({ variant = "kraft", className = "" }: WashiTapeProps) {
  const patternId = useId();

  if (variant === "sage-plaid") {
    return (
      <svg
        viewBox="0 0 112 34"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className={`h-7 w-24 pointer-events-none select-none drop-shadow-[0_1px_1px_rgba(59,47,40,0.22)] drop-shadow-[0_4px_6px_rgba(59,47,40,0.10)] ${className}`}
      >
        <defs>
          <pattern
            id={patternId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect width="16" height="16" fill="#DFE5DA" />
            <rect width="8" height="16" fill="#8B9A82" fillOpacity="0.45" />
            <rect width="16" height="8" fill="#72826A" fillOpacity="0.32" />
          </pattern>
        </defs>
        <path
          d="M4 2 L108 3 L105 9 L110 17 L104 25 L109 32 L3 31 L7 23 L2 16 L6 8 Z"
          fill={`url(#${patternId})`}
          fillOpacity="0.93"
          stroke="#5E6E58"
          strokeOpacity="0.18"
          strokeWidth="0.6"
        />
        <path
          d="M4 2.5 L108 3.5 M10 16.5 L102 17"
          stroke="#FFFFFF"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <path
          d="M3 30.5 L109 31.5"
          stroke="#4F5D4A"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 112 34"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-7 w-24 pointer-events-none select-none drop-shadow-[0_1px_1px_rgba(59,47,40,0.22)] drop-shadow-[0_4px_6px_rgba(59,47,40,0.10)] ${className}`}
    >
      <path
        d="M5 3 L107 2 L104 10 L110 18 L105 26 L108 32 L4 31 L8 22 L2 15 L7 8 Z"
        fill="#C9A97E"
        fillOpacity="0.82"
        stroke="#8C6842"
        strokeOpacity="0.22"
        strokeWidth="0.6"
      />
      <path
        d="M12 10 L96 9 M10 16.5 L100 17"
        stroke="#FFFFFF"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      <path
        d="M4 30.5 L108 31.5"
        stroke="#6E4F2F"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function BrassPin({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  const gradId = useId();
  const rimId = useId();

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-8 w-8 pointer-events-none select-none drop-shadow-[0_2px_2px_rgba(59,47,40,0.32)] drop-shadow-[0_5px_8px_rgba(59,47,40,0.22)] ${className}`}
      {...props}
    >
      <defs>
        <radialGradient id={rimId} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#9A7249" />
          <stop offset="70%" stopColor="#6E4F2F" />
          <stop offset="100%" stopColor="#4A331D" />
        </radialGradient>
        <radialGradient id={gradId} cx="34%" cy="30%" r="66%">
          <stop offset="0%" stopColor="#E6CEAA" />
          <stop offset="48%" stopColor="#B99160" />
          <stop offset="100%" stopColor="#6E4F2F" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="13.2" fill={`url(#${rimId})`} />
      <circle cx="18" cy="17.6" r="10.8" fill={`url(#${gradId})`} />
      <circle
        cx="18"
        cy="17.6"
        r="10.8"
        stroke="#FFF8EB"
        strokeOpacity="0.28"
        strokeWidth="0.7"
      />
      <ellipse
        cx="13.6"
        cy="12.8"
        rx="3.4"
        ry="2.2"
        transform="rotate(-28 13.6 12.8)"
        fill="#FFF8EB"
        fillOpacity="0.82"
      />
    </svg>
  );
}

export function PaperClip({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  const clipPath =
    "M13 24 V56 C13 64 19 69 25 69 C31 69 36 63 36 55 V16 C36 8 30 3 22 3 C14 3 8 9 8 18 V54 C8 59 12 63 17 63 C22 63 26 59 26 53 V22";

  return (
    <svg
      viewBox="0 0 40 76"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-14 w-7 pointer-events-none select-none drop-shadow-[0_1px_1px_rgba(59,47,40,0.28)] drop-shadow-[0_4px_5px_rgba(59,47,40,0.16)] ${className}`}
      {...props}
    >
      <path
        d={clipPath}
        stroke="#7B5A38"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={clipPath}
        transform="translate(-0.6, -0.6)"
        stroke="#E5CCA4"
        strokeWidth="1"
        strokeOpacity="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RoundPostmark({
  dateLabel,
  className = "",
}: {
  dateLabel: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-24 w-24 pointer-events-none select-none text-caramel/75 ${className}`}
    >
      <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="56"
        cy="56"
        r="41"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <line x1="16" y1="44" x2="96" y2="44" stroke="currentColor" strokeWidth="1" />
      <line x1="16" y1="68" x2="96" y2="68" stroke="currentColor" strokeWidth="1" />
      <text
        x="56"
        y="36"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="8.5"
        letterSpacing="1.8"
        fill="currentColor"
      >
        MEMORIES
      </text>
      <text
        x="56"
        y="60"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="1"
        fill="currentColor"
      >
        {dateLabel}
      </text>
      <text
        x="56"
        y="83"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="8"
        letterSpacing="1.8"
        fill="currentColor"
      >
        OF US
      </text>
    </svg>
  );
}

export function SmallSpark({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-5 w-5 pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M12 3 V21 M3 12 H21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7 7 L17 17 M17 7 L7 17"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

export function TornPaperEdge({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 32"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-5 w-full pointer-events-none select-none ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        d="M0 32 L0 18 L48 11 L96 20 L144 9 L198 19 L252 10 L312 22 L368 8 L428 19 L492 11 L552 21 L612 7 L672 18 L732 10 L792 22 L852 9 L912 19 L972 11 L1032 21 L1092 8 L1146 18 L1200 12 L1200 32 Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface TornWavePaths {
  fiberD: string;
  sheetD: string;
  edgeStrokeD: string;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildTornWave(
  seed: number,
  waveAmp: number,
  phase: number
): TornWavePaths {
  const W = 1440;
  const H = 72;
  const step = 12;
  const baseY = 34;
  const rand = mulberry32(seed);
  const topPts: Array<[number, number]> = [];
  const fiberPts: Array<[number, number]> = [];

  for (let x = 0; x <= W; x += step) {
    const t = x / W;
    const macro =
      waveAmp * Math.sin(t * Math.PI * 2 + phase) +
      waveAmp * 0.32 * Math.sin(t * Math.PI * 4.2 + phase * 1.6);
    const jitterMag = 1.4 + rand() * 2.8;
    const jitter = (rand() > 0.5 ? 1 : -1) * jitterMag;
    const y = Math.min(62, Math.max(6, baseY + macro + jitter));
    const fy = Math.max(2, y - (2.1 + rand() * 1.4));
    topPts.push([x, Math.round(y * 10) / 10]);
    fiberPts.push([x, Math.round(fy * 10) / 10]);
  }

  const linePts = (pts: Array<[number, number]>) =>
    pts.map(([x, y]) => `${x} ${y}`).join(" L ");

  const sheetD = `M 0 ${H} L 0 ${topPts[0][1]} L ${linePts(topPts)} L ${W} ${H} Z`;
  const edgeStrokeD = `M ${linePts(topPts)}`;
  const fiberReversed = [...fiberPts].reverse();
  const fiberD = `M ${topPts[0][0]} ${topPts[0][1]} L ${linePts(topPts)} L ${linePts(fiberReversed)} Z`;

  return { fiberD, sheetD, edgeStrokeD };
}

const TORN_WAVES = {
  a: buildTornWave(2807, 14, 0.2),
  b: buildTornWave(9143, 14, 1.9),
  c: buildTornWave(4411, 14, 3.4),
  d: buildTornWave(6151, 14, 0.9),
} as const;

export function TornWaveDivider({
  variant = "a",
  flip = false,
  sheetColor = "#EFE8DA",
  className = "",
}: {
  variant?: keyof typeof TORN_WAVES;
  flip?: boolean;
  sheetColor?: string;
  className?: string;
}) {
  const { fiberD, sheetD, edgeStrokeD } = TORN_WAVES[variant];

  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`block w-full pointer-events-none select-none drop-shadow-[0_-3px_4px_rgba(59,47,40,0.08)] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path d={fiberD} fill="#FAF6EE" />
      <path d={sheetD} fill={sheetColor} />
      <path
        d={edgeStrokeD}
        stroke="rgba(92, 68, 53, 0.14)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
