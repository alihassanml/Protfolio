import { site } from "./site";
import { absoluteUrl, languageAlternates } from "./metadata";
import type { Locale } from "./i18n/config";

/** Every page, with how often it changes and its relative weight. */
export const sitemapRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
] as const;

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const xmlResponse = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

/** One language's pages, each listing all of its language versions. */
export function localeSitemap(locale: Locale, lastModified: string) {
  const urls = sitemapRoutes
    .map((route) => {
      const links = Object.entries(languageAlternates(route.path))
        .map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escape(href)}"/>`)
        .join("\n");
      return [
        "  <url>",
        `    <loc>${escape(absoluteUrl(locale, route.path))}</loc>`,
        `    <lastmod>${lastModified}</lastmod>`,
        `    <changefreq>${route.changeFrequency}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        links,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return xmlResponse(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
}

/** The index at /sitemap.xml, pointing at one sitemap per language. */
export function sitemapIndex(locales: readonly Locale[], lastModified: string) {
  const entries = locales
    .map(
      (locale) =>
        `  <sitemap>\n    <loc>${site.url}/sitemaps/${locale}.xml</loc>\n    <lastmod>${lastModified}</lastmod>\n  </sitemap>`,
    )
    .join("\n");
  return xmlResponse(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`,
  );
}
