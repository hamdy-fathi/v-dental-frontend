import { optimizedImage } from "@/lib/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FloatingActions, HomeFooter, HomeHeader } from "@/components/home";
import JsonLd from "@/components/JsonLd";
import BlogFaq, { blogFaqs } from "@/components/site/BlogFaq";
import LanguageClientInit from "@/components/LanguageClientInit";
import TransitionLink from "@/components/TransitionLink";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import {
  apiBlogSlugCandidates,
  blogCategoryPath,
  blogPath,
  publicBlogSlug,
} from "@/lib/blog-slugs";
import { whatsappHref } from "@/lib/contact";
import { languageIdFor, normalizeLanguage, withLanguage } from "@/lib/i18n";
import {
  CRUMB_LABELS,
  blogPostingSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/schema";
import { buildPageMetadata, stripHtml, truncateText } from "@/lib/seo";
import { serviceHref, serviceText } from "@/lib/services";
import { fetchServices } from "@/lib/services/data";
import { t } from "@/lib/translations";
import {
  apiImageUrl,
  fetchUnifiedData,
  type Language,
} from "@/lib/unified-data";

const BLOG_DETAIL_URL = "https://www.vdentaleg.com/api/v1/blog/by-slug";
const BLOG_ASSET_BASE_URL = "https://www.vdentaleg.com";

type BlogContent = {
  title?: string;
  subTitle?: string;
  description?: string;
  shortDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  /** Doctor who wrote or reviewed the post (admin "Author" field). */
  author?: string;
  /** Questions & answers shown under the post (admin: "Questions & answers"). */
  faqs?: Array<{ question?: string | null; answer?: string | null }>;
  language_id?: number;
};

type BlogCategory = {
  id?: number;
  slug?: string;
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
  updatedAt?: string;
  createdBy?: { firstName?: string; lastName?: string } | null;
  content?: BlogContent[];
  categories?: BlogCategory[];
};

type BlogDetailResponse = {
  blog?: BlogItem;
  relatedBlogs?: BlogItem[];
};

function selectByLanguage<T extends { language_id?: number }>(
  content?: T[],
  languageId = 1,
) {
  if (!content || content.length === 0) return null;
  return content.find((item) => item.language_id === languageId) ?? content[0];
}

function escapeAttribute(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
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

/** Returns null only when the API says the post doesn't exist; other failures throw (500, not a 404). */
async function fetchBlogDetail(
  slug: string,
): Promise<BlogDetailResponse | null> {
  for (const candidate of apiBlogSlugCandidates(slug)) {
    const response = await fetch(
      `${BLOG_DETAIL_URL}/${encodeURIComponent(candidate)}`,
      {
        headers: { "Content-Type": "application/json" },
        next: { revalidate: 10 },
      },
    );

    if (response.status === 404) continue;
    if (!response.ok) {
      throw new Error(
        `Blog API error ${response.status} for slug "${candidate}"`,
      );
    }

    const payload = await response.json();
    const data: BlogDetailResponse | null = payload?.data?.data ?? null;
    if (data?.blog) return data;
  }

  return null;
}

function decodeSlug(value: string) {
  try {
    return publicBlogSlug(decodeURIComponent(value));
  } catch {
    return publicBlogSlug(value);
  }
}

function buildDescription(content: BlogContent | null) {
  const source =
    content?.metaDescription ||
    content?.shortDescription ||
    stripHtml(content?.description ?? "");
  return truncateText(source.trim(), 155);
}

export const revalidate = 10;

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lang?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: BlogDetailPageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const language: Language = normalizeLanguage((await searchParams)?.lang);
  const blog = (await fetchBlogDetail(slug))?.blog;
  if (!blog) notFound();

  const content = selectByLanguage(blog.content, languageIdFor(language));
  return buildPageMetadata({
    path: blogPath(slug),
    lang: language,
    title: (
      content?.metaTitle ||
      content?.title ||
      "V Dental Clinics Blog"
    ).trim(),
    description: buildDescription(content),
    image: buildBlogImageUrl(blog.thumb),
    article: { publishedTime: blog.createdAt, modifiedTime: blog.updatedAt },
  });
}

export default async function BlogDetailPage({
  params,
  searchParams,
}: BlogDetailPageProps) {
  const slug = decodeSlug((await params).slug);
  const resolvedSearchParams = await searchParams;
  const language = normalizeLanguage(resolvedSearchParams?.lang);
  const languageId = languageIdFor(language);
  const [blogData, services] = await Promise.all([
    fetchBlogDetail(slug),
    fetchServices(),
  ]);
  const blog = blogData?.blog;
  if (!blog) notFound();
  const relatedBlogs = blogData?.relatedBlogs ?? [];
  // The treatment whose admin "guide articles" include this post goes first in the services list.
  const postService =
    services.find((service) =>
      service.blog_slugs.some((linked) => publicBlogSlug(linked) === slug),
    ) ?? null;
  const serviceLinks = postService
    ? [postService, ...services.filter((service) => service !== postService)]
    : services;
  const arrow = language === "ar" ? "←" : "→";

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

  const content = selectByLanguage(blog.content, languageId);
  const title = content?.title ?? "Blog";
  const subtitle = content?.subTitle ?? "";
  const description = content?.description ?? "";
  const cleanedDescription = description
    .replace(/<p>\s*(<br\s*\/?>|&nbsp;)\s*<\/p>/gi, "")
    .replace(/(<br\s*\/?>\s*){2,}/gi, "<br />")
    // The page title is the only H1; headings inside the CMS body become H2s.
    .replace(/<h1(?=[\s>])/gi, "<h2")
    .replace(/<\/h1>/gi, "</h2>")
    // Images pasted in the editor have no alt text; describe them with the post title.
    .replace(/<img(?![^>]*\balt=)/gi, `<img alt="${escapeAttribute(title)}"`)
    .replace(/<img(?![^>]*\bloading=)/gi, '<img loading="lazy"')
    // Uploaded images in the body get resized WebP/AVIF copies for each screen width.
    .replace(
      /<img\b(?![^>]*\bsrcset=)([^>]*?)\bsrc=(["'])([^"']+)\2/gi,
      (tag, before: string, quote: string, url: string) => {
        const image = optimizedImage(
          /^(https?:)?\/\//i.test(url) || url.startsWith("/")
            ? url
            : apiImageUrl(url),
          "(min-width: 1024px) 760px, 92vw",
        );
        if (!image.srcSet) return tag;
        return `<img${before}src=${quote}${escapeAttribute(image.src)}${quote} srcset="${escapeAttribute(image.srcSet)}" sizes="${image.sizes}"`;
      },
    );
  const thumbUrl = buildBlogImageUrl(blog.thumb);
  const imageUrl = thumbUrl ?? "/images/blog/detail/img1.webp";
  const path = blogPath(slug);
  const author = content?.author?.trim() || null;
  const faqs = blogFaqs(content?.faqs);
  const dateLabel = formatDate(blog.createdAt);
  const categories =
    blog.categories
      ?.map((category) => ({
        name:
          selectByLanguage(category.content, languageId)?.name || category.slug,
        slug: category.slug ?? "",
      }))
      .filter((category) => Boolean(category.name)) ?? [];

  return (
    <div className="page-wraper bg-white">
      <LanguageClientInit language={language} />
      <JsonLd
        data={blogPostingSchema({
          path,
          lang: language,
          headline: title,
          description: buildDescription(content),
          image: thumbUrl,
          datePublished: blog.createdAt,
          dateModified: blog.updatedAt,
          authorName: author,
        })}
      />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: CRUMB_LABELS[language].home, path: "/" },
            { name: CRUMB_LABELS[language].blog, path: "/blogs" },
            { name: title, path },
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
        <section className="bg-[#5f724f] py-12">
          <div className="container">
            <TransitionLink
              href={withLanguage("/blogs", language)}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span data-translate="blogs.back">
                {t(language, "blogs.back")}
              </span>
            </TransitionLink>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-white"
                  data-translate="blogs.detail.tag"
                >
                  {t(language, "blogs.detail.tag")}
                </p>
                <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-4 text-base text-white">{subtitle}</p>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-white">
                  <span>{dateLabel}</span>
                  {author && (
                    <span className="normal-case tracking-normal">
                      · {language === "ar" ? "بقلم" : "By"} {author}
                    </span>
                  )}
                </div>
                {categories.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5f724f]">
                    {categories.map((category) => (
                      <TransitionLink
                        key={`${category.slug}-${category.name}`}
                        href={withLanguage(
                          category.slug
                            ? blogCategoryPath(category.slug)
                            : "/blogs",
                          language,
                        )}
                        className="rounded-full bg-[#F6F4E5] px-3 py-1 transition-colors hover:bg-white"
                      >
                        {category.name}
                      </TransitionLink>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative h-64 overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white shadow-sm sm:h-72">
                <img
                  {...optimizedImage(
                    imageUrl,
                    "(min-width: 1024px) 480px, 92vw",
                  )}
                  alt={title}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
              <article className="rounded-3xl border border-[#E5E7E0] bg-white p-6 text-[#2F3C2B] shadow-sm sm:p-10">
                <div
                  className="blog-content text-base leading-7 text-[#4B5A45]"
                  dangerouslySetInnerHTML={{ __html: cleanedDescription }}
                />
              </article>

              <aside className="space-y-6">
                <div className="rounded-3xl border border-[#E5E7E0] bg-[#F6F4E5] p-6">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5f724f]"
                    data-translate="blogs.sidebar.title"
                  >
                    {t(language, "blogs.sidebar.title")}
                  </p>
                  <p
                    className="mt-3 text-sm text-[#6C7A65]"
                    data-translate="blogs.sidebar.text"
                  >
                    {t(language, "blogs.sidebar.text")}
                  </p>
                  <TrackedWhatsAppLink
                    href={whatsappUrl}
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-[#5f724f] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    <span data-translate="blogs.sidebar.cta">
                      {t(language, "blogs.sidebar.cta")}
                    </span>
                  </TrackedWhatsAppLink>
                </div>

                {serviceLinks.length > 0 && (
                  <nav
                    aria-labelledby="blog-services-title"
                    className="rounded-3xl border border-[#E5E7E0] bg-white px-[18px] py-[22px]"
                  >
                    <h2
                      id="blog-services-title"
                      className="px-1 text-[17px] font-semibold leading-snug text-[#2F3C2B]"
                      data-translate="blogs.services.title"
                    >
                      {t(language, "blogs.services.title")}
                    </h2>
                    {/* Two columns until the sidebar sits beside the article, so phones scroll less. */}
                    <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-x-3 gap-y-0.5 p-0 lg:grid-cols-1">
                      {serviceLinks.map((service) => {
                        const current = service === postService;
                        return (
                          <li
                            key={service.slug}
                            className={`list-none ${current ? "col-span-2 lg:col-span-1" : ""}`}
                          >
                            <TransitionLink
                              href={serviceHref(service.slug, language)}
                              className={`flex min-h-11 items-center justify-between gap-2 px-2.5 text-sm lg:gap-3 lg:px-3.5 text-[#2F3C2B] transition-colors hover:text-[#5f724f] ${
                                current
                                  ? "rounded-2xl bg-[#F6F4E5] py-2 font-semibold"
                                  : "border-solid border-[#EEEDE6] font-medium [border-width:0_0_1px]"
                              }`}
                            >
                              <span className="flex min-w-0 flex-col gap-0.5">
                                {serviceText(service, language).short}
                                {current && (
                                  <span
                                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A5F24] rtl:tracking-normal"
                                    data-translate="blogs.services.current"
                                  >
                                    {t(language, "blogs.services.current")}
                                  </span>
                                )}
                              </span>
                              <span aria-hidden="true" className="text-[#5f724f]">
                                {arrow}
                              </span>
                            </TransitionLink>
                          </li>
                        );
                      })}
                    </ul>
                    <TransitionLink
                      href={withLanguage("/services", language)}
                      className="mt-3 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-[#5f724f] hover:text-[#2F3C2B]"
                    >
                      <span data-translate="blogs.services.all">
                        {t(language, "blogs.services.all")}
                      </span>
                      <span aria-hidden="true">{arrow}</span>
                    </TransitionLink>
                  </nav>
                )}

                {relatedBlogs.length > 0 && (
                  <div className="rounded-3xl border border-[#E5E7E0] bg-white p-6">
                    <h3
                      className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5f724f]"
                      data-translate="blogs.related"
                    >
                      {t(language, "blogs.related")}
                    </h3>
                    <div className="mt-4 space-y-4">
                      {relatedBlogs.slice(0, 4).map((related) => {
                        const relatedContent = selectByLanguage(
                          related.content,
                          languageId,
                        );
                        const relatedTitle =
                          relatedContent?.title ?? "Related blog";
                        const relatedImage =
                          buildBlogImageUrl(related.thumb) ??
                          "/images/blog/small/img1.webp";
                        return (
                          <TransitionLink
                            key={related.id ?? related.slug ?? relatedTitle}
                            href={withLanguage(
                              related.slug ? blogPath(related.slug) : "/blogs",
                              language,
                            )}
                            className="flex flex-col gap-3 rounded-2xl border border-transparent p-2 transition-colors hover:border-[#E5E7E0]"
                          >
                            <div className="h-40 w-full overflow-hidden rounded-2xl bg-[#F3F4EF]">
                              <img
                                {...optimizedImage(
                                  relatedImage,
                                  "(min-width: 1024px) 280px, 92vw",
                                )}
                                alt={relatedTitle}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#2F3C2B]">
                                {relatedTitle}
                              </p>
                              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8A9882]">
                                {formatDate(related.createdAt)}
                              </p>
                            </div>
                          </TransitionLink>
                        );
                      })}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
        <BlogFaq faqs={faqs} language={language} whatsappUrl={whatsappUrl} />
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
