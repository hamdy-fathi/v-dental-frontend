"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { GalleryCategory } from "@/lib/gallery";
import type { OptimizedImage } from "@/lib/images";

export type GridPhoto = {
  caption: string;
  category: string | null;
  categoryLabel: string | null;
  branch: string | null;
  /** Resized copy for the grid / phone row. */
  tile: OptimizedImage;
  /** Larger copy for the full-screen viewer. */
  full: OptimizedImage;
};

type GalleryUi = {
  all: string;
  filterLabel: string;
  open: string;
  more: string;
  close: string;
  previous: string;
  next: string;
  photoOf: string;
  swipeHint: string;
};

type GalleryGridProps = {
  heading: ReactNode;
  photos: GridPhoto[];
  categories: GalleryCategory[];
  ui: GalleryUi;
  rtl: boolean;
};

/** Desktop mosaic (4 columns): [columns, rows] per tile, so each photo count fills a tidy block. */
const MOSAIC: Record<number, Array<[number, number]>> = {
  1: [[4, 2]],
  2: [[2, 2], [2, 2]],
  3: [[2, 2], [1, 2], [1, 2]],
  4: [[2, 2], [1, 2], [1, 1], [1, 1]],
  5: [[2, 2], [1, 1], [1, 1], [1, 1], [1, 1]],
  6: [[2, 2], [1, 2], [1, 1], [1, 1], [2, 1], [2, 1]],
  7: [[2, 2], [1, 2], [1, 1], [1, 1], [2, 1], [1, 1], [1, 1]],
};
/** At most this many tiles on desktop; the last one then shows "+N" and opens the viewer. */
const MOSAIC_MAX = 7;

const NO_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

function label(photo: GridPhoto) {
  return photo.branch ? `${photo.caption} · ${photo.branch}` : photo.caption;
}

export default function GalleryGrid({ heading, photos, categories, ui, rtl }: GalleryGridProps) {
  // null shows every photo ("All").
  const [filter, setFilter] = useState<string | null>(null);
  const [viewing, setViewing] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const list = filter === null ? photos : photos.filter((photo) => photo.category === filter);
  const shown = list.slice(0, MOSAIC_MAX);
  const extra = list.length - shown.length;
  const layout = MOSAIC[shown.length] ?? [];
  const chips: Array<{ id: string | null; label: string }> =
    categories.length > 1 ? [{ id: null, label: ui.all }, ...categories] : [];

  const pick = (id: string | null) => {
    setFilter(id);
    rowRef.current?.scrollTo({ left: 0 });
  };

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        {heading}
        {chips.length > 0 && (
          <div
            role="group"
            aria-label={ui.filterLabel}
            className={`-mx-3 flex flex-none gap-2 overflow-x-auto px-3 md:mx-0 md:flex-wrap md:px-0 ${NO_SCROLLBAR}`}
          >
            {chips.map((chip) => {
              const on = chip.id === filter;
              return (
                <button
                  key={chip.id ?? "all"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(chip.id)}
                  className={`h-10 flex-none cursor-pointer whitespace-nowrap rounded-full [font-family:inherit] border border-solid px-4 text-sm font-semibold transition-colors ${
                    on
                      ? "border-[#2F3C2B] bg-[#2F3C2B] text-white"
                      : "border-[#D9DDD2] bg-white text-[#2F3C2B] hover:border-[#5f724f]"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Phones: one swipeable row, so the section stays about one screen tall. */}
      <div className="md:hidden">
        <div
          ref={rowRef}
          className={`-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto px-3 ${NO_SCROLLBAR}`}
        >
          {list.map((photo, index) => (
            <button
              key={`${photo.tile.src}-${index}`}
              type="button"
              onClick={() => setViewing(index)}
              aria-label={`${ui.open}: ${label(photo)}`}
              className="relative aspect-[4/5] w-[78%] max-w-[320px] flex-none snap-start overflow-hidden rounded-3xl border-0 bg-[#E8EFE1] p-0 [font-family:inherit]"
            >
              <img
                {...photo.tile}
                alt={photo.caption}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <Caption photo={photo} />
            </button>
          ))}
        </div>
        {list.length > 1 && (
          <p className="mb-0 mt-3 flex items-center justify-center gap-1.5 text-xs text-[#6C7A65]">
            {ui.swipeHint}
            {rtl ? <ChevronLeft aria-hidden className="h-3.5 w-3.5" /> : <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
          </p>
        )}
      </div>

      {/* Tablets and up: mosaic. */}
      <div className="hidden auto-rows-[170px] grid-cols-4 gap-4 [grid-auto-flow:dense] md:grid lg:auto-rows-[200px] xl:auto-rows-[220px]">
        {shown.map((photo, index) => {
          const [cols, rows] = layout[index] ?? [1, 1];
          const more = extra > 0 && index === shown.length - 1;
          return (
            <button
              key={`${photo.tile.src}-${index}`}
              type="button"
              onClick={() => setViewing(index)}
              aria-label={`${ui.open}: ${label(photo)}${more ? ` (+${extra} ${ui.more})` : ""}`}
              className="group relative cursor-zoom-in overflow-hidden rounded-3xl border-0 bg-[#E8EFE1] p-0 [font-family:inherit]"
              style={{ gridColumn: `span ${cols}`, gridRow: `span ${rows}` }}
            >
              <img
                {...photo.tile}
                alt={photo.caption}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              {more ? (
                <span className="absolute inset-0 flex items-center justify-center bg-[#2F3C2B]/70 text-3xl font-semibold text-white">
                  +{extra}
                </span>
              ) : (
                <>
                  <Caption photo={photo} />
                  <span
                    aria-hidden
                    className="absolute end-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2F3C2B] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="h-4 w-4" strokeWidth={2} />
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {viewing !== null && list[viewing] && (
        <Lightbox
          photos={list}
          index={viewing}
          onSelect={setViewing}
          onClose={() => setViewing(null)}
          ui={ui}
          rtl={rtl}
        />
      )}
    </>
  );
}

function Caption({ photo }: { photo: GridPhoto }) {
  return (
    <span className="pointer-events-none absolute bottom-3.5 start-3.5 max-w-[calc(100%-28px)] truncate rounded-full bg-[#2F3C2B]/85 px-3.5 py-1.5 text-[13px] font-medium leading-5 text-white">
      {label(photo)}
    </span>
  );
}

type LightboxProps = {
  photos: GridPhoto[];
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
  ui: GalleryUi;
  rtl: boolean;
};

/** Full-screen viewer: arrows, keyboard (Esc, ←/→), swipe on phones, thumbnails on larger screens. */
function Lightbox({ photos, index, onSelect, onClose, ui, rtl }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const total = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (step: number) => onSelect((index + step + total) % total),
    [index, onSelect, total],
  );

  // Lock page scroll, move focus into the viewer, and give it back to the photo on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      root.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (event.key === "ArrowLeft") go(rtl ? 1 : -1);
      else if (event.key === "Tab" && dialogRef.current) {
        // Keep keyboard focus inside the viewer.
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose, rtl]);

  const details = [photo.categoryLabel, photo.branch].filter(Boolean).join(" · ");
  const counter = ui.photoOf.replace("{n}", String(index + 1)).replace("{total}", String(total));
  const PreviousIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const roundButton =
    "flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      dir={rtl ? "rtl" : "ltr"}
      className="fixed inset-0 z-[2000] flex flex-col bg-[#161C14] text-white"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        const end = event.changedTouches[0]?.clientX;
        if (start === null || end === undefined || total < 2) return;
        const distance = end - start;
        // Swiping towards the reading direction's start shows the next photo.
        if (Math.abs(distance) > 50) go(distance < 0 !== rtl ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
        <p className="m-0 text-sm text-white/75" aria-live="polite">
          {counter}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={ui.close} className={roundButton}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <img
          key={photo.full.src}
          {...photo.full}
          alt={photo.caption}
          className="max-h-[calc(100dvh-180px)] max-w-full rounded-2xl object-contain md:max-h-[calc(100dvh-260px)]"
        />
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={ui.previous}
              className={`${roundButton} absolute start-2 top-1/2 -translate-y-1/2 md:start-8`}
            >
              <PreviousIcon className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={ui.next}
              className={`${roundButton} absolute end-2 top-1/2 -translate-y-1/2 md:end-8`}
            >
              <NextIcon className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="px-4 pb-6 pt-4 text-center md:px-8">
        <p className="m-0 text-base font-medium">{photo.caption}</p>
        {details && <p className="m-0 mt-1 text-sm text-white/65">{details}</p>}
        {total > 1 && (
          <div className={`mt-4 hidden justify-center gap-2 overflow-x-auto md:flex ${NO_SCROLLBAR}`}>
            {photos.map((thumb, thumbIndex) => (
              <button
                key={`${thumb.tile.src}-${thumbIndex}`}
                type="button"
                onClick={() => onSelect(thumbIndex)}
                aria-label={`${ui.open}: ${label(thumb)}`}
                aria-current={thumbIndex === index ? "true" : undefined}
                className={`relative h-12 w-16 flex-none cursor-pointer overflow-hidden rounded-lg border-0 p-0 transition-opacity ${
                  thumbIndex === index ? "opacity-100 ring-2 ring-white" : "opacity-50 hover:opacity-90"
                }`}
              >
                <img {...thumb.tile} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
