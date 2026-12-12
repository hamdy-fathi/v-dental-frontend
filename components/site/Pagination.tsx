import Link from "next/link";
import { ArrowIcon } from "@/components/site/blocks";
import { withLanguage } from "@/lib/i18n";
import { pagedPath } from "@/lib/pagination";
import type { Language } from "@/lib/unified-data";

const LABELS: Record<
  Language,
  {
    nav: string;
    previous: string;
    next: string;
    page: (page: number) => string;
  }
> = {
  en: {
    nav: "Blog pages",
    previous: "Previous",
    next: "Next",
    page: (page) => `Page ${page}`,
  },
  ar: {
    nav: "صفحات المدونة",
    previous: "السابق",
    next: "التالي",
    page: (page) => `صفحة ${page}`,
  },
};

/** First, last and the pages around the current one: 1 … 4 5 6 … 12. A gap of one page shows that page. */
function pageItems(page: number, total: number): Array<number | "gap"> {
  const pages = [...new Set([1, page - 1, page, page + 1, total])]
    .filter((item) => item >= 1 && item <= total)
    .sort((a, b) => a - b);
  const items: Array<number | "gap"> = [];
  pages.forEach((item, index) => {
    const previous = pages[index - 1];
    if (previous !== undefined && item - previous === 2) items.push(item - 1);
    else if (previous !== undefined && item - previous > 2) items.push("gap");
    items.push(item);
  });
  return items;
}

const BASE =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-solid text-sm font-semibold transition-colors";
const IDLE = `${BASE} border-[#E5E7E0] bg-white text-[#2F3C2B] hover:border-[#5f724f] hover:text-[#5f724f]`;
const CURRENT = `${BASE} border-[#5f724f] bg-[#5f724f] text-white`;
const DISABLED = `${BASE} cursor-not-allowed border-[#EEEFEA] bg-white text-[#B9C0B3]`;

/** Page links under a post list. Renders nothing when everything fits on one page. */
export default function Pagination({
  basePath,
  page,
  totalPages,
  language,
  className = "mt-12",
}: {
  /** Path of the first page, e.g. "/blogs". */
  basePath: string;
  page: number;
  totalPages: number;
  language: Language;
  /** Spacing and placement; defaults to a top margin under the list. */
  className?: string;
}) {
  if (totalPages <= 1) return null;
  const ui = LABELS[language];
  const rtl = language === "ar";
  const href = (target: number) =>
    withLanguage(pagedPath(basePath, target), language);

  // Arrows follow the reading direction: "previous" points back, "next" points forward.
  const previousContent = (
    <>
      <ArrowIcon size={16} rtl={!rtl} />
      <span className="hidden sm:inline">{ui.previous}</span>
    </>
  );
  const nextContent = (
    <>
      <span className="hidden sm:inline">{ui.next}</span>
      <ArrowIcon size={16} rtl={rtl} />
    </>
  );

  return (
    <nav
      aria-label={ui.nav}
      className={`${className} flex flex-wrap items-center justify-center gap-2`}
    >
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          rel="prev"
          aria-label={ui.previous}
          className={`${IDLE} gap-2 px-4 sm:px-5`}
        >
          {previousContent}
        </Link>
      ) : (
        <span aria-hidden="true" className={`${DISABLED} gap-2 px-4 sm:px-5`}>
          {previousContent}
        </span>
      )}

      {pageItems(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span
            key={`gap-${index}`}
            aria-hidden="true"
            className="inline-flex h-11 min-w-8 items-center justify-center text-sm text-[#8A9882]"
          >
            …
          </span>
        ) : item === page ? (
          <span
            key={item}
            aria-current="page"
            aria-label={ui.page(item)}
            className={CURRENT}
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-label={ui.page(item)}
            className={IDLE}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          rel="next"
          aria-label={ui.next}
          className={`${IDLE} gap-2 px-4 sm:px-5`}
        >
          {nextContent}
        </Link>
      ) : (
        <span aria-hidden="true" className={`${DISABLED} gap-2 px-4 sm:px-5`}>
          {nextContent}
        </span>
      )}
    </nav>
  );
}
