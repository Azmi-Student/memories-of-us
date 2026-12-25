import Image from "next/image";
import type { PolaroidDecoration, PolaroidRotation } from "@/types/memory";
import {
  DoodleHeart,
  PushPin,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

const ROTATION_CLASSES: Record<PolaroidRotation, string> = {
  "-rotate-3": "-rotate-3",
  "-rotate-2": "-rotate-2",
  "-rotate-1": "-rotate-1",
  "rotate-0": "rotate-0",
  "rotate-1": "rotate-1",
  "rotate-2": "rotate-2",
  "rotate-3": "rotate-3",
};

interface PolaroidCardProps {
  imageUrl: string;
  alt: string;
  caption: string;
  showHeart?: boolean;
  dateLabel?: string;
  location?: string;
  rotation?: PolaroidRotation;
  decoration?: PolaroidDecoration;
  sizes: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  hoverLift?: boolean;
  compact?: boolean;
  className?: string;
  onSelect?: () => void;
  ariaLabel?: string;
}

function renderDecoration(decoration?: PolaroidDecoration, compact = false) {
  if (!decoration) return null;
  if (decoration === "push-pin") {
    return (
      <span className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-105 sm:-top-3.5">
        <PushPin className={compact ? "h-6 w-6 sm:h-8 sm:w-8" : ""} />
      </span>
    );
  }
  return (
    <span className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 -rotate-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:-rotate-2 sm:-top-3.5">
      <WashiTape
        variant={decoration === "washi-plaid" ? "plaid" : "plain"}
        className={compact ? "h-5 w-16 sm:h-7 sm:w-24" : ""}
      />
    </span>
  );
}

export function PolaroidCard({
  imageUrl,
  alt,
  caption,
  showHeart = false,
  dateLabel,
  location,
  rotation = "rotate-0",
  decoration,
  sizes,
  preload = false,
  fetchPriority,
  hoverLift = false,
  compact = false,
  className = "",
  onSelect,
  ariaLabel,
}: PolaroidCardProps) {
  const rotationClass = ROTATION_CLASSES[rotation];
  const padClass = compact ? "p-2 pb-3 sm:p-3 sm:pb-5" : "p-3 pb-5";
  const captionSizeClass = compact ? "text-lg sm:text-2xl" : "text-2xl";
  const frameClass = `relative flex w-full flex-col bg-paper ${padClass} shadow-[0_12px_28px_rgba(62,53,47,0.14)] ${rotationClass} ${className}`;

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-label={ariaLabel ?? `Buka cerita ${caption}`}
        className={`${frameClass} group min-h-11 text-left transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-30 hover:-translate-y-2 hover:scale-[1.02] hover:rotate-0 hover:shadow-[0_20px_38px_rgba(62,53,47,0.19),0_4px_10px_rgba(62,53,47,0.10)] focus-visible:z-30 active:translate-y-0 active:scale-[0.98] active:rotate-0 active:shadow-[0_14px_28px_rgba(62,53,47,0.16)]`}
      >
        {renderDecoration(decoration, compact)}
        <span className="relative block aspect-[4/5] w-full overflow-hidden bg-blush/50">
          <Image
            src={imageUrl}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            fetchPriority={fetchPriority}
            className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />
          <span
            aria-hidden="true"
            className="polaroid-sheen pointer-events-none absolute inset-0"
          />
        </span>
        <span className="mt-3 flex flex-col gap-1 px-1">
          <span
            className={`inline-flex items-center gap-1.5 font-handwriting ${captionSizeClass} leading-tight text-ink`}
          >
            <span>{caption}</span>
            {showHeart ? (
              <DoodleHeart className="h-4 w-4 text-ink/80" />
            ) : null}
          </span>
          {(dateLabel || location) && (
            <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs text-taupe">
              {dateLabel ? <span>{dateLabel}</span> : null}
              {location ? <span className="truncate">{location}</span> : null}
            </span>
          )}
        </span>
      </button>
    );
  }

  return (
    <figure
      className={`${frameClass} ${
        hoverLift
          ? "group transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-30 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_18px_36px_rgba(62,53,47,0.18)]"
          : ""
      }`}
    >
      {renderDecoration(decoration, compact)}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush/50">
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={fetchPriority}
          className="object-cover"
        />
        {hoverLift ? (
          <span
            aria-hidden="true"
            className="polaroid-sheen pointer-events-none absolute inset-0"
          />
        ) : null}
      </div>
      <figcaption
        className={`flex flex-col gap-1 px-0.5 text-center sm:px-1 ${
          compact ? "mt-2 sm:mt-3" : "mt-3"
        }`}
      >
        <span
          className={`inline-flex items-center justify-center gap-1 font-handwriting ${captionSizeClass} leading-tight text-ink sm:gap-1.5`}
        >
          <span>{caption}</span>
          {showHeart ? (
            <DoodleHeart
              className={
                compact ? "h-3.5 w-3.5 text-ink/80 sm:h-4 sm:w-4" : "h-4 w-4 text-ink/80"
              }
            />
          ) : null}
        </span>
        {(dateLabel || location) && (
          <span className="flex flex-wrap items-center justify-center gap-x-2 text-xs text-taupe">
            {dateLabel ? <span>{dateLabel}</span> : null}
            {location ? <span>{location}</span> : null}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
