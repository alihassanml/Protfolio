import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie } from "@/lib/i18n/config";

/**
 * Locale routing. Pages live under app/[lang]; English keeps the original,
 * unprefixed URLs, so:
 *
 * - /es/..., /ar/..., /de/...  pass straight through.
 * - /en/...                    redirects to the unprefixed URL (one URL per page).
 * - anything else              is English: rewritten to /en/... internally,
 *                              unless the visitor chose another language in
 *                              the switcher, in which case they are sent to it.
 *
 * Language is never guessed from Accept-Language: search engines crawl
 * without it, and every page links to every other language version instead.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (isLocale(first)) return NextResponse.next();

  const preferred = request.cookies.get(localeCookie)?.value;
  if (isLocale(preferred) && preferred !== defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: skip Next internals and any path with a file extension
  // (video, images, sitemap.xml, robots.txt, share images).
  matcher: ["/((?!_next/|.*\\.[\\w]+$).*)"],
};
