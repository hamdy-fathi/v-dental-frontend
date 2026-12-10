/**
 * CMS slugs that were saved with typos, mapped to their public URL slug.
 * The backend SQL fix (vdental-back: database/fixes/2026-12-08-seo-content-fixes.sql) renames
 * the rows; until it has run, the API only knows the old slug, so blog pages fall back to it.
 */
const LEGACY_BLOG_SLUGS: Record<string, string> = {
  "professional-teeth-whiteningl": "professional-teeth-whitening",
  "paediatric-dentist-cairo ": "paediatric-dentist-cairo",
};

/** Public URL slug for a slug as stored in the CMS. */
export function publicBlogSlug(slug: string) {
  return LEGACY_BLOG_SLUGS[slug] ?? LEGACY_BLOG_SLUGS[slug.trim()] ?? slug.trim();
}

/** Slugs to try against the API for a public slug: itself first, then any legacy spelling. */
export function apiBlogSlugCandidates(slug: string) {
  const legacy = Object.keys(LEGACY_BLOG_SLUGS).filter((oldSlug) => LEGACY_BLOG_SLUGS[oldSlug] === slug);
  return [slug, ...legacy];
}

/** Path for a blog post, with each segment percent-encoded. */
export function blogPath(slug: string) {
  return `/blogs/${encodeURIComponent(publicBlogSlug(slug))}`;
}

export function blogCategoryPath(slug: string) {
  return `/blogs/category/${encodeURIComponent(slug.trim())}`;
}
