import { BRANCHES, type Branch } from "@/lib/branches";
import type { Language } from "@/lib/unified-data";
import { LOGO_URL, SITE_NAME, SITE_URL, localizedUrl } from "@/lib/seo";

const OPENING_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
  opens: "15:00",
  closes: "23:00",
};

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

function organization(sameAs: string[]) {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    sameAs,
  };
}

/**
 * Dentist (LocalBusiness) node for a branch. Keep name, address and phone identical to the
 * branch's Google Business Profile (see lib/branches.ts).
 */
function dentist(branch: Branch, { phone, sameAs, lang, images }: { phone: string; sameAs: string[]; lang: Language; images?: string[] }) {
  return {
    "@type": "Dentist",
    "@id": `${SITE_URL}${branch.path}#dentist`,
    name: branch.businessName,
    url: localizedUrl(branch.path, lang),
    image: images?.length ? images : LOGO_URL,
    logo: LOGO_URL,
    telephone: branch.phone ?? phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.streetAddress,
      addressLocality: branch.addressLocality,
      addressRegion: "Cairo Governorate",
      postalCode: branch.postalCode,
      addressCountry: "EG",
    },
    geo: { "@type": "GeoCoordinates", latitude: branch.latitude, longitude: branch.longitude },
    hasMap: branch.mapsUrl,
    openingHoursSpecification: [OPENING_HOURS],
    parentOrganization: { "@id": ORGANIZATION_ID },
    sameAs,
  };
}

export function homeSchema({ phone, sameAs, lang }: { phone: string; sameAs: string[]; lang: Language }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(sameAs),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: ["en", "ar"],
        publisher: { "@id": ORGANIZATION_ID },
      },
      ...BRANCHES.map((branch) => dentist(branch, { phone, sameAs, lang })),
    ],
  };
}

export function branchSchema(
  branch: Branch,
  input: { phone: string; sameAs: string[]; lang: Language; images?: string[] },
) {
  return { "@context": "https://schema.org", ...dentist(branch, input) };
}

type ServiceInput = { slug: string; name: string; description: string; image?: string };

/** A treatment on its own page (/services/<slug>), offered by both branches. */
function serviceNode(service: ServiceInput, lang: Language) {
  const path = `/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: localizedUrl(path, lang),
    image: service.image ? new URL(service.image, SITE_URL).toString() : undefined,
    provider: BRANCHES.map((branch) => ({ "@type": "Dentist", "@id": `${SITE_URL}${branch.path}#dentist`, name: branch.businessName })),
    areaServed: BRANCHES.map((branch) => ({ "@type": "Place", name: branch.addressLocality })),
  };
}

export function serviceSchema(service: ServiceInput, lang: Language) {
  return { "@context": "https://schema.org", ...serviceNode(service, lang) };
}

/** The treatments on the services page, each linked to its own page and offered by both branches. */
export function servicesListSchema(input: { lang: Language; services: ServiceInput[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.lang === "ar" ? "خدمات V Dental Clinics" : "V Dental Clinics services",
    itemListElement: input.services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: serviceNode(service, input.lang),
    })),
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[], lang: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: localizedUrl(crumb.path, lang),
    })),
  };
}

export function blogPostingSchema(input: {
  path: string;
  lang: Language;
  headline: string;
  description: string;
  image?: string | null;
  datePublished?: string;
  dateModified?: string;
  /** Doctor who wrote or reviewed the post (admin "Author" field). Falls back to the clinic. */
  authorName?: string | null;
}) {
  const url = localizedUrl(input.path, input.lang);
  const author = input.authorName?.trim()
    ? { "@type": "Person", name: input.authorName.trim(), worksFor: { "@id": ORGANIZATION_ID } }
    : { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.headline.slice(0, 110),
    description: input.description,
    image: input.image ? [input.image] : undefined,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: input.lang,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author,
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };
}

export const CRUMB_LABELS: Record<
  Language,
  { home: string; about: string; beforeAfter: string; blog: string; services: string }
> = {
  en: { home: "Home", about: "About", beforeAfter: "Before & After", blog: "Blog", services: "Services" },
  ar: { home: "الرئيسية", about: "من نحن", beforeAfter: "قبل وبعد", blog: "المدونة", services: "الخدمات" },
};
