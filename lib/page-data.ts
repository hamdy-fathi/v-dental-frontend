import { unstable_cache } from "next/cache";
import type { BranchItem, DoctorItem } from "@/components/home/types";
import { publicBlogSlug } from "@/lib/blog-slugs";
import { socialProfileUrl, whatsappHref } from "@/lib/contact";
import {
  apiImageUrl,
  fetchUnifiedData,
  type Language,
  type UnifiedData,
} from "@/lib/unified-data";

const API_BASE = "https://www.vdentaleg.com/api/v1";
const TIKTOK_URL =
  "https://www.tiktok.com/@vdentalclinicseg?_r=1&_t=ZS-93Yyt6S1emT";

async function safeUnifiedData(
  language: Language,
): Promise<UnifiedData | null> {
  try {
    return await fetchUnifiedData(language);
  } catch {
    return null;
  }
}

type GeneralSettings = {
  store_phone?: string;
  store_email?: string;
  facebook_url?: string;
  instagram_url?: string;
  content?: { store_description?: string };
};

/** Header/footer props, doctors and branches for the service and branch pages. */
export async function loadSiteData(language: Language) {
  const [data, englishData] = await Promise.all([
    safeUnifiedData(language),
    language === "en" ? Promise.resolve(null) : safeUnifiedData("en"),
  ]);

  const generalSettings = data?.generalSettings as
    GeneralSettings | null | undefined;
  const phone = generalSettings?.store_phone ?? "201050800531";
  const instagramUrl =
    generalSettings?.instagram_url ??
    "https://www.instagram.com/vdentalclinicseg/";
  const facebookUrl =
    generalSettings?.facebook_url ??
    "https://www.facebook.com/vdentalclinicseg/";

  // The Arabic CMS content has no doctors list; the home page falls back to the English one too.
  const doctorsOf = (source: UnifiedData | null | undefined) => {
    const list = (
      source?.sectionDoctors as { doctors?: DoctorItem[] } | null | undefined
    )?.doctors;
    return Array.isArray(list) ? list : [];
  };
  const localizedDoctors = doctorsOf(data);
  const doctors = localizedDoctors.length
    ? localizedDoctors
    : doctorsOf(englishData);

  const branchesOf = (source: UnifiedData | null | undefined) => {
    const list = (
      source?.sectionBranches as { branches?: BranchItem[] } | null | undefined
    )?.branches;
    return Array.isArray(list) ? list : [];
  };
  const localizedBranches = branchesOf(data);
  const cmsBranches = localizedBranches.length
    ? localizedBranches
    : branchesOf(englishData);

  return {
    chrome: {
      phone,
      email: generalSettings?.store_email ?? "info@vdentaleg.com",
      instagramUrl,
      facebookUrl,
      tiktokUrl: TIKTOK_URL,
      storeDescription:
        generalSettings?.content?.store_description ??
        "Redefining dental care with precision, comfort, and lasting results.",
      whatsappUrl: whatsappHref(phone),
    },
    sameAs: [instagramUrl, facebookUrl, TIKTOK_URL]
      .map((url) => socialProfileUrl(url)?.split("?")[0])
      .filter((url): url is string => Boolean(url)),
    doctors,
    cmsBranches,
  };
}

export type BeforeAfterCase = {
  before: string;
  after: string;
  description: string;
};

/** Before & after cases from the admin (Before & After section), with absolute image URLs. */
export async function fetchBeforeAfterCases(): Promise<BeforeAfterCase[]> {
  try {
    const response = await fetch(`${API_BASE}/before-after`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    const payload = (await response.json()) as {
      data?: Array<{ before?: string; after?: string; description?: string }>;
    };
    return (payload.data ?? [])
      .map((item) => ({
        before: apiImageUrl(item.before) ?? "",
        after: apiImageUrl(item.after) ?? "",
        description: item.description?.trim() ?? "",
      }))
      .filter((item) => item.before && item.after);
  } catch {
    return [];
  }
}

export type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
};

type BlogListItem = {
  slug?: string;
  thumb?: string | null;
  content?: Array<{
    title?: string;
    shortDescription?: string;
    metaDescription?: string;
    language_id?: number;
  }>;
};

/**
 * Published blog posts, reduced to what a "related articles" card needs. The API returns full post
 * bodies (over Next's 2 MB fetch-cache limit while posts still embed images), so the reduced list is
 * cached instead of the response.
 */
export const fetchBlogSummaries = unstable_cache(
  loadBlogSummaries,
  ["blog-summaries"],
  { revalidate: 300 },
);

async function loadBlogSummaries(language: Language): Promise<BlogSummary[]> {
  try {
    const response = await fetch(`${API_BASE}/blog/front`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: {
          page: 1,
          limit: 50,
          isPagination: "true",
          filters: { isPublished: true },
        },
      }),
      cache: "no-store",
    });
    if (!response.ok) return [];
    const payload = await response.json();
    const items: BlogListItem[] = payload?.data?.data ?? [];
    const languageId = language === "ar" ? 2 : 1;
    return items
      .filter((item) => item.slug)
      .map((item) => {
        const content =
          item.content?.find((entry) => entry.language_id === languageId) ??
          item.content?.[0];
        return {
          slug: publicBlogSlug(item.slug ?? ""),
          title: content?.title ?? "",
          excerpt: content?.shortDescription || content?.metaDescription || "",
          image: apiImageUrl(item.thumb),
        };
      });
  } catch {
    return [];
  }
}
