import { MetadataRoute } from "next";
import { blogCategoryPath, blogPath } from "@/lib/blog-slugs";
import { BRANCHES } from "@/lib/branches";
import { fetchServices } from "@/lib/services/data";
import { languageAlternates, localizedUrl } from "@/lib/seo";

export const revalidate = 3600; // Revalidate every hour

const BLOG_API_URL = "https://www.vdentaleg.com/api/v1/blog/front";
const CATEGORY_API_URL = "https://www.vdentaleg.com/api/v1/category/parent";

type BlogItem = {
  id?: number;
  slug?: string;
  updatedAt?: string;
  createdAt?: string;
  content?: Array<{ language_id?: number }>;
};

type CategoryItem = {
  id?: number;
  slug?: string;
  categoryType?: string;
  blogCount?: number;
};

async function fetchAllBlogs(): Promise<BlogItem[]> {
  try {
    const response = await fetch(BLOG_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: {
          page: 1,
          limit: 1000, // Fetch a large number to get all blogs
          isPagination: "true",
          filters: { isPublished: true },
        },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return [];
    }

    const payload = await response.json();
    return payload?.data?.data ?? [];
  } catch {
    return [];
  }
}

async function fetchAllCategories(): Promise<CategoryItem[]> {
  try {
    const response = await fetch(CATEGORY_API_URL, {
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return [];
    }

    const payload = await response.json();
    return payload?.data?.data ?? [];
  } catch {
    return [];
  }
}

function parseDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * One entry per language (English on the plain path, Arabic on ?lang=ar), each listing the
 * other as an hreflang alternate. `path` must already be percent-encoded.
 */
function localizedEntries(
  path: string,
  options: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">,
  languages: Array<"en" | "ar"> = ["en", "ar"],
): MetadataRoute.Sitemap {
  return languages.map((lang) => ({
    url: localizedUrl(path, lang),
    alternates: { languages: languageAlternates(path) },
    ...options,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogs, categories, services] = await Promise.all([fetchAllBlogs(), fetchAllCategories(), fetchServices()]);

  const staticRoutes = [
    ...localizedEntries("/", { changeFrequency: "daily", priority: 1 }),
    ...localizedEntries("/about", { changeFrequency: "monthly", priority: 0.8 }),
    ...localizedEntries("/before-after", { changeFrequency: "weekly", priority: 0.8 }),
    ...localizedEntries("/blogs", { changeFrequency: "daily", priority: 0.9 }),
    ...localizedEntries("/services", { changeFrequency: "monthly", priority: 0.9 }),
    ...services.flatMap(({ slug }) => localizedEntries(`/services/${slug}`, { changeFrequency: "monthly", priority: 0.9 })),
    ...BRANCHES.flatMap((branch) => localizedEntries(branch.path, { changeFrequency: "monthly", priority: 0.9 })),
  ];

  const blogRoutes = blogs
    .filter((blog) => typeof blog.slug === "string" && blog.slug.trim())
    .flatMap((blog) => {
      const hasArabic = blog.content?.some((item) => item.language_id === 2) ?? false;
      return localizedEntries(
        blogPath(blog.slug as string),
        {
          lastModified: parseDate(blog.updatedAt) ?? parseDate(blog.createdAt),
          changeFrequency: "weekly",
          priority: 0.7,
        },
        hasArabic ? ["en", "ar"] : ["en"],
      );
    });

  // Empty categories are noindex (see the category page), so leave them out.
  const categoryRoutes = categories
    .filter(
      (category) =>
        category.categoryType === "blog" && typeof category.slug === "string" && category.slug.trim() && (category.blogCount ?? 0) > 0,
    )
    .flatMap((category) =>
      localizedEntries(blogCategoryPath(category.slug as string), { changeFrequency: "weekly", priority: 0.6 }),
    );

  return [...staticRoutes, ...blogRoutes, ...categoryRoutes];
}
