import { NextResponse, type NextRequest } from "next/server";
import { publicBlogSlug } from "@/lib/blog-slugs";
import { LANGUAGE_HEADER } from "@/lib/i18n";

function decodePath(pathname: string) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 301 old or malformed blog URLs (typo slug, trailing space) to the clean slug.
  const blogMatch = /^\/blogs\/(?!category\/)([^/]+)$/.exec(decodePath(pathname));
  if (blogMatch) {
    const slug = blogMatch[1];
    const cleanSlug = publicBlogSlug(slug);
    if (cleanSlug !== slug) {
      const url = request.nextUrl.clone();
      url.pathname = `/blogs/${encodeURIComponent(cleanSlug)}`;
      return NextResponse.redirect(url, 301);
    }
  }

  // The root layout can't read search params, so pass the language along for <html lang dir>.
  const headers = new Headers(request.headers);
  headers.set(LANGUAGE_HEADER, searchParams.get("lang") === "ar" ? "ar" : "en");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|assets/|images/|svg/|uploads/|favicon.ico|robots.txt|sitemap.xml).*)"],
};
