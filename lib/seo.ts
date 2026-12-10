import type { Metadata } from "next";
import type { Language } from "@/lib/unified-data";

export const SITE_URL = "https://www.vdentaleg.com";
export const SITE_NAME = "V Dental Clinics";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/uploads/1763865294394-v-dental-clinic.jpg`;
export const LOGO_URL = `${SITE_URL}/uploads/1763865288689-v-dental-clinic.jpg`;

/**
 * Absolute URL of a page in a language. English lives on the plain path and Arabic on `?lang=ar`.
 * `path` must already be percent-encoded.
 */
export function localizedUrl(path: string, lang: Language) {
  const url = new URL(path, SITE_URL);
  url.searchParams.delete("lang");
  if (lang === "ar") url.searchParams.set("lang", "ar");
  // The English homepage is written without the trailing slash ("https://www.vdentaleg.com"), the
  // form Next.js uses for the canonical tag, so the sitemap, hreflang and schema match it exactly.
  if (url.pathname === "/" && !url.search && !url.hash) return SITE_URL;
  return url.toString();
}

export function languageAlternates(path: string) {
  return {
    en: localizedUrl(path, "en"),
    ar: localizedUrl(path, "ar"),
    "x-default": localizedUrl(path, "ar"),
  };
}

type PageMetadataInput = {
  path: string;
  lang: Language;
  title: string;
  description: string;
  image?: string | null;
  article?: { publishedTime?: string; modifiedTime?: string };
};

export function buildPageMetadata({ path, lang, title, description, image, article }: PageMetadataInput): Metadata {
  const url = localizedUrl(path, lang);
  const images = [image || DEFAULT_OG_IMAGE];
  const shared = {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: lang === "ar" ? "ar_EG" : "en_US",
    alternateLocale: lang === "ar" ? "en_US" : "ar_EG",
    images,
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: article ? { ...shared, type: "article", ...article } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function stripHtml(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Cuts at a word boundary so the text fits search-result snippets. */
export function truncateText(value: string, max: number) {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

type PageCopy = Record<Language, { title: string; description: string }>;

export const PAGE_SEO: Record<"home" | "about" | "beforeAfter" | "blogs" | "services", PageCopy> = {
  home: {
    en: {
      title: "V Dental Clinics – Dentist in New Cairo & Nasr City",
      description:
        "Dental implants, veneers, whitening, orthodontics and kids' dentistry at V Dental Clinics in New Cairo and Nasr City. Book on WhatsApp or call us today.",
    },
    ar: {
      title: "في دنتال كلينكس – دكتور أسنان في التجمع الخامس ومدينة نصر",
      description:
        "زراعة الأسنان، الفينير، تبييض الأسنان، التقويم وأسنان الأطفال في عيادات في دنتال بالتجمع الخامس ومدينة نصر. احجز موعدك عبر واتساب أو اتصل بنا.",
    },
  },
  about: {
    en: {
      title: "About V Dental Clinics – Our Dentists & Story",
      description:
        "Meet the specialist dentists behind V Dental Clinics in New Cairo and Nasr City, and see how we combine digital dentistry with gentle, personal care.",
    },
    ar: {
      title: "عن في دنتال كلينكس – أطباؤنا وقصتنا",
      description:
        "تعرّف على أطباء الأسنان المتخصصين في عيادات في دنتال بالتجمع الخامس ومدينة نصر، وكيف نجمع بين طب الأسنان الرقمي والرعاية الشخصية.",
    },
  },
  beforeAfter: {
    en: {
      title: "Before & After Smile Results – V Dental Clinics",
      description:
        "Real before and after photos of implants, veneers, whitening and smile makeovers by the dentists at V Dental Clinics in New Cairo and Nasr City.",
    },
    ar: {
      title: "نتائج قبل وبعد – في دنتال كلينكس",
      description:
        "صور حقيقية قبل وبعد لزراعة الأسنان والفينير والتبييض وتجميل الابتسامة من أطباء عيادات في دنتال في التجمع الخامس ومدينة نصر.",
    },
  },
  blogs: {
    en: {
      title: "Dental Tips & Guides – V Dental Clinics Blog",
      description:
        "Guides on dental implants, All-on-4, teeth whitening, kids' dentistry and choosing a dentist in Cairo, written by the V Dental Clinics team.",
    },
    ar: {
      title: "نصائح وأدلة طب الأسنان – مدونة في دنتال كلينكس",
      description:
        "أدلة من أطبائنا عن زراعة الأسنان وAll-on-4 وتبييض الأسنان وأسنان الأطفال وكيف تختار طبيب الأسنان المناسب في القاهرة.",
    },
  },  services: {
    en: {
      title: "Dental Services in New Cairo & Nasr City – V Dental",
      description:
        "Implants, All-on-4, veneers, whitening, orthodontics, kids' dentistry, root canals, cleaning and crowns at V Dental Clinics, New Cairo & Nasr City.",
    },
    ar: {
      title: "خدمات طب الأسنان في التجمع الخامس ومدينة نصر – V Dental",
      description:
        "زراعة الأسنان و All-on-4 والفينير والتبييض والتقويم وأسنان الأطفال وحشو العصب والتنظيف والتركيبات في V Dental Clinics بالتجمع الخامس ومدينة نصر.",
    },
  },
};

/** Homepage H1: brand plus location keywords. The CMS slogan is shown under it. */
export const HOME_H1: Record<Language, string> = {
  en: "V Dental Clinics – Dental Clinic in New Cairo & Nasr City",
  ar: "في دنتال كلينكس – عيادة أسنان في التجمع الخامس ومدينة نصر",
};
