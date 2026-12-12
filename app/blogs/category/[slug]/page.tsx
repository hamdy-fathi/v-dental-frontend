import { optimizedImage } from "@/lib/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Pagination from "@/components/site/Pagination";
import {
  pageCount,
  pagedPath,
  pagedTitle,
  pageSlice,
  parsePageParam,
} from "@/lib/pagination";
import { FloatingActions, HomeFooter, HomeHeader } from "@/components/home";
import JsonLd from "@/components/JsonLd";
import LanguageClientInit from "@/components/LanguageClientInit";
import TransitionLink from "@/components/TransitionLink";
import { blogCategoryPath, blogPath } from "@/lib/blog-slugs";
import { whatsappHref } from "@/lib/contact";
import { languageIdFor, normalizeLanguage, withLanguage } from "@/lib/i18n";
import { CRUMB_LABELS, breadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata, truncateText } from "@/lib/seo";
import { t } from "@/lib/translations";
import { fetchUnifiedData, type Language } from "@/lib/unified-data";

const BLOG_FILTER_URL = "https://www.vdentaleg.com/api/v1/blog/filter";
const CATEGORY_API_URL = "https://www.vdentaleg.com/api/v1/category/parent";
const BLOG_ASSET_BASE_URL = "https://www.vdentaleg.com";

type BlogContent = {
  title?: string;
  subTitle?: string;
  description?: string;
  shortDescription?: string;
  language_id?: number;
};

type BlogCategory = {
  id?: number;
  content?: Array<{
    name?: string;
    description?: string;
    language_id?: number;
  }>;
};

type CategoryItem = {
  slug?: string;
  blogCount?: number;
  categoryType?: string;
  content?: Array<{
    name?: string;
    description?: string;
    language_id?: number;
  }>;
};

type BlogItem = {
  id?: number;
  slug?: string;
  thumb?: string | null;
  createdAt?: string;
  createdBy?: { firstName?: string; lastName?: string } | null;
  content?: BlogContent[];
  categories?: BlogCategory[];
};

function selectByLanguage<T extends { language_id?: number }>(
  content?: T[],
  languageId = 1,
) {
  if (!content || content.length === 0) return null;
  return content.find((item) => item.language_id === languageId) ?? content[0];
}

function stripHtml(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(value = "", max = 160) {
  if (value.length <= max) return value;
  return `${value.slice(0, max).trimEnd()}…`;
}

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function buildBlogImageUrl(path?: string | null) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BLOG_ASSET_BASE_URL}${normalized}`;
}

/** Newest post first, so a newly published post shows at the top of the list. */
function newestFirst(a: BlogItem, b: BlogItem) {
  return (
    (Date.parse(b.createdAt ?? "") || 0) - (Date.parse(a.createdAt ?? "") || 0)
  );
}

async function fetchBlogsByCategory(slug: string): Promise<BlogItem[]> {
  const response = await fetch(BLOG_FILTER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      categorySlug: slug,
      isPublished: true,
      // Every post in the category (the page has no pagination).
      length: 200,
      start: 0,
    }),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Blog filter API error: ${response.status}`);
  }

  const payload = await response.json();
  const blogs: BlogItem[] = payload?.data?.data ?? [];
  return blogs.sort(newestFirst);
}

/** Blog categories, or null if the API is unavailable (so we don't 404 a real category). */
async function fetchCategories(): Promise<CategoryItem[] | null> {
  try {
    const response = await fetch(CATEGORY_API_URL, {
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 300 },
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const items: CategoryItem[] = payload?.data?.data ?? [];
    return items.filter((item) => item.categoryType === "blog");
  } catch {
    return null;
  }
}

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

/** Looks up the category; calls notFound() when the API answered and the slug isn't a blog category. */
async function resolveCategory(slug: string, language: Language) {
  const categories = await fetchCategories();
  const category = categories?.find((item) => item.slug?.trim() === slug);
  if (categories && !category) notFound();

  const content = selectByLanguage(category?.content, languageIdFor(language));
  return {
    name: content?.name?.trim() || slug.replace(/-/g, " "),
    description: content?.description?.trim() || "",
    blogCount: category?.blogCount,
  };
}

const CATEGORY_TITLE_SUFFIX: Record<Language, string> = {
  en: "V Dental Clinics Blog",
  ar: "مدونة في دنتال كلينكس",
};

function categoryDescription(name: string, language: Language) {
  return language === "ar"
    ? `مقالات عن ${name} من أطباء عيادات في دنتال في التجمع الخامس ومدينة نصر.`
    : `Articles about ${name} from the dentists at V Dental Clinics in New Cairo and Nasr City.`;
}

export const revalidate = 300;

type BlogCategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lang?: string; page?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: BlogCategoryPageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const resolvedSearchParams = await searchParams;
  const language = normalizeLanguage(resolvedSearchParams?.lang);
  const page = parsePageParam(resolvedSearchParams?.page);
  const category = await resolveCategory(slug, language);

  const metadata = buildPageMetadata({
    path: pagedPath(blogCategoryPath(slug), page),
    lang: language,
    title: pagedTitle(
      `${category.name} – ${CATEGORY_TITLE_SUFFIX[language]}`,
      page,
      language,
    ),
    description: truncateText(
      category.description || categoryDescription(category.name, language),
      155,
    ),
  });
  // Empty categories are thin pages: keep them out of the index but let crawlers follow links.
  return category.blogCount === 0
    ? { ...metadata, robots: { index: false, follow: true } }
    : metadata;
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: BlogCategoryPageProps) {
  const slug = decodeSlug((await params).slug);
  const resolvedSearchParams = await searchParams;
  const language = normalizeLanguage(resolvedSearchParams?.lang);
  const languageId = languageIdFor(language);
  const category = await resolveCategory(slug, language);
  const page = parsePageParam(resolvedSearchParams?.page);
  let blogs: BlogItem[] = [];
  let loadFailed = false;

  try {
    blogs = await fetchBlogsByCategory(slug);
  } catch (error) {
    blogs = [];
    loadFailed = true;
  }

  const totalPages = pageCount(blogs.length);
  // A page past the end doesn't exist (but don't 404 real pages while the API is down).
  if (!loadFailed && page > totalPages) notFound();
  const pageBlogs = pageSlice(blogs, page);

  let generalSettings: {
    store_phone?: string;
    store_email?: string;
    facebook_url?: string;
    instagram_url?: string;
    content?: { store_description?: string };
  } | null;
  try {
    const unifiedData = await fetchUnifiedData(language);
    generalSettings = unifiedData.generalSettings as typeof generalSettings;
  } catch (error) {
    generalSettings = null;
  }

  const phone = generalSettings?.store_phone ?? "201050800531";
  const email = generalSettings?.store_email ?? "info@vdentaleg.com";
  const instagramUrl =
    generalSettings?.instagram_url ??
    "https://www.instagram.com/vdentalclinicseg/";
  const facebookUrl =
    generalSettings?.facebook_url ??
    "https://www.facebook.com/vdentalclinicseg/";
  const tiktokUrl =
    "https://www.tiktok.com/@vdentalclinicseg?_r=1&_t=ZS-93Yyt6S1emT";
  const storeDescription =
    generalSettings?.content?.store_description ??
    "Redefining dental care with precision, comfort, and lasting results.";
  const whatsappUrl = whatsappHref(phone);

  return (
    <div className="page-wraper bg-white">
      <LanguageClientInit language={language} />
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: CRUMB_LABELS[language].home, path: "/" },
            { name: CRUMB_LABELS[language].blog, path: "/blogs" },
            { name: category.name, path: blogCategoryPath(slug) },
          ],
          language,
        )}
      />
      <HomeHeader
        phone={phone}
        email={email}
        instagramUrl={instagramUrl}
        facebookUrl={facebookUrl}
        whatsappUrl={whatsappUrl}
        language={language}
      />
      <main className="page-content pt-32">
        <section className="bg-[#5f724f] py-14">
          <div className="container text-center">
            <TransitionLink
              href={withLanguage("/blogs", language)}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span data-translate="blogs.back">
                {t(language, "blogs.back")}
              </span>
            </TransitionLink>
            <div className="mt-6">
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em] text-white"
                data-translate="blogs.category.tag"
              >
                {t(language, "blogs.category.tag")}
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                {category.name}
              </h1>
              <p
                className="mt-3 text-base text-white"
                data-translate="blogs.category.subtitle"
              >
                {t(language, "blogs.category.subtitle")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogs.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E7E0] bg-white p-6 text-center text-white md:col-span-2 lg:col-span-3">
                  <span data-translate="blogs.category.empty">
                    {t(language, "blogs.category.empty")}
                  </span>
                </div>
              ) : (
                pageBlogs.map((blog) => {
                  const content = selectByLanguage(blog.content, languageId);
                  const title = content?.title ?? "Untitled blog";
                  const subtitle = content?.subTitle ?? "";
                  const descriptionSource =
                    content?.shortDescription ?? content?.description ?? "";
                  const excerpt = truncate(stripHtml(descriptionSource), 170);
                  const imageUrl =
                    buildBlogImageUrl(blog.thumb) ??
                    "/images/blog/grid/img1.webp";
                  const author = blog.createdBy
                    ? `${blog.createdBy.firstName ?? ""} ${blog.createdBy.lastName ?? ""}`.trim()
                    : "V Dental Clinics";
                  const dateLabel = formatDate(blog.createdAt);
                  const blogCategories =
                    blog.categories
                      ?.map(
                        (category) =>
                          selectByLanguage(category.content, languageId)?.name,
                      )
                      .filter(Boolean) ?? [];

                  return (
                    <TransitionLink
                      key={blog.id ?? `${blog.slug}-${title}`}
                      href={withLanguage(
                        blog.slug ? blogPath(blog.slug) : "/blogs",
                        language,
                      )}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div className="relative h-96 w-full overflow-hidden bg-[#F3F4EF]">
                        <img
                          {...optimizedImage(
                            imageUrl,
                            "(min-width: 1024px) 420px, (min-width: 768px) 45vw, 92vw",
                          )}
                          alt={title}
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex h-full flex-col gap-4 p-6">
                        <div>
                          <h2 className="text-xl font-semibold text-[#2F3C2B] transition-colors group-hover:text-[#5f724f]">
                            {title}
                          </h2>
                          {subtitle && (
                            <p className="mt-2 text-sm text-[#6C7A65]">
                              {subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5f724f]">
                          {blogCategories.length ? (
                            blogCategories.map((category) => (
                              <span
                                key={`${blog.id}-${category}`}
                                className="rounded-full bg-[#F6F4E5] px-3 py-1"
                              >
                                {category}
                              </span>
                            ))
                          ) : (
                            <span className="rounded-full bg-[#F6F4E5] px-3 py-1">
                              Updates
                            </span>
                          )}
                        </div>
                        <div className="mt-auto flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8A9882]">
                          <span>{dateLabel}</span>
                        </div>
                      </div>
                    </TransitionLink>
                  );
                })
              )}
            </div>
            <Pagination
              basePath={blogCategoryPath(slug)}
              page={page}
              totalPages={totalPages}
              language={language}
            />
          </div>
        </section>
      </main>
      <HomeFooter
        storeDescription={storeDescription}
        instagramUrl={instagramUrl}
        facebookUrl={facebookUrl}
        tiktokUrl={tiktokUrl}
      />
      <FloatingActions phone={phone} />
    </div>
  );
}
