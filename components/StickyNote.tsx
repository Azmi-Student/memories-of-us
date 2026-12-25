import {
  DoodleHeart,
  PaperClip,
  WashiTape,
} from "@/components/icons/ScrapbookDecorations";

interface StickyNoteProps {
  id?: string;
  title: string;
  items: string[];
  className?: string;
}

export function StickyNote({
  id,
  title,
  items,
  className = "",
}: StickyNoteProps) {
  return (
    <div
      id={id}
      className={`relative mx-auto w-full max-w-[16.5rem] scroll-mt-20 -rotate-2 drop-shadow-[0_10px_18px_rgba(62,53,47,0.13)] transition-[transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 hover:drop-shadow-[0_14px_24px_rgba(62,53,47,0.17)] sm:max-w-[14.5rem] sm:scroll-mt-24 ${className}`}
    >
      {/* Keep tape and clip outside the clip-path container so they are not cropped. */}
      <span className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 rotate-2">
        <WashiTape variant="plain" className="h-6 w-20" />
      </span>
      <span className="pointer-events-none absolute -top-5 -left-2.5 z-20 -rotate-12">
        <PaperClip className="h-12 w-6" />
      </span>

      <div className="torn-sticky-note px-6 pt-8 pb-7">
        <h2 className="font-handwriting text-[1.9rem] leading-[1.05] text-ink">
          {title}
        </h2>

        <ul className="mt-4 space-y-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 font-handwriting text-[1.45rem] leading-tight text-ink transition-transform duration-200 ease-out hover:translate-x-1"
            >
              <DoodleHeart className="h-3.5 w-3.5 text-ink" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[0.72rem] leading-snug text-taupe-deep">
          Hal kecil yang selalu diingat.
        </p>
      </div>
    </div>
  );
}
