"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SoundtrackConfig } from "@/types/memory";
import { WashiTape } from "@/components/icons/ScrapbookDecorations";

interface BackgroundAudioProps {
  soundtrack: SoundtrackConfig | null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function VinylDisc({
  isPlaying,
  sizeClass = "h-12 w-12",
}: {
  isPlaying: boolean;
  sizeClass?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`${sizeClass} shrink-0 drop-shadow-[0_3px_8px_rgba(59,47,40,0.2)] ${
        isPlaying ? "animate-vinyl-spin" : ""
      }`}
    >
      <circle cx="24" cy="24" r="22" fill="#3B2F28" />
      <circle cx="24" cy="24" r="18.5" stroke="#5C4435" strokeWidth="1" />
      <circle cx="24" cy="24" r="15" stroke="#6E5847" strokeWidth="0.9" strokeOpacity="0.8" />
      <circle cx="24" cy="24" r="11.5" stroke="#5C4435" strokeWidth="0.9" />
      <path
        d="M12 14 A15 15 0 0 1 26 9"
        stroke="#F7F1E3"
        strokeOpacity="0.34"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="8.2" fill="#E7DEC8" />
      <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function BackgroundAudio({ soundtrack }: BackgroundAudioProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const userPausedRef = useRef(false);
  const bumperDoneRef = useRef(false);
  const isPrimingRef = useRef(false);
  const fadeRafRef = useRef<number | null>(null);
  const isFadingRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  const src = soundtrack?.type === "local" ? soundtrack.src : null;

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
    isFadingRef.current = false;
  }, []);

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      fromVol: number,
      toVol: number,
      durationMs: number,
      onComplete?: () => void
    ) => {
      cancelFade();
      isFadingRef.current = true;
      const clampedFrom = Math.min(1, Math.max(0, fromVol));
      const clampedTo = Math.min(1, Math.max(0, toVol));
      audio.volume = clampedFrom;
      const startTime = performance.now();

      function step(now: number) {
        const t = Math.min(1, Math.max(0, (now - startTime) / durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = clampedFrom + (clampedTo - clampedFrom) * eased;
        if (t < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          isFadingRef.current = false;
          onComplete?.();
        }
      }

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    if (!src) return;
    const audio = audioRef.current;
    if (!audio) return;

    function detachUnlockListeners() {
      window.removeEventListener("pointerdown", tryStartOnGesture);
      window.removeEventListener("keydown", tryStartOnGesture);
    }

    function primeAudioSilently() {
      if (userPausedRef.current || isPrimingRef.current || !audio) return;
      isPrimingRef.current = true;
      audio.muted = true;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
          isPrimingRef.current = false;
        })
        .catch(() => {
          audio.muted = false;
          isPrimingRef.current = false;
        });
    }

    function attemptPlay() {
      if (userPausedRef.current || !audio) return;
      isPrimingRef.current = false;
      audio.muted = false;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(!audio.paused);
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
          fadeVolume(audio, 0, 1, 1200);
          detachUnlockListeners();
        })
        .catch(() => {
          // Browser blocked autoplay; wait for the first user gesture to unlock playback.
        });
    }

    function handleBumperDone() {
      bumperDoneRef.current = true;
      attemptPlay();
    }

    function tryStartOnGesture(event: Event) {
      if (userPausedRef.current) {
        detachUnlockListeners();
        return;
      }
      if (
        event.target instanceof Node &&
        containerRef.current?.contains(event.target)
      ) {
        return;
      }
      if (!bumperDoneRef.current) {
        primeAudioSilently();
        return;
      }
      attemptPlay();
    }

    bumperDoneRef.current =
      document.documentElement.dataset.bumperDone === "true";

    window.addEventListener("pointerdown", tryStartOnGesture);
    window.addEventListener("keydown", tryStartOnGesture);
    window.addEventListener("memories:bumper-done", handleBumperDone);

    if (bumperDoneRef.current) {
      attemptPlay();
    }

    return () => {
      window.removeEventListener("memories:bumper-done", handleBumperDone);
      detachUnlockListeners();
      cancelFade();
    };
  }, [src, cancelFade, fadeVolume]);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!src || soundtrack?.type !== "local") return null;

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio.volume = 0;
      try {
        await audio.play();
        setHasError(false);
        fadeVolume(audio, 0, 1, 1200);
      } catch {
        setIsPlaying(false);
        setHasError(true);
      }
      return;
    }

    userPausedRef.current = true;
    fadeVolume(audio, audio.volume, 0, 550, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }

  function handleSeek(value: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
  }

  function syncFromAudioElement() {
    const audio = audioRef.current;
    if (!audio) return;
    setIsPlaying(!audio.paused);
    setCurrentTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  }

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-6"
    >
      <audio
        ref={audioRef}
        src={src}
        loop={isLooping}
        preload="auto"
        onLoadedMetadata={(event) => {
          const el = event.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
          setIsPlaying(!el.paused);
          setHasError(false);
        }}
        onDurationChange={(event) => {
          const nextDuration = event.currentTarget.duration;
          if (Number.isFinite(nextDuration) && nextDuration > 0) {
            setDuration(nextDuration);
          }
        }}
        onTimeUpdate={(event) => {
          if (isPrimingRef.current) return;
          const el = event.currentTarget;
          setCurrentTime(el.currentTime);
          if (!el.paused) setIsPlaying(true);
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            if (isLooping && el.duration > 6 && !isFadingRef.current) {
              const remaining = el.duration - el.currentTime;
              if (remaining <= 2.2) {
                el.volume = Math.max(0.02, Math.min(1, remaining / 2.2));
              } else if (el.currentTime < 1.6) {
                el.volume = Math.max(0.02, Math.min(1, el.currentTime / 1.6));
              } else if (el.volume < 0.99) {
                el.volume = 1;
              }
            }
          }
        }}
        onPlay={() => {
          if (!isPrimingRef.current) setIsPlaying(true);
        }}
        onPlaying={() => {
          if (!isPrimingRef.current) setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      {isOpen ? (
        <section
          id="music-popup"
          aria-label="Kontrol musik latar"
          className="animate-modal-card relative w-[calc(100vw-2rem)] max-w-[18.5rem] rounded-xs bg-paper px-5 pt-7 pb-5 text-left shadow-[0_18px_40px_rgba(59,47,40,0.20),0_4px_12px_rgba(59,47,40,0.10)] ring-1 ring-rule"
        >
          <span className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-1">
            <WashiTape variant="kraft" className="h-6 w-20" />
          </span>

          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-3">
              <VinylDisc isPlaying={isPlaying} sizeClass="h-12 w-12" />
              <div className="min-w-0">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.08em] text-muted">
                  {isPlaying ? "Sedang diputar" : "Musik berhenti"}
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-semibold text-ink">
                  {soundtrack.title}
                </p>
                <p className="truncate text-xs text-muted">
                  {soundtrack.artist}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Tutup popup musik"
              className="-mt-1 -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xs text-sm font-semibold text-muted transition-colors hover:bg-manila/60 hover:text-ink"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
                className="h-4 w-4"
              >
                <path
                  d="M5 5 L15 15 M15 5 L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="mt-4">
            <label htmlFor="popup-audio-progress" className="sr-only">
              Posisi lagu
            </label>
            <input
              id="popup-audio-progress"
              type="range"
              min={0}
              max={duration > 0 ? duration : 0}
              step={0.1}
              value={Math.min(currentTime, duration > 0 ? duration : 0)}
              disabled={duration <= 0 || hasError}
              onChange={(event) => handleSeek(Number(event.target.value))}
              className="h-8 w-full accent-caramel disabled:cursor-not-allowed"
            />
            <div className="flex items-center justify-between text-xs tabular-nums text-muted">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlayback}
              aria-pressed={isPlaying}
              className="inline-flex min-h-11 min-w-11 flex-1 items-center justify-center rounded-xs bg-caramel px-4 text-sm font-semibold text-paper transition-colors hover:bg-ink"
            >
              {isPlaying ? "Stop" : "Putar"}
            </button>
            <button
              type="button"
              onClick={() => setIsLooping((prev) => !prev)}
              aria-pressed={isLooping}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs px-3.5 text-sm font-semibold transition-colors ${
                isLooping
                  ? "bg-manila text-ink ring-1 ring-caramel/40"
                  : "border border-rule bg-paper text-muted hover:bg-memo"
              }`}
            >
              {isLooping ? "Ulangi: Ya" : "Ulangi: No"}
            </button>
          </div>

          {hasError ? (
            <p className="mt-3 text-xs text-ink" role="alert">
              Lagu belum bisa diputar saat ini.
            </p>
          ) : null}
        </section>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          syncFromAudioElement();
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-controls="music-popup"
        aria-label={
          isOpen
            ? "Tutup popup kontrol musik"
            : "Buka popup kontrol musik latar"
        }
        className="inline-flex min-h-12 min-w-12 items-center gap-2.5 rounded-xs border border-rule bg-memo/95 px-3.5 text-sm font-medium text-ink shadow-[0_10px_24px_rgba(59,47,40,0.16)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-paper active:translate-y-0"
      >
        <VinylDisc isPlaying={isPlaying} sizeClass="h-6 w-6" />
        <span className="hidden sm:inline">
          {isPlaying ? "Diputar" : "Musik"}
        </span>
        {isPlaying ? (
          <span aria-hidden="true" className="flex h-3.5 items-end gap-0.5">
            <span className="animate-audio-bar h-full w-0.5 rounded-xs bg-caramel" />
            <span
              style={{ animationDelay: "160ms" }}
              className="animate-audio-bar h-full w-0.5 rounded-xs bg-caramel"
            />
            <span
              style={{ animationDelay: "320ms" }}
              className="animate-audio-bar h-full w-0.5 rounded-xs bg-caramel"
            />
          </span>
        ) : null}
      </button>
    </div>
  );
}
