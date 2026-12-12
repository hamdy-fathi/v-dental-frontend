import type { Language } from "@/lib/unified-data";

/** Posts per page on the blog list and the blog category pages. */
export const BLOG_PAGE_SIZE = 6;

/** `?page=N` → N. A missing or malformed value means the first page. */
export function parsePageParam(value?: string | string[]): number {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d+$/.test(raw)) return 1;
  return Math.max(1, Number.parseInt(raw, 10));
}

/** URL path of page N. The first page has no `?page`, so it keeps its existing URL. */
export function pagedPath(basePath: string, page: number) {
  return page > 1 ? `${basePath}?page=${page}` : basePath;
}

export function pageCount(total: number, size = BLOG_PAGE_SIZE) {
  return Math.max(1, Math.ceil(total / size));
}

export function pageSlice<T>(items: T[], page: number, size = BLOG_PAGE_SIZE) {
  return items.slice((page - 1) * size, page * size);
}

/** Adds "– Page N" to the title of pages after the first, so each page has its own title. */
export function pagedTitle(title: string, page: number, lang: Language) {
  if (page <= 1) return title;
  return `${title} – ${lang === "ar" ? `صفحة ${page}` : `Page ${page}`}`;
}
