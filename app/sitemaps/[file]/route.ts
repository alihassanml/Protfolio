import { localeSitemap } from "@/lib/sitemap";
import { isLocale, locales } from "@/lib/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ file: `${locale}.xml` }));
}

/** /sitemaps/en.xml, /sitemaps/es.xml, ...: one language's pages with hreflang alternates. */
export async function GET(_request: Request, { params }: RouteContext<"/sitemaps/[file]">) {
  const locale = (await params).file.replace(/\.xml$/, "");
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  return localeSitemap(locale, new Date().toISOString());
}
