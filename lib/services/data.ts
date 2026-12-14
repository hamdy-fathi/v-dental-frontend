import type { Language } from "@/lib/unified-data";
import { DEFAULT_SERVICES } from "./defaults";
import type { ServiceRecord, ServiceText } from "./types";

const API_BASE = "https://www.vdentaleg.com/api/v1";

const LANGUAGES: Language[] = ["en", "ar"];

const asText = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const asList = (value: unknown) =>
  Array.isArray(value) ? value.map(asText).filter(Boolean) : [];

function asServiceText(value: unknown): ServiceText {
  const text = (value ?? {}) as Record<string, unknown>;
  const pairs = <K extends string>(list: unknown, a: K, b: K) =>
    (Array.isArray(list) ? list : [])
      .map((item) => ({
        [a]: asText(item?.[a]),
        [b]: asText(item?.[b]),
      }))
      .filter((item) => item[a] || item[b]) as Array<Record<K, string>>;
  return {
    name: asText(text.name),
    summary: asText(text.summary),
    short: asText(text.short),
    book: asText(text.book),
    description: asText(text.description),
    good_for: asList(text.good_for),
    h1: asText(text.h1),
    lead: asText(text.lead),
    steps: pairs(text.steps, "title", "text"),
    // A question without an answer (or the reverse) is left out: it would break the FAQ schema.
    faqs: pairs(text.faqs, "question", "answer").filter(
      (faq) => faq.question && faq.answer,
    ),
    seo_title: asText(text.seo_title),
    seo_description: asText(text.seo_description),
  };
}

function asService(value: unknown): ServiceRecord | null {
  const item = (value ?? {}) as Record<string, unknown>;
  const slug = asText(item.slug);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const content = (item.content ?? {}) as Record<string, unknown>;
  const service: ServiceRecord = {
    slug,
    image: asText(item.image) || null,
    content: {
      en: asServiceText(content.en),
      ar: asServiceText(content.ar),
    },
    doctor_keywords: asList(item.doctor_keywords),
    case_keywords: asList(item.case_keywords),
    blog_slugs: asList(item.blog_slugs),
  };
  return LANGUAGES.some((language) => service.content[language].name)
    ? service
    : null;
}

/**
 * The visible treatments, in order (admin → Services). When the CMS can't be reached, or before the
 * backend has the services endpoint, the built-in list is used so the service pages never go blank.
 */
export async function fetchServices(): Promise<ServiceRecord[]> {
  try {
    const response = await fetch(`${API_BASE}/clinic-services/active`, {
      next: { revalidate: 10 },
    });
    if (!response.ok) return DEFAULT_SERVICES;
    const list = (await response.json())?.data;
    if (!Array.isArray(list)) return DEFAULT_SERVICES;
    const seen = new Set<string>();
    return list.map(asService).filter((service): service is ServiceRecord => {
      if (!service || seen.has(service.slug)) return false;
      seen.add(service.slug);
      return true;
    });
  } catch {
    return DEFAULT_SERVICES;
  }
}
