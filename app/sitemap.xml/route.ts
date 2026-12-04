import { sitemapIndex } from "@/lib/sitemap";
import { locales } from "@/lib/i18n/config";

export const dynamic = "force-static";

/** Sitemap index: one localised sitemap per language. */
export function GET() {
  return sitemapIndex(locales, new Date().toISOString());
}
