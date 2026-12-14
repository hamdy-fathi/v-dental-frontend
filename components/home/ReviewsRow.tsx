"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ReviewsRowProps = {
  children: ReactNode;
  rtl: boolean;
  labels: { region: string; previous: string; next: string };
};

const NO_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const ARROW =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-solid border-white/30 bg-white/10 p-0 text-white transition-colors [font-family:inherit] hover:bg-white/20 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white/10";

/** Reviews in one swipeable row: 3 cards on desktop, 2 on tablets, 1 (with the next peeking) on phones. */
export default function ReviewsRow({ children, rtl, labels }: ReviewsRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    // In right-to-left pages scrollLeft runs from 0 down to negative numbers.
    const position = Math.abs(row.scrollLeft);
    setEdges({ start: position < 4, end: position + row.clientWidth >= row.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // Moves by one page: as many cards as fit on screen.
  const go = (direction: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const step = card.offsetWidth + gap;
    const perPage = Math.max(1, Math.floor((row.clientWidth + gap) / step));
    row.scrollBy({ left: direction * (rtl ? -1 : 1) * step * perPage, behavior: "smooth" });
  };

  const PreviousIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const scrollable = !(edges.start && edges.end);

  return (
    <div className="mt-10">
      <div
        ref={rowRef}
        role="region"
        aria-label={labels.region}
        tabIndex={0}
        className={`-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-4 overflow-x-auto px-3 outline-none md:mx-0 md:scroll-px-0 md:gap-6 md:px-0 ${NO_SCROLLBAR}`}
      >
        {Children.map(children, (child) => (
          <div className="flex w-[85%] flex-none snap-start md:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-3rem)/3)]">
            {child}
          </div>
        ))}
      </div>
      {scrollable && (
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            className={ARROW}
            onClick={() => go(-1)}
            disabled={edges.start}
            aria-label={labels.previous}
          >
            <PreviousIcon aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            className={ARROW}
            onClick={() => go(1)}
            disabled={edges.end}
            aria-label={labels.next}
          >
            <NextIcon aria-hidden className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
