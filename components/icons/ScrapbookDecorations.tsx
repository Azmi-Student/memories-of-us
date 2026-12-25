import { useId, type SVGProps } from "react";

interface WashiTapeProps {
  variant?: "plain" | "plaid";
  className?: string;
}

export function WashiTape({ variant = "plain", className = "" }: WashiTapeProps) {
  const patternId = useId();

  if (variant === "plaid") {
    return (
      <svg
        viewBox="0 0 112 34"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className={`h-7 w-24 pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(62,53,47,0.14)] ${className}`}
      >
        <defs>
          <pattern
            id={patternId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect width="16" height="16" fill="#EBDAD1" />
            <rect width="8" height="16" fill="#BF9284" fillOpacity="0.5" />
            <rect width="16" height="8" fill="#A97B6E" fillOpacity="0.34" />
          </pattern>
        </defs>
        <path
          d="M4 2 L108 3 L105 9 L110 17 L104 25 L109 32 L3 31 L7 23 L2 16 L6 8 Z"
          fill={`url(#${patternId})`}
          fillOpacity="0.92"
        />
        <path
          d="M4 2 L108 3 M3 31 L109 32"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="1"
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
      className={`h-7 w-24 pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(62,53,47,0.14)] ${className}`}
    >
      <path
        d="M5 3 L107 2 L104 10 L110 18 L105 26 L108 32 L4 31 L8 22 L2 15 L7 8 Z"
        fill="#D4BCA4"
        fillOpacity="0.86"
      />
      <path
        d="M12 10 L96 9 M10 22 L99 23"
        stroke="#FFFFFF"
        strokeOpacity="0.26"
        strokeWidth="1"
      />
    </svg>
  );
}

export function PaperClip({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 76"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-14 w-7 pointer-events-none select-none drop-shadow-[0_2px_3px_rgba(62,53,47,0.18)] ${className}`}
      {...props}
    >
      <path
        d="M13 24 V56 C13 64 19 69 25 69 C31 69 36 63 36 55 V16 C36 8 30 3 22 3 C14 3 8 9 8 18 V54 C8 59 12 63 17 63 C22 63 26 59 26 53 V22"
        stroke="#5C473C"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PushPin({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-8 w-8 pointer-events-none select-none drop-shadow-[0_3px_6px_rgba(62,53,47,0.24)] ${className}`}
      {...props}
    >
      <circle cx="18" cy="18" r="13" fill="#A98076" />
      <circle cx="18" cy="18" r="10.5" fill="#B99187" />
      <circle cx="14" cy="13.5" r="3.2" fill="#F6EAE2" fillOpacity="0.72" />
    </svg>
  );
}

export function DoodleHeart({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 28 26"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-5 w-5 shrink-0 ${className}`}
      {...props}
    >
      <path
        d="M14 23 C14 23 3.5 16.2 3 9.2 C2.7 5.2 5.9 2.5 9.2 3.2 C11.4 3.7 13.1 5.4 14 7.3 C14.9 5.3 16.7 3.6 19 3.2 C22.3 2.6 25.3 5.4 25 9.4 C24.5 16.4 14 23 14 23 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSparkle({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-9 w-9 pointer-events-none select-none text-espresso ${className}`}
      {...props}
    >
      <path
        d="M14 6 L16.2 13.8 L24 16 L16.2 18.2 L14 26 L11.8 18.2 L4 16 L11.8 13.8 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M30 22 L31.6 27.4 L37 29 L31.6 30.6 L30 36 L28.4 30.6 L23 29 L28.4 27.4 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DottedArrow({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 88 54"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-11 w-16 pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M80 46 C58 18 32 8 8 18"
        stroke="#4E3A2B"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M14 9 L6 18 L18 22"
        stroke="#4E3A2B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TornCornerPink({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(62,53,47,0.10)] ${className}`}
    >
      <path
        d="M0 0 L248 0 L240 16 L246 32 L222 48 L204 54 L182 66 L156 64 L136 78 L112 72 L86 86 L62 82 L38 96 L18 90 L0 104 Z"
        fill="#EAD1CC"
      />
      <path
        d="M240 16 L246 32 L222 48 L204 54 L182 66 L156 64 L136 78 L112 72 L86 86 L62 82 L38 96 L18 90 L0 104"
        stroke="#F7EDE8"
        strokeWidth="2.5"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export function HeroBottomTornLayers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
    >
      {/* Back cream-light torn strip */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-20 w-full sm:h-28"
      >
        <path
          d="M0 44 L52 34 L118 48 L186 28 L254 42 L332 22 L412 38 L496 20 L582 36 L674 16 L760 32 L852 18 L942 36 L1030 22 L1118 38 L1200 26 L1200 120 L0 120 Z"
          fill="#F4EDE4"
          fillOpacity="0.92"
        />
      </svg>
      {/* Foreground warm kraft torn edge */}
      <svg
        viewBox="0 0 1200 90"
        preserveAspectRatio="none"
        fill="none"
        className="-mt-12 block h-14 w-full sm:-mt-16 sm:h-20"
      >
        <path
          d="M0 24 L42 38 L104 22 L176 46 L256 32 L336 56 L422 40 L512 58 L602 42 L688 54 L778 36 L866 50 L954 30 L1044 46 L1124 28 L1200 40 L1200 90 L0 90 Z"
          fill="#DFCCB9"
          fillOpacity="0.88"
        />
      </svg>
    </div>
  );
}

export function StampBadge({
  dateLabel,
  className = "",
}: {
  dateLabel: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex flex-col items-center justify-center rounded-xs border-2 border-dashed border-cocoa/55 bg-blush/90 px-4 py-3 text-center text-ink shadow-[0_4px_12px_rgba(62,53,47,0.08)] ${className}`}
    >
      <div className="mb-1 flex items-center gap-1.5 text-cocoa">
        <DoodleHeart className="h-3.5 w-3.5" />
        <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          Est.
        </span>
      </div>
      <span className="font-display text-lg font-semibold tracking-wide">
        {dateLabel}
      </span>
      <span className="mt-1 border-t border-cocoa/35 pt-1 font-handwriting text-base leading-none text-taupe-deep">
        kept with care
      </span>
    </div>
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
