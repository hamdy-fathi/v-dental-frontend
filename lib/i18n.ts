import type { Language } from "@/lib/unified-data";

/** Request header set by proxy.ts so the root layout knows the page language. */
export const LANGUAGE_HEADER = "x-site-lang";

export function normalizeLanguage(value?: string | null): Language {
  return value === "ar" ? "ar" : "en";
}

export function languageIdFor(lang: Language) {
  return lang === "ar" ? 2 : 1;
}

/**
 * Internal link for a language. English is the default and its canonical URLs carry no
 * `lang` param, so only Arabic links get `?lang=ar`.
 */
export function withLanguage(href: string, lang: Language) {
  if (lang !== "ar" || !href.startsWith("/")) return href;
  // Keep a #fragment after the query: /services#implants -> /services?lang=ar#implants
  const hashIndex = href.indexOf("#");
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}lang=ar${hash}`;
}
