import { optimizedImage } from "@/lib/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FloatingActions, HomeFooter, HomeHeader } from "@/components/home";
import JsonLd from "@/components/JsonLd";
import Pagination from "@/components/site/Pagination";
import LanguageClientInit from "@/components/LanguageClientInit";
import TransitionLink from "@/components/TransitionLink";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import { blogCategoryPath, blogPath } from "@/lib/blog-slugs";
import { whatsappHref } from "@/lib/contact";
import { languageIdFor, normalizeLanguage, withLanguage } from "@/lib/i18n";
import {
  pageCount,
  pagedPath,
  pagedTitle,
  pageSlice,
  parsePageParam,
} from "@/lib/pagination";
import { CRUMB_LABELS, breadcrumbSchema } from "@/lib/schema";
import { PAGE_SEO, buildPageMetadata } from "@/lib/seo";
import { t } from "@/lib/translations";
import { fetchUnifiedData } from "@/lib/unified-data";

const BLOG_API_URL = "https://www.vdentaleg.com/api/v1/blog/front";
const CATEGORY_API_URL = "https://www.vdentaleg.com/api/v1/category/parent";
const BLOG_ASSET_BASE_URL = "https://www.vdentaleg.com";

const BLOG_QUERY = {
  query: {
    page: 1,
    // Every published post (the page has no pagination, so a lower limit hid newer posts).
    limit: 200,
    isPagination: "true",
    filters: { isPublished: true },
    relations: {
      createdBy: { select: ["id", "firstName", "lastName"] },
      categories: { select: ["id", "content"] },
    },
  },
};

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

type BlogItem = {
  id?: number;
  slug?: string;
  thumb?: string | null;
  createdAt?: string;
  createdBy?: { firstName?: string; lastName?: string } | null;
  content?: BlogContent[];
  categories?: BlogCategory[];
};

type CategoryItem = {
  id?: number;
  slug?: string;
  blogCount?: number;
  categoryType?: string;
  content?: Array<{
    name?: string;
    description?: string;
    language_id?: number;
  }>;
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

async function fetchBlogs(): Promise<BlogItem[]> {
  const response = await fetch(BLOG_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(BLOG_QUERY),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Blog API error: ${response.status}`);
  }

  const payload = await response.json();
  const blogs: BlogItem[] = payload?.data?.data ?? [];
  return blogs.sort(newestFirst);
}

async function fetchCategories(): Promise<CategoryItem[]> {
  const response = await fetch(CATEGORY_API_URL, {
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Category API error: ${response.status}`);
  }

  const payload = await response.json();
  return payload?.data?.data ?? [];
}

export const revalidate = 300;

type BlogsPageProps = {
  searchParams?: Promise<{ lang?: string; page?: string }>;
};

export async function generateMetadata({
  searchParams,
}: BlogsPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const language = normalizeLanguage(resolvedSearchParams?.lang);
  const page = parsePageParam(resolvedSearchParams?.page);
  const seo = PAGE_SEO.blogs[language];
  // Each page is its own URL (/blogs?page=2) with its own canonical and title.
  return buildPageMetadata({
    path: pagedPath("/blogs", page),
    lang: language,
    ...seo,
    title: pagedTitle(seo.title, page, language),
  });
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const resolvedSearchParams = await searchParams;
  const language = normalizeLanguage(resolvedSearchParams?.lang);
  const languageId = languageIdFor(language);
  const page = parsePageParam(resolvedSearchParams?.page);
  let blogs: BlogItem[] = [];
  let categories: CategoryItem[] = [];
  let loadFailed = false;

  try {
    [blogs, categories] = await Promise.all([fetchBlogs(), fetchCategories()]);
  } catch (error) {
    blogs = [];
    categories = [];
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

  const categoryChips = categories
    .filter((category) => category.categoryType === "blog")
    .map((category) => {
      const content = selectByLanguage(category.content, languageId);
      return {
        id: category.id ?? 0,
        slug: category.slug ?? "",
        name: content?.name ?? "Category",
        count: category.blogCount ?? 0,
      };
    });

  return (
    <div className="page-wraper bg-white">
      <LanguageClientInit language={language} />
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: CRUMB_LABELS[language].home, path: "/" },
            { name: CRUMB_LABELS[language].blog, path: "/blogs" },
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
        <section className="bg-[#5f724f] py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em] text-white"
                data-translate="blogs.hero.tag"
              >
                {t(language, "blogs.hero.tag")}
              </p>
              <h1
                className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
                data-translate="blogs.hero.title"
              >
                {t(language, "blogs.hero.title")}
              </h1>
              <p
                className="mt-4 text-base text-white"
                data-translate="blogs.hero.subtitle"
              >
                {t(language, "blogs.hero.subtitle")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-start">
              <div>
                <div className="grid gap-8 md:grid-cols-2">
                  {blogs.length === 0 ? (
                    <div className="rounded-2xl border border-[#E5E7E0] bg-white p-6 text-center text-[#6C7A65] md:col-span-2">
                      <span data-translate="blogs.empty">
                        {t(language, "blogs.empty")}
                      </span>
                    </div>
                  ) : (
                    pageBlogs.map((blog) => {
                      const content = selectByLanguage(
                        blog.content,
                        languageId,
                      );
                      const title = content?.title ?? "Untitled blog";
                      const subtitle = content?.subTitle ?? "";
                      const descriptionSource =
                        content?.shortDescription ?? content?.description ?? "";
                      const excerpt = truncate(
                        stripHtml(descriptionSource),
                        170,
                      );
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
                              selectByLanguage(category.content, languageId)
                                ?.name,
                          )
                          .filter(Boolean) ?? [];

                      const href = withLanguage(
                        blog.slug ? blogPath(blog.slug) : "/blogs",
                        language,
                      );

                      return (
                        <TransitionLink
                          key={blog.id ?? `${blog.slug}-${title}`}
                          href={href}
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
                  basePath="/blogs"
                  page={page}
                  totalPages={totalPages}
                  language={language}
                />
              </div>

              <aside className="space-y-6 rounded-3xl border border-[#E5E7E0] bg-[#F6F4E5] p-6">
                <div>
                  <h3
                    className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5f724f]"
                    data-translate="blogs.categories"
                  >
                    {t(language, "blogs.categories")}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {categoryChips.length === 0 ? (
                      <span
                        className="text-sm text-[#6C7A65]"
                        data-translate="blogs.categories.empty"
                      >
                        {t(language, "blogs.categories.empty")}
                      </span>
                    ) : (
                      categoryChips.map((category) => (
                        <TransitionLink
                          key={category.id}
                          href={withLanguage(
                            category.slug
                              ? blogCategoryPath(category.slug)
                              : "/blogs",
                            language,
                          )}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E5E7E0] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#6C7A65] transition-colors hover:border-[#5f724f] hover:text-[#5f724f]"
                        >
                          {category.name}
                          <span className="rounded-full bg-[#5f724f] px-2 py-0.5 text-[10px] font-semibold text-white">
                            {category.count}
                          </span>
                        </TransitionLink>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-4 text-sm text-[#6C7A65]">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5f724f]"
                    data-translate="blogs.sidebar.title"
                  >
                    {t(language, "blogs.sidebar.title")}
                  </p>
                  <p className="mt-3" data-translate="blogs.sidebar.text">
                    {t(language, "blogs.sidebar.text")}
                  </p>
                  <TrackedWhatsAppLink
                    href={whatsappUrl}
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-[#5f724f] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    <span data-translate="blogs.sidebar.cta">
                      {t(language, "blogs.sidebar.cta")}
                    </span>
                  </TrackedWhatsAppLink>
                </div>
              </aside>
            </div>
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
